import React from 'react';
import { Check, QrCode } from 'lucide-react';
import { ParcelLayoutMode, ParcelState } from '../../../types/vistaro';
import { getParcelColor, PARCEL_COLORS } from '../../../data/themes';

interface ParcelStepDesignProps {
  parcel: ParcelState;
  onUpdate: (patch: Partial<ParcelState>) => void;
}

export const ParcelStepDesign: React.FC<ParcelStepDesignProps> = ({ parcel, onUpdate }) => {
  const activeColor = getParcelColor(parcel.colorId);

  const layouts: Array<{ id: ParcelLayoutMode; title: string; subtitle: string; bars: number }> = [
    { id: 'qr_only', title: 'Just the QR', subtitle: 'Nothing to type', bars: 0 },
    { id: 'short', title: 'Short text', subtitle: 'Thank-you + offer', bars: 2 },
    { id: 'full', title: 'Full text', subtitle: 'Logo, name, offer', bars: 4 },
  ];

  const extras: Array<{ key: keyof ParcelState; label: string; disabled?: boolean; checked?: boolean }> = [
    { key: 'showLogo', label: 'Logo' },
    { key: 'showShopName', label: 'Shop name' },
    { key: 'showCodeUnderQr', label: 'Code under QR' },
    { key: 'showLabelNumber', label: 'Label number' },
    { key: 'roundedQr', label: 'Rounded QR' },
    { key: 'showLogo', label: 'Made with VISTARO', disabled: true, checked: true },
  ];

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Look of the label</h1>
        <p className="text-[13px] text-[#5C6E67] mt-1">
          Black and white prints sharp on any printer. Colour adds one brand colour.
        </p>
      </div>

      {/* Print in */}
      <div className="flex flex-col gap-2">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Print in</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onUpdate({ colorMode: 'bw' })}
            className={`text-left rounded-2xl border p-3.5 flex items-center gap-3 cursor-pointer transition-all ${
              parcel.colorMode === 'bw'
                ? 'border-[#00685A] bg-[#F2F9F6] ring-1 ring-[#00685A]/20'
                : 'border-[#DCE6E0] bg-white hover:border-[#00685A]/40'
            }`}
          >
            <span className="w-8 h-8 rounded-full border border-[#C6D1CC] overflow-hidden flex shrink-0 -rotate-45">
              <span className="w-1/2 h-full bg-[#101815]" />
              <span className="w-1/2 h-full bg-white" />
            </span>
            <div>
              <div className="text-[13.5px] font-bold text-[#101815]">Black &amp; white</div>
              <div className="text-[11.5px] text-[#5C6E67]">Sharp on any printer, least ink.</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ colorMode: 'color' })}
            className={`text-left rounded-2xl border p-3.5 flex items-center gap-3 cursor-pointer transition-all ${
              parcel.colorMode === 'color'
                ? 'border-[#00685A] bg-[#F2F9F6] ring-1 ring-[#00685A]/20'
                : 'border-[#DCE6E0] bg-white hover:border-[#00685A]/40'
            }`}
          >
            <span className="w-8 h-8 rounded-full shrink-0" style={{ backgroundColor: activeColor.hex }} />
            <div>
              <div className="text-[13.5px] font-bold text-[#101815]">Colour</div>
              <div className="text-[11.5px] text-[#5C6E67]">One brand colour on white.</div>
            </div>
          </button>
        </div>
      </div>

      {/* Colour Swatches when Colour is selected */}
      {parcel.colorMode === 'color' && (
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-[#1E2E28]">
            Colour · <span className="text-[#5C6E67] font-normal">{activeColor.name}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {PARCEL_COLORS.map((c) => {
              const selected = parcel.colorId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  onClick={() => onUpdate({ colorId: c.id })}
                  className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                    selected ? 'ring-2 ring-offset-2 ring-[#00685A] scale-105' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* On the label */}
      <div className="flex flex-col gap-2">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">On the label</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {layouts.map((l) => {
            const active = parcel.layoutMode === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onUpdate({ layoutMode: l.id })}
                className={`text-left rounded-2xl border p-3.5 flex flex-col gap-3 cursor-pointer transition-all ${
                  active
                    ? 'border-[#00685A] bg-[#F2F9F6] ring-1 ring-[#00685A]/20'
                    : 'border-[#DCE6E0] bg-white hover:border-[#00685A]/40'
                }`}
              >
                <div className="h-14 rounded-xl bg-white border border-[#E5ECE8] flex items-center justify-center gap-2.5 px-3">
                  <QrCode size={24} className="text-[#2E3F38] shrink-0" />
                  {l.bars > 0 && (
                    <div className="flex-1 flex flex-col gap-1.5">
                      {Array.from({ length: l.bars }).map((_, i) => (
                        <span
                          key={i}
                          className="h-1.5 rounded-full"
                          style={{
                            width: i === 0 ? '55%' : i === 1 ? '85%' : i === 2 ? '70%' : '45%',
                            backgroundColor:
                              active && i === 1 ? activeColor.hex : '#C7D3CD',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-[13px] font-bold text-[#101815]">{l.title}</div>
                  <div className="text-[11.5px] text-[#5C6E67]">{l.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Extras */}
      <div className="flex flex-col gap-2">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Extras</span>
        <div className="flex flex-wrap gap-2">
          {extras.map((ex) => {
            const isChecked = ex.disabled ? Boolean(ex.checked) : Boolean(parcel[ex.key]);
            return (
              <button
                key={ex.label}
                type="button"
                disabled={ex.disabled}
                onClick={() => !ex.disabled && onUpdate({ [ex.key]: !parcel[ex.key] } as Partial<ParcelState>)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-semibold transition-colors ${
                  ex.disabled
                    ? 'bg-[#F6F8F7] border-[#E6ECE9] text-[#A4B2AC] cursor-not-allowed'
                    : isChecked
                      ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A] cursor-pointer'
                      : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border ${
                    ex.disabled
                      ? 'bg-[#DCE3DF] border-[#DCE3DF] text-white'
                      : isChecked
                        ? 'bg-[#00685A] border-[#00685A] text-white'
                        : 'border-[#B8C7C0] bg-white'
                  }`}
                >
                  {isChecked && <Check size={11} strokeWidth={3} />}
                </span>
                <span>{ex.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[11.5px] text-[#5C6E67] mt-1">
          The code under the QR lets a buyer type it in if their camera will not scan. The label number helps you match a label to an order.
        </p>
      </div>
    </div>
  );
};
