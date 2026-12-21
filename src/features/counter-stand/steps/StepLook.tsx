import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { CounterStandState, QrCenterMode, QrFrameMode, QrInkMode, QrPattern } from '../../../types/vistaro';
import { getContrastRatio, getThemeById, resolveQrInk, STAND_THEMES } from '../../../data/themes';

interface StepLookProps {
  state: CounterStandState;
  onUpdate: (patch: Partial<CounterStandState>) => void;
}

export const StepLook: React.FC<StepLookProps> = ({ state, onUpdate }) => {
  const theme = getThemeById(state.themeId);
  const qrInk = resolveQrInk(theme, state.qrInkMode);
  const contrast = getContrastRatio(qrInk, '#FFFFFF');
  const lowContrast = contrast < 4.5;

  const patterns: Array<{ id: QrPattern; label: string }> = [
    { id: 'square', label: 'Square' },
    { id: 'rounded', label: 'Rounded' },
    { id: 'dots', label: 'Dots' },
  ];

  const centers: Array<{ id: QrCenterMode; label: string; disabled?: boolean }> = [
    { id: 'none', label: 'None' },
    { id: 'logo', label: 'Logo', disabled: !state.brand.logoDataUrl },
    { id: 'icon', label: 'Icon' },
  ];

  const inkModes: Array<{ id: QrInkMode; label: string }> = [
    { id: 'auto', label: 'Auto' },
    { id: 'black', label: 'Black' },
    { id: 'theme', label: 'Theme' },
  ];

  const frames: Array<{ id: QrFrameMode; label: string }> = [
    { id: 'auto', label: 'Auto' },
    { id: 'none', label: 'None' },
    { id: 'border', label: 'Border' },
    { id: 'corners', label: 'Corners' },
    { id: 'tag', label: 'Tag' },
  ];

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">QR Look &amp; Style</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Keep it scannable: pattern, centre badge, ink colour, scan frame and stand colours.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#F1F5F3] text-[#4B5E56] text-[11.5px] font-semibold">
          Scan-tested presets
        </span>
      </div>

      {/* Row 1: Pattern Shape & Centre Logo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">Pattern shape</span>
          <div className="grid grid-cols-3 gap-2">
            {patterns.map((p) => {
              const active = state.qrPattern === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onUpdate({ qrPattern: p.id })}
                  className={`py-2.5 px-3 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                      : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">Centre logo</span>
          <div className="grid grid-cols-3 gap-2">
            {centers.map((c) => {
              const active = state.qrCenter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={c.disabled}
                  title={c.disabled ? 'Upload a logo in Brand & Contact first' : undefined}
                  onClick={() => onUpdate({ qrCenter: c.id })}
                  className={`py-2.5 px-3 rounded-full border text-[13px] font-semibold transition-colors ${
                    c.disabled
                      ? 'bg-[#F6F8F7] border-[#E6ECE9] text-[#A2B0AA] cursor-not-allowed'
                      : active
                        ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A] cursor-pointer'
                        : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6] cursor-pointer'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 2: QR Ink Colour & Scan Frame */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">QR ink colour</span>
          <div className="grid grid-cols-3 gap-2">
            {inkModes.map((m) => {
              const active = state.qrInkMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onUpdate({ qrInkMode: m.id })}
                  className={`py-2.5 px-3 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                      : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">Scan frame</span>
          <div className="flex flex-wrap gap-1.5">
            {frames.map((f) => {
              const active = state.qrFrame === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onUpdate({ qrFrame: f.id })}
                  className={`py-2.5 px-3.5 rounded-full border text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                      : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {lowContrast && (
        <div className="rounded-xl bg-[#FEF7DA] border border-[#EED982] px-4 py-3 flex items-center justify-between gap-3 text-[12.5px] text-[#5C4300]">
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} className="shrink-0" />
            <span>
              Low QR contrast ({contrast.toFixed(1)}:1). Switch QR ink colour to Black for reliable scanning.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onUpdate({ qrInkMode: 'black' })}
            className="px-3 py-1 rounded-full bg-[#101815] text-white text-[11.5px] font-semibold whitespace-nowrap cursor-pointer"
          >
            Use Black
          </button>
        </div>
      )}

      {/* Row 3: All 30 Stand Colour Presets */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#EDF3EF]">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Stand colours</span>
        <div className="flex flex-wrap gap-2">
          {STAND_THEMES.map((preset) => {
            const active = state.themeId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onUpdate({ themeId: preset.id })}
                className={`flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border text-[12.5px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'border-[#00685A] ring-2 ring-[#00685A]/20 bg-[#F4FBF8] text-[#101815]'
                    : 'border-[#DCE6E0] bg-white text-[#2E3F38] hover:border-[#00685A]/50'
                }`}
              >
                <span className="w-5 h-5 rounded-full overflow-hidden border border-black/10 flex shrink-0">
                  <span className="w-1/2 h-full" style={{ backgroundColor: preset.accent }} />
                  <span className="w-1/2 h-full" style={{ backgroundColor: preset.isDark ? preset.bg : preset.surface }} />
                </span>
                <span className="whitespace-nowrap">{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
