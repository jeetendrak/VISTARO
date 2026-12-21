import React, { useState } from 'react';
import {
  CheckCircle2,
  Printer,
  Package,
  Radio,
  Store,
  LayoutGrid,
  Lock,
  Loader2,
} from 'lucide-react';
import { CounterStandState, StandTemplate, StandTheme } from '../../../types/vistaro';
import { QrValidationResult } from '../../../lib/qrPayload';
import {
  exportStandee4x6Pdf,
  exportStandeeA4TwoCardsPdf,
  exportStandeePng300Dpi,
} from '../../../lib/exportEngine';

interface StepPrintProps {
  state: CounterStandState;
  template: StandTemplate;
  theme: StandTheme;
  qrValidation: QrValidationResult;
  onUpdate: (patch: Partial<CounterStandState>) => void;
  onGoToDetails: () => void;
  onSwitchToParcel: () => void;
  onToast: (msg: string) => void;
}

const UNIT_CONVERSIONS: Record<'in' | 'mm' | 'cm' | 'px', { w: string; h: string; label: string }> = {
  in: { w: '4', h: '6', label: '4 × 6 in' },
  mm: { w: '101.6', h: '152.4', label: '101.6 × 152.4 mm' },
  cm: { w: '10.2', h: '15.2', label: '10.2 × 15.2 cm' },
  px: { w: '1200', h: '1800', label: '1200 × 1800 px' },
};

export const StepPrint: React.FC<StepPrintProps> = ({
  state,
  template,
  theme,
  qrValidation,
  onUpdate,
  onGoToDetails,
  onSwitchToParcel,
  onToast,
}) => {
  const [busy, setBusy] = useState<string | null>(null);
  const unitDim = UNIT_CONVERSIONS[state.printUnit];

  const triggerExport = async (kind: 'pdf4x6' | 'a4' | 'png') => {
    if (!qrValidation.ready) {
      onGoToDetails();
      onToast('Complete your QR destination details before printing.');
      return;
    }
    setBusy(kind);
    try {
      if (kind === 'pdf4x6') {
        await exportStandee4x6Pdf(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-Counter-Stand.pdf.');
      } else if (kind === 'a4') {
        await exportStandeeA4TwoCardsPdf(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-A4-Two-Cards.pdf.');
      } else {
        await exportStandeePng300Dpi(state, template, theme, qrValidation.payload);
        onToast('Downloaded VISTARO-Preview-300DPI.png.');
      }
    } catch {
      onToast('Could not generate file. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Main Print & Download Card */}
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-4">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Print &amp; Download</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Your files are ready below and in the preview panel on the right. Pick the one that suits how you print.
          </p>
        </div>

        {!qrValidation.ready && (
          <div className="rounded-xl bg-[#FEF7DA] border border-[#EED982] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-[#5C4300]">
              Some QRs still show sample data. Sample QRs never print.
            </span>
            <button
              type="button"
              onClick={onGoToDetails}
              className="px-4 py-1.5 rounded-full bg-[#101815] text-white text-[12px] font-semibold hover:bg-black transition-colors cursor-pointer"
            >
              Fill details
            </button>
          </div>
        )}

        {/* 3 Export Option Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => triggerExport('pdf4x6')}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] hover:bg-[#F7FBF9] p-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#101815]">Print 4×6&quot; Standee PDF</span>
                {busy === 'pdf4x6' && <Loader2 size={14} className="animate-spin text-[#00685A]" />}
              </div>
              <p className="text-[12px] text-[#5C6E67] mt-1">Best result. Take it to any print shop.</p>
            </div>
            <p className="text-[11px] font-mono text-[#73847C]">4.25 × 6.25 in with 0.125 in bleed · 300 DPI</p>
          </button>

          <button
            type="button"
            disabled={busy !== null}
            onClick={() => triggerExport('a4')}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] hover:bg-[#F7FBF9] p-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#101815]">A4 · 2 cards</span>
                {busy === 'a4' && <Loader2 size={14} className="animate-spin text-[#00685A]" />}
              </div>
              <p className="text-[12px] text-[#5C6E67] mt-1">Home or office printer. Two stands per sheet, with cut marks.</p>
            </div>
            <p className="text-[11px] font-mono text-[#73847C]">Print at 100%, not &quot;fit to page&quot;</p>
          </button>

          <button
            type="button"
            disabled={busy !== null}
            onClick={() => triggerExport('png')}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] hover:bg-[#F7FBF9] p-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#101815]">PNG 300 DPI</span>
                {busy === 'png' && <Loader2 size={14} className="animate-spin text-[#00685A]" />}
              </div>
              <p className="text-[12px] text-[#5C6E67] mt-1">Send on WhatsApp, or to a shop that wants an image.</p>
            </div>
            <p className="text-[11px] font-mono text-[#73847C]">1200 × 1800 px</p>
          </button>
        </div>

        {/* Before you print many */}
        <div className="rounded-2xl bg-[#F2F6F4] p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#101815]">Before you print many</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCF2EB] text-[#00685A] text-[10.5px] font-semibold">3 checks</span>
          </div>
          <ul className="space-y-1.5 text-[12.5px] text-[#2E3F38]">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#00685A] shrink-0 mt-0.5" />
              <span>Scan the preview on screen with two phones (Android and iPhone). For UPI, also scan with GPay or PhonePe.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#00685A] shrink-0 mt-0.5" />
              <span>At the print shop ask for 300 gsm matte card, cut to 4 × 6 in.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#00685A] shrink-0 mt-0.5" />
              <span>Slide it into any 4 × 6 in acrylic stand. Put it where people wait or pay.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Print Formats Card */}
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-bold text-[#101815]">Print formats</h2>
            <p className="text-[12px] text-[#5C6E67]">The 4 × 6 in standee and parcel labels are ready to print.</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#F1F5F3] text-[#4B5E56] text-[11px] font-semibold">
            Fixed PDFs + Modular Blank
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div className="rounded-2xl border-2 border-[#00685A] bg-[#F4FBF8] p-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Printer size={16} className="text-[#00685A]" />
              <span className="px-1.5 py-0.5 rounded bg-[#00685A] text-white text-[9.5px] font-bold">4×6 in</span>
            </div>
            <div className="text-[12.5px] font-bold text-[#101815] leading-tight">QR Standee PDF</div>
            <div className="text-[10.5px] text-[#5C6E67]">Acrylic tabletop insert</div>
          </div>

          <button
            type="button"
            onClick={onSwitchToParcel}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] p-3 flex flex-col gap-1.5 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <Package size={16} className="text-[#00685A]" />
              <span className="px-1.5 py-0.5 rounded bg-[#E6F4EE] text-[#00685A] text-[9.5px] font-bold">Open</span>
            </div>
            <div className="text-[12.5px] font-bold text-[#101815] leading-tight">Parcel Box PDF</div>
            <div className="text-[10.5px] text-[#5C6E67]">Stick on delivery bags</div>
          </button>

          {[
            { icon: <Radio size={16} />, badge: 'NFC + QR', title: 'Counter Review Card', sub: 'Tap & scan desk card · soon' },
            { icon: <Store size={16} />, badge: 'Window', title: 'Storefront Decal', sub: 'Door & glass sticker · soon' },
            { icon: <LayoutGrid size={16} />, badge: 'Custom', title: 'Blank QR + Text Set', sub: 'Build from scratch · soon' },
          ].map((fmt) => (
            <div key={fmt.title} className="rounded-2xl border border-[#E6ECE9] bg-[#FAFDFB] p-3 flex flex-col gap-1.5 opacity-75">
              <div className="flex items-center justify-between text-[#73847C]">
                {fmt.icon}
                <span className="px-1.5 py-0.5 rounded bg-[#F1F5F3] text-[#5C6E67] text-[9.5px] font-semibold">{fmt.badge}</span>
              </div>
              <div className="text-[12.5px] font-bold text-[#394A43] leading-tight">{fmt.title}</div>
              <div className="text-[10.5px] text-[#73847C]">{fmt.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Size, Aspect Ratio & Print Units Card */}
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-bold text-[#101815]">Size, Aspect Ratio &amp; Print Units</h2>
            <p className="text-[12px] text-[#5C6E67]">Direct print PDF is ready for 4 × 6 in standees.</p>
          </div>
          <div className="flex items-center bg-[#F1F5F3] rounded-full p-0.5">
            {(['in', 'mm', 'cm', 'px'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onUpdate({ printUnit: u })}
                className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                  state.printUnit === u ? 'bg-[#00685A] text-white' : 'text-[#4B5E56] hover:text-[#101815]'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <div className="rounded-xl border-2 border-[#00685A] bg-[#F4FBF8] p-3">
            <div className="text-[12.5px] font-bold text-[#101815] tabular-nums">{unitDim.label}</div>
            <div className="text-[10.5px] font-semibold text-[#00685A] mt-0.5">Print Enabled</div>
          </div>
          {[
            { label: state.printUnit === 'px' ? '900 × 900 px' : '3 × 3 in', sub: 'Square Sticker · soon' },
            { label: state.printUnit === 'px' ? '1200 × 600 px' : '4 × 2 in', sub: 'Parcel Label · soon' },
            { label: state.printUnit === 'px' ? '1500 × 2100 px' : '5 × 7 in', sub: 'Counter Tent · soon' },
            { label: 'Custom', sub: 'Any W × H · soon' },
          ].map((sz) => (
            <div key={sz.label} className="rounded-xl border border-[#E6ECE9] bg-[#FAFDFB] p-3 opacity-70">
              <div className="flex items-center justify-between gap-1 text-[12px] font-bold text-[#394A43] tabular-nums">
                <span className="truncate">{sz.label}</span>
                <Lock size={11} className="shrink-0 text-[#8C9E96]" />
              </div>
              <div className="text-[10px] text-[#73847C] mt-0.5">{sz.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
          <div className="rounded-xl bg-[#F2F6F4] px-3 py-2">
            <div className="text-[10.5px] font-semibold text-[#5C6E67]">Width ({state.printUnit})</div>
            <div className="text-[13.5px] font-bold font-mono text-[#101815] tabular-nums">{unitDim.w}</div>
          </div>
          <div className="rounded-xl bg-[#F2F6F4] px-3 py-2">
            <div className="text-[10.5px] font-semibold text-[#5C6E67]">Height ({state.printUnit})</div>
            <div className="text-[13.5px] font-bold font-mono text-[#101815] tabular-nums">{unitDim.h}</div>
          </div>
          <div className="rounded-xl bg-[#F2F6F4] px-3 py-2">
            <div className="text-[10.5px] font-semibold text-[#5C6E67]">Aspect ratio</div>
            <div className="text-[13.5px] font-bold text-[#101815]">2:3 (Standee)</div>
          </div>
          <div className="rounded-xl bg-[#E3F4EE] px-3 py-2.5 flex items-center justify-center gap-1.5 text-[#00685A] text-[12.5px] font-bold">
            <CheckCircle2 size={15} />
            <span>4×6 Print Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
