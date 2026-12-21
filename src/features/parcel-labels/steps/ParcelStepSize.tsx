import React from 'react';
import { Printer, FileText, Package, Grid2x2, Grid3x3, Smartphone, SlidersHorizontal } from 'lucide-react';
import { ParcelSizeId, ParcelSizeSpec, ParcelState } from '../../../types/vistaro';
import { PARCEL_SIZES } from '../../../data/destinations';

interface ParcelStepSizeProps {
  parcel: ParcelState;
  sizeSpec: ParcelSizeSpec;
  onUpdate: (patch: Partial<ParcelState>) => void;
}

function renderSizeIcon(id: ParcelSizeId) {
  switch (id) {
    case '10_per_sheet': return <Grid2x2 size={17} />;
    case '21_per_sheet': return <Grid3x3 size={17} />;
    case 'a6_card': return <Smartphone size={17} />;
    case 'thermal_4x6': return <FileText size={17} />;
    case 'thermal_4x2': return <FileText size={17} />;
    case 'custom': return <SlidersHorizontal size={17} />;
  }
}

export const ParcelStepSize: React.FC<ParcelStepSizeProps> = ({
  parcel,
  sizeSpec,
  onUpdate,
}) => {
  const isThermal = parcel.sizeId === 'thermal_4x6' || parcel.sizeId === 'thermal_4x2';
  const isCustom = parcel.sizeId === 'custom';

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Label size</h1>
        <p className="text-[13px] text-[#5C6E67] mt-1">
          Pick what your printer uses. Every label gets its own code that works once: your buyer scans it, signs in with Google and gets your offer.
        </p>
      </div>

      {/* 6 Size Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PARCEL_SIZES.map((sz) => {
          const active = parcel.sizeId === sz.id;
          return (
            <button
              key={sz.id}
              type="button"
              onClick={() => onUpdate({ sizeId: sz.id })}
              className={`text-left rounded-2xl border p-4 flex items-center gap-3 transition-all cursor-pointer ${
                active
                  ? 'border-[#00685A] bg-[#F2F9F6] ring-1 ring-[#00685A]/25'
                  : 'border-[#DCE6E0] bg-white hover:border-[#00685A]/50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-[#DCF2EB] text-[#00685A]' : 'bg-[#F2F6F4] text-[#5C6E67]'
                }`}
              >
                {renderSizeIcon(sz.id)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13.5px] font-bold text-[#101815] whitespace-nowrap">{sz.title}</span>
                  {sz.printerBadge && (
                    <span className="px-1.5 py-0.5 rounded bg-[#101815] text-white text-[9px] font-bold leading-none">
                      {sz.printerBadge}
                    </span>
                  )}
                </div>
                <div className="text-[11.5px] text-[#5C6E67] leading-snug mt-0.5">{sz.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Thermal DPI Selector */}
      {isThermal && (
        <div className="flex flex-col gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">
            Printer resolution (on the printer&apos;s box or settings)
          </span>
          <div className="flex items-center gap-2">
            {([203, 300] as const).map((dpi) => (
              <button
                key={dpi}
                type="button"
                onClick={() => onUpdate({ thermalDpi: dpi })}
                className={`px-4 py-2 rounded-full border text-[12.5px] font-semibold cursor-pointer ${
                  parcel.thermalDpi === dpi
                    ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                    : 'bg-white border-[#DCE6E0] text-[#394A43]'
                }`}
              >
                {dpi} dpi{dpi === 203 ? ' (most)' : ''}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Custom Size Inputs */}
      {isCustom && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-[#1E2E28]">Width (mm)</span>
            <input
              type="number"
              min={30}
              max={210}
              value={parcel.customWidthMm}
              onChange={(e) => onUpdate({ customWidthMm: Math.min(210, Math.max(30, Number(e.target.value) || 30)) })}
              className="rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2 text-[14px] font-mono text-[#101815] tabular-nums"
            />
            <span className="text-[11px] text-[#73847C]">30 to 210</span>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-[#1E2E28]">Height (mm)</span>
            <input
              type="number"
              min={25}
              max={297}
              value={parcel.customHeightMm}
              onChange={(e) => onUpdate({ customHeightMm: Math.min(297, Math.max(25, Number(e.target.value) || 25)) })}
              className="rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2 text-[14px] font-mono text-[#101815] tabular-nums"
            />
            <span className="text-[11px] text-[#73847C]">25 to 297</span>
          </label>
        </div>
      )}

      {/* 3 Info Cards */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#EDF3EF]">
        <h2 className="text-[13px] font-bold text-[#101815]">What you need for {sizeSpec.title.toLowerCase()}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: <Printer size={15} />, title: 'Printer', body: sizeSpec.printerInfo },
            { icon: <FileText size={15} />, title: 'Paper', body: sizeSpec.paperInfo },
            { icon: <Package size={15} />, title: 'Per page', body: sizeSpec.perPageInfo },
          ].map((info) => (
            <div key={info.title} className="rounded-2xl bg-[#F2F6F4] p-3.5 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white text-[#00685A] flex items-center justify-center shrink-0">
                {info.icon}
              </div>
              <div>
                <div className="text-[12.5px] font-bold text-[#101815]">{info.title}</div>
                <div className="text-[11.5px] text-[#4B5E56] mt-0.5 leading-snug">{info.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[11.5px] text-[#5C6E67]">
        Mini Bluetooth label printers (50 × 30 mm, 40 × 30 mm, 50 × 50 mm) print from their own phone apps. Use Custom size for those.
      </p>
    </div>
  );
};
