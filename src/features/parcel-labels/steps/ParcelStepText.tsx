import React from 'react';
import { Check, QrCode, AlignLeft, FileText } from 'lucide-react';
import { ParcelState } from '../../../types/vistaro';
import { OFFER_LINE_PRESETS, THANK_YOU_PRESETS } from '../../../data/destinations';

interface ParcelStepTextProps {
  parcel: ParcelState;
  onUpdate: (patch: Partial<ParcelState>) => void;
}

export const ParcelStepText: React.FC<ParcelStepTextProps> = ({ parcel, onUpdate }) => {
  if (parcel.layoutMode === 'qr_only') {
    return (
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Words on the label</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Your label is just the QR right now. Add words if you want them.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => onUpdate({ layoutMode: 'short' })}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] p-4 flex flex-col gap-2 cursor-pointer transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EAF6F1] text-[#00685A] flex items-center justify-center">
              <AlignLeft size={18} />
            </div>
            <div className="text-[14px] font-bold text-[#101815]">Add a thank-you and your offer</div>
            <div className="text-[12px] text-[#5C6E67]">A short title and the offer next to the QR.</div>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ layoutMode: 'full' })}
            className="text-left rounded-2xl border border-[#DCE6E0] bg-white hover:border-[#00685A] p-4 flex flex-col gap-2 cursor-pointer transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EAF6F1] text-[#00685A] flex items-center justify-center">
              <FileText size={18} />
            </div>
            <div className="text-[14px] font-bold text-[#101815]">Add full text</div>
            <div className="text-[12px] text-[#5C6E67]">Logo, shop name, thank-you, offer and how it works.</div>
          </button>
        </div>

        <p className="text-[12px] text-[#5C6E67] flex items-center gap-2">
          <QrCode size={14} className="text-[#00685A]" />
          Or keep it as just the QR and the buyer still gets your offer when they scan it.
        </p>
      </div>
    );
  }

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Words on the label</h1>
        <p className="text-[13px] text-[#5C6E67] mt-1">
          Short words print best. Pick one below or write your own.
        </p>
      </div>

      {/* Thank-you line */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Thank-you line</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdate({ showThankYou: !parcel.showThankYou })}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
              parcel.showThankYou
                ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                : 'bg-white border-[#DCE6E0] text-[#394A43]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center border ${
                parcel.showThankYou ? 'bg-[#00685A] border-[#00685A] text-white' : 'border-[#B8C7C0]'
              }`}
            >
              {parcel.showThankYou && <Check size={11} strokeWidth={3} />}
            </span>
            <span>Show it</span>
          </button>

          {THANK_YOU_PRESETS.map((preset) => {
            const active = parcel.thankYouText === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdate({ showThankYou: true, thankYouText: preset })}
                className={`px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                    : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6]'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-[#1E2E28]">Your words</span>
          <input
            type="text"
            maxLength={60}
            value={parcel.thankYouText}
            onChange={(e) => onUpdate({ thankYouText: e.target.value })}
            placeholder="Thank you for ordering!"
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A]"
          />
        </label>
      </div>

      {/* Offer line */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#EDF3EF]">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Offer line</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdate({ showOfferLine: !parcel.showOfferLine })}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
              parcel.showOfferLine
                ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                : 'bg-white border-[#DCE6E0] text-[#394A43]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center border ${
                parcel.showOfferLine ? 'bg-[#00685A] border-[#00685A] text-white' : 'border-[#B8C7C0]'
              }`}
            >
              {parcel.showOfferLine && <Check size={11} strokeWidth={3} />}
            </span>
            <span>Show it</span>
          </button>

          {OFFER_LINE_PRESETS.map((preset) => {
            const active = parcel.offerLinePreset === preset && !parcel.customOfferLine;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdate({ showOfferLine: true, offerLinePreset: preset, customOfferLine: '' })}
                className={`px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                    : 'bg-white border-[#DCE6E0] text-[#2E3F38] hover:bg-[#F4F9F6]'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-[#1E2E28]">
            Your words <span className="font-normal text-[#73847C]">(optional)</span>
          </span>
          <input
            type="text"
            maxLength={80}
            value={parcel.customOfferLine}
            onChange={(e) => onUpdate({ customOfferLine: e.target.value })}
            placeholder={`Scan for ${parcel.couponText || '10% off your next order'}`}
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A]"
          />
          <span className="text-[11.5px] text-[#5C6E67]">Leave it empty and we write it from your coupon.</span>
        </label>
      </div>

      <div className="pt-2 border-t border-[#EDF3EF]">
        <button
          type="button"
          onClick={() => onUpdate({ layoutMode: 'qr_only' })}
          className="text-[12.5px] font-semibold text-[#1E2E28] hover:text-[#00685A] underline underline-offset-4 cursor-pointer"
        >
          Remove all text, just the QR
        </button>
      </div>
    </div>
  );
};
