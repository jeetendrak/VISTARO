import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  CheckCircle2,
  AlertCircle,
  FileDown,
  Image as ImageIcon,
  Loader2,
  Move,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  BookmarkPlus,
  BookmarkCheck,
} from 'lucide-react';
import {
  CounterStandState,
  ElementOffset,
  StandElementId,
  StandTemplate,
  StandTheme,
} from '../../types/vistaro';
import { QrValidationResult } from '../../lib/qrPayload';
import { getContrastRatio, resolveQrInk } from '../../data/themes';
import { StandPreviewCard } from '../../components/templates/StandPreviewCard';
import {
  exportStandee4x6Pdf,
  exportStandeeA4TwoCardsPdf,
  exportStandeePng300Dpi,
} from '../../lib/exportEngine';

interface CounterPreviewPanelProps {
  state: CounterStandState;
  template: StandTemplate;
  theme: StandTheme;
  qrValidation: QrValidationResult;
  activeSavedQrId?: string | null;
  activeSavedQrTitle?: string | null;
  savingQr?: boolean;
  onSaveQr: (saveAsNew?: boolean) => Promise<void>;
  onUpdate: (patch: Partial<CounterStandState>) => void;
  onGoToStep: (step: 'brand' | 'details') => void;
  onToast: (msg: string) => void;
}

const ELEMENT_OPTIONS: Array<{ id: StandElementId; label: string }> = [
  { id: 'qr', label: 'QR' },
  { id: 'headline', label: 'Headline' },
  { id: 'subtext', label: 'Subtext' },
  { id: 'label', label: 'Label' },
  { id: 'footer', label: 'Footer' },
  { id: 'brand', label: 'Brand' },
  { id: 'details', label: 'Details' },
  { id: 'nfc', label: 'NFC' },
];

const STEP_SIZES = [2, 6, 16] as const;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export const CounterPreviewPanel: React.FC<CounterPreviewPanelProps> = ({
  state,
  template,
  theme,
  qrValidation,
  activeSavedQrId = null,
  activeSavedQrTitle = null,
  savingQr = false,
  onSaveQr,
  onUpdate,
  onGoToStep,
  onToast,
}) => {
  const [exporting, setExporting] = useState<string | null>(null);
  const [isMoveMode, setIsMoveMode] = useState(false);
  const [selectedEl, setSelectedEl] = useState<StandElementId>('qr');
  const [nudgeStep, setNudgeStep] = useState<(typeof STEP_SIZES)[number]>(6);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    id: StandElementId;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const elementOffsets = useMemo(() => state.elementOffsets || {}, [state.elementOffsets]);
  const hasAnyOffset = useMemo(
    () =>
      Object.values(elementOffsets).some(
        (off) => off && (Math.abs(off.x) > 0 || Math.abs(off.y) > 0),
      ),
    [elementOffsets],
  );

  const currentOffset: ElementOffset = elementOffsets[selectedEl] || { x: 0, y: 0 };

  const setOffset = useCallback(
    (id: StandElementId, next: ElementOffset) => {
      const clampedX = clamp(next.x, -95, 95);
      const clampedY = clamp(next.y, -135, 135);
      onUpdate({
        elementOffsets: {
          ...(state.elementOffsets || {}),
          [id]: { x: clampedX, y: clampedY },
        },
      });
    },
    [onUpdate, state.elementOffsets],
  );

  const nudge = useCallback(
    (dx: number, dy: number) => {
      const cur = elementOffsets[selectedEl] || { x: 0, y: 0 };
      setOffset(selectedEl, { x: cur.x + dx, y: cur.y + dy });
    },
    [elementOffsets, selectedEl, setOffset],
  );

  const resetElement = useCallback(
    (id: StandElementId) => {
      const next = { ...(state.elementOffsets || {}) };
      delete next[id];
      onUpdate({ elementOffsets: next });
    },
    [onUpdate, state.elementOffsets],
  );

  const resetAllOffsets = useCallback(() => {
    onUpdate({ elementOffsets: {} });
    onToast('Layout positions reset to default.');
  }, [onUpdate, onToast]);

  // Direct pointer drag inside the preview card while Move mode is enabled
  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMoveMode) return;
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-move-id]');
    if (!target) return;
    const id = target.dataset.moveId as StandElementId | undefined;
    if (!id) return;
    e.preventDefault();
    e.stopPropagation();
    setSelectedEl(id);
    const origin = elementOffsets[id] || { x: 0, y: 0 };
    dragStateRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      originX: origin.x,
      originY: origin.y,
    };
  };

  useEffect(() => {
    if (!isMoveMode) return;

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      setOffset(drag.id, { x: drag.originX + dx, y: drag.originY + dy });
    };

    const onPointerUp = () => {
      dragStateRef.current = null;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [isMoveMode, setOffset]);

  // Intercept arrow keys while in Move mode so user can nudge smoothly
  useEffect(() => {
    if (!isMoveMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (
        e.key !== 'ArrowUp' &&
        e.key !== 'ArrowDown' &&
        e.key !== 'ArrowLeft' &&
        e.key !== 'ArrowRight'
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const step = e.shiftKey ? 16 : nudgeStep;
      if (e.key === 'ArrowUp') nudge(0, -step);
      else if (e.key === 'ArrowDown') nudge(0, step);
      else if (e.key === 'ArrowLeft') nudge(-step, 0);
      else if (e.key === 'ArrowRight') nudge(step, 0);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isMoveMode, nudge, nudgeStep]);

  const qrInk = resolveQrInk(theme, state.qrInkMode);
  const contrastRatio = getContrastRatio(qrInk, '#FFFFFF');
  const contrastOk = contrastRatio >= 4.5;
  const businessNameAdded = state.brand.businessName.trim().length > 0;
  const isReadyToPrint = qrValidation.ready;
  const pendingCount = qrValidation.ready ? 0 : 1;

  const handleExport = async (kind: 'pdf4x6' | 'a4' | 'png') => {
    if (!qrValidation.ready) {
      onGoToStep('details');
      onToast(
        state.destination === 'smart'
          ? 'Sign in with Google on Details to publish your Smart QR link before printing.'
          : 'Complete your QR destination details before downloading print files.',
      );
      return;
    }

    setExporting(kind);
    try {
      if (kind === 'pdf4x6') {
        await exportStandee4x6Pdf(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-Counter-Stand.pdf (4.25 × 6.25 in with bleed).');
      } else if (kind === 'a4') {
        await exportStandeeA4TwoCardsPdf(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-A4-Two-Cards.pdf.');
      } else {
        await exportStandeePng300Dpi(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-Preview-300DPI.png (1200 × 1800 px).');
      }
    } catch {
      onToast('Export failed. Please try again.');
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Main Live Print Preview Card */}
      <div className="vistaro-card rounded-[20px] p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[16px] font-bold text-[#101815] leading-tight">Live Print Preview</h2>
            <p className="text-[11.5px] font-mono text-[#5C6E67] mt-0.5 truncate">
              4 × 6 in · {template.name} (2:3)
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsMoveMode((v) => !v)}
              className={`relative px-2 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                isMoveMode
                  ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                  : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6]'
              }`}
              title="Move elements up, down, left, or right"
            >
              <Move size={10.5} />
              <span>{isMoveMode ? 'Done' : 'Move'}</span>
              {!isMoveMode && hasAnyOffset && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#00685A]" />
              )}
            </button>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                isReadyToPrint
                  ? 'bg-[#E3F4EE] text-[#00685A]'
                  : 'bg-[#FEF0A4] text-[#5C4300]'
              }`}
            >
              {isReadyToPrint ? 'Ready' : `${pendingCount} to fill`}
            </span>
          </div>
        </div>

        {/* Soft Mint Stage with Crop Marks */}
        <div
          ref={stageRef}
          onPointerDownCapture={handleCardPointerDown}
          className={`relative rounded-2xl bg-[#EFF5F2] p-5 flex items-center justify-center border transition-colors ${
            isMoveMode ? 'border-[#00685A] ring-2 ring-[#00685A]/15' : 'border-[#E3ECE7]'
          }`}
        >
          {/* Outer corner crop ticks */}
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#99ABA2]" />
          <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#99ABA2]" />
          <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#99ABA2]" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#99ABA2]" />

          <div className="w-full max-w-[238px] aspect-[2/3] shadow-[0_8px_24px_rgba(16,24,21,0.12)] rounded-[4px] overflow-hidden bg-white">
            <StandPreviewCard
              template={template}
              theme={theme}
              destination={state.destination}
              qrPayload={qrValidation.payload}
              isSample={qrValidation.isSample}
              brand={state.brand}
              destDetails={state.destDetails}
              blocks={state.blocks}
              headline={state.headline}
              subtext={state.subtext}
              footer={state.footer}
              labelText={state.labelText}
              qrPattern={state.qrPattern}
              qrCenter={state.qrCenter}
              qrInkMode={state.qrInkMode}
              qrFrame={state.qrFrame}
              elementOffsets={elementOffsets}
              isMoveMode={isMoveMode}
              selectedElement={selectedEl}
              onSelectElement={setSelectedEl}
            />
          </div>
        </div>

        {/* Interactive Move / Nudge Controls */}
        {isMoveMode && (
          <div className="rounded-xl bg-[#F4F9F6] border border-[#DCE6E0] p-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#101815]">Move elements</span>
              <div className="flex items-center gap-1">
                {STEP_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNudgeStep(s)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold cursor-pointer transition-colors ${
                      nudgeStep === s
                        ? 'bg-[#00685A] text-white'
                        : 'bg-white border border-[#DCE6E0] text-[#4B5E56] hover:bg-[#EAF6F1]'
                    }`}
                  >
                    {s}px
                  </button>
                ))}
              </div>
            </div>

            {/* Element Selector */}
            <div className="flex flex-wrap gap-1">
              {ELEMENT_OPTIONS.map((opt) => {
                const off = elementOffsets[opt.id];
                const moved = Boolean(off && (off.x !== 0 || off.y !== 0));
                const active = selectedEl === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedEl(opt.id)}
                    className={`px-2 py-1 rounded-full text-[10.5px] font-semibold inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#00685A] border-[#00685A] text-white'
                        : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#EAF6F1]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {moved && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-[#F5D63D]' : 'bg-[#00685A]'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* D-Pad + Coordinates */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="grid grid-cols-3 gap-1 w-[94px] shrink-0">
                <div />
                <button
                  type="button"
                  onClick={() => nudge(0, -nudgeStep)}
                  className="h-7 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] hover:text-[#00685A] flex items-center justify-center cursor-pointer"
                  aria-label="Move up"
                  title="Move up"
                >
                  <ArrowUp size={13} />
                </button>
                <div />
                <button
                  type="button"
                  onClick={() => nudge(-nudgeStep, 0)}
                  className="h-7 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] hover:text-[#00685A] flex items-center justify-center cursor-pointer"
                  aria-label="Move left"
                  title="Move left"
                >
                  <ArrowLeft size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => resetElement(selectedEl)}
                  className="h-7 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] hover:text-[#00685A] flex items-center justify-center text-[9px] font-bold cursor-pointer"
                  title="Center selected element"
                  aria-label="Center selected element"
                >
                  0,0
                </button>
                <button
                  type="button"
                  onClick={() => nudge(nudgeStep, 0)}
                  className="h-7 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] hover:text-[#00685A] flex items-center justify-center cursor-pointer"
                  aria-label="Move right"
                  title="Move right"
                >
                  <ArrowRight size={13} />
                </button>
                <div />
                <button
                  type="button"
                  onClick={() => nudge(0, nudgeStep)}
                  className="h-7 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] hover:text-[#00685A] flex items-center justify-center cursor-pointer"
                  aria-label="Move down"
                  title="Move down"
                >
                  <ArrowDown size={13} />
                </button>
                <div />
              </div>

              <div className="flex flex-col items-end gap-1.5 min-w-0">
                <div className="font-mono text-[10.5px] text-[#394A43] tabular-nums bg-white border border-[#E3ECE7] rounded-lg px-2 py-1">
                  X: {currentOffset.x > 0 ? `+${currentOffset.x}` : currentOffset.x} · Y:{' '}
                  {currentOffset.y > 0 ? `+${currentOffset.y}` : currentOffset.y}
                </div>
                <p className="text-[10px] text-[#5C6E67] text-right leading-tight">
                  Drag on preview or use arrow keys.
                </p>
                {hasAnyOffset && (
                  <button
                    type="button"
                    onClick={resetAllOffsets}
                    className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#00685A] hover:underline cursor-pointer"
                  >
                    <RotateCcw size={10.5} />
                    <span>Reset all</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Export CTA Stack */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => handleExport('pdf4x6')}
            className={`w-full py-2.5 px-4 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
              isReadyToPrint
                ? 'bg-[#00685A] hover:bg-[#005449] text-white'
                : 'bg-[#7DA9A2] hover:bg-[#00685A] text-white'
            }`}
          >
            {exporting === 'pdf4x6' ? <Loader2 size={15} className="animate-spin" /> : <FileDown size={15} />}
            <span>Print 4×6&quot; Standee PDF</span>
          </button>

          {!isReadyToPrint && (
            <p className="text-[11px] text-center text-[#5C6E67] leading-snug">
              {state.destination === 'smart'
                ? 'Save your shop page first. Sample QRs never print.'
                : 'Fill the QR destinations first. Sample QRs never print.'}
            </p>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('a4')}
              className="py-2 px-3 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[12px] font-semibold text-[#1E2E28] flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {exporting === 'a4' ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
              <span>A4 · 2 cards</span>
            </button>
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('png')}
              className="py-2 px-3 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[12px] font-semibold text-[#1E2E28] flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {exporting === 'png' ? <Loader2 size={13} className="animate-spin" /> : <ImageIcon size={13} />}
              <span>PNG 300 DPI</span>
            </button>
          </div>

          <div className="pt-1 border-t border-[#EDF3EF] flex flex-col gap-1.5">
            <button
              type="button"
              disabled={savingQr}
              onClick={() => void onSaveQr(false)}
              className="w-full py-2 px-3 rounded-xl border border-[#00685A]/30 bg-[#EAF6F1] hover:bg-[#DCF0E7] text-[#00685A] text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {savingQr ? (
                <Loader2 size={13} className="animate-spin" />
              ) : activeSavedQrId ? (
                <BookmarkCheck size={13} />
              ) : (
                <BookmarkPlus size={13} />
              )}
              <span>{activeSavedQrId ? 'Update saved QR' : 'Save to My QRs'}</span>
            </button>
            {activeSavedQrId && (
              <div className="flex items-center justify-between gap-2 px-1 text-[10.5px] text-[#5C6E67]">
                <span className="truncate">Editing: {activeSavedQrTitle || 'Saved QR'}</span>
                <button
                  type="button"
                  disabled={savingQr}
                  onClick={() => void onSaveQr(true)}
                  className="font-semibold text-[#00685A] hover:underline shrink-0 cursor-pointer"
                >
                  Save as new
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Print & Standee Checklist Card */}
      <div className="vistaro-card rounded-[20px] p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[13.5px] font-bold text-[#101815]">Print &amp; Standee Checklist</h3>
          <span
            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${
              isReadyToPrint && contrastOk ? 'bg-[#E3F4EE] text-[#00685A]' : 'bg-[#FEF0A4] text-[#5C4300]'
            }`}
          >
            {isReadyToPrint && contrastOk ? 'Pass' : 'Check'}
          </span>
        </div>

        <ul className="space-y-2 text-[11.5px]">
          <ChecklistRow
            ok={qrValidation.ready}
            label="QR destinations"
            value={qrValidation.ready ? '1 of 1 ready' : '0 of 1 ready'}
            hint={!qrValidation.ready ? 'Fill the details under Destination.' : undefined}
            onClick={!qrValidation.ready ? () => onGoToStep('details') : undefined}
          />
          <ChecklistRow
            ok={true}
            label="QR print size"
            value="3.4 cm · scans ~35 cm"
          />
          <ChecklistRow
            ok={contrastOk}
            label="QR contrast ratio"
            value={`${contrastRatio.toFixed(1)} : 1 (4.5 min)`}
          />
          <ChecklistRow
            ok={true}
            label="Error correction"
            value="Quartile (25%)"
          />
          <ChecklistRow
            ok={true}
            label="Bleed & safe margin"
            value="0.125 in bleed"
          />
          <ChecklistRow
            ok={true}
            label="Standee hardware fit"
            value="4 × 6 in acrylic"
          />
          <ChecklistRow
            ok={businessNameAdded}
            label="Business name"
            value={businessNameAdded ? 'Added' : 'Optional'}
            hint={!businessNameAdded ? 'Add a name or logo under Brand & Contact.' : undefined}
            onClick={!businessNameAdded ? () => onGoToStep('brand') : undefined}
          />
        </ul>
      </div>
    </div>
  );
};

interface ChecklistRowProps {
  ok: boolean;
  label: string;
  value: string;
  hint?: string;
  onClick?: () => void;
}

const ChecklistRow: React.FC<ChecklistRowProps> = ({ ok, label, value, hint, onClick }) => (
  <li className="flex flex-col">
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={!onClick}
        onClick={onClick}
        className={`flex items-center gap-1.5 text-left ${onClick ? 'hover:text-[#00685A] cursor-pointer' : 'cursor-default'}`}
      >
        {ok ? (
          <CheckCircle2 size={13} className="text-[#00685A] shrink-0" />
        ) : (
          <AlertCircle size={13} className="text-[#D48A00] shrink-0" />
        )}
        <span className="font-medium text-[#1E2E28]">{label}</span>
      </button>
      <span className="font-mono text-[11px] text-[#5C6E67] tabular-nums whitespace-nowrap">{value}</span>
    </div>
    {hint && <span className="pl-5 text-[10.5px] text-[#7A6B4A] mt-0.5">{hint}</span>}
  </li>
);
