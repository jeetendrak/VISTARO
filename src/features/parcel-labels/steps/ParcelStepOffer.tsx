import React from 'react';
import { Check, ScanLine, LogIn, Gift } from 'lucide-react';
import { ParcelState } from '../../../types/vistaro';
import { COUPON_PRESETS } from '../../../data/destinations';
import { isValidPhone } from '../../../lib/qrPayload';

interface ParcelStepOfferProps {
  parcel: ParcelState;
  onUpdate: (patch: Partial<ParcelState>) => void;
}

export const ParcelStepOffer: React.FC<ParcelStepOfferProps> = ({ parcel, onUpdate }) => {
  const offerSummary = [
    parcel.giveCoupon ? `${parcel.couponText || parcel.couponPreset}, valid ${parcel.validDays} days` : null,
    parcel.giveStamp ? '1 stamp on their card' : null,
  ]
    .filter(Boolean)
    .join(' + ') || 'No offer selected yet';

  const phoneInvalid = parcel.whatsappReorder.trim().length > 0 && !isValidPhone(parcel.whatsappReorder);

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">What the buyer gets</h1>
        <p className="text-[13px] text-[#5C6E67] mt-1">
          One coupon per buyer at a time, and at most one stamp a day, so labels cannot be farmed.
        </p>
      </div>

      {/* Next-order coupon */}
      <div className="flex flex-col gap-3">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Next-order coupon</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdate({ giveCoupon: !parcel.giveCoupon })}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
              parcel.giveCoupon
                ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                : 'bg-white border-[#DCE6E0] text-[#394A43]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center border ${
                parcel.giveCoupon ? 'bg-[#00685A] border-[#00685A] text-white' : 'border-[#B8C7C0]'
              }`}
            >
              {parcel.giveCoupon && <Check size={11} strokeWidth={3} />}
            </span>
            <span>Give a coupon</span>
          </button>

          {COUPON_PRESETS.map((preset) => {
            const active = parcel.couponText === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdate({ giveCoupon: true, couponPreset: preset, couponText: preset })}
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

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_130px] gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-[#1E2E28]">Coupon</span>
            <input
              type="text"
              maxLength={100}
              disabled={!parcel.giveCoupon}
              value={parcel.couponText}
              onChange={(e) => onUpdate({ couponText: e.target.value })}
              placeholder="10% off your next order"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] disabled:opacity-50"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-[#1E2E28]">Valid for (days)</span>
            <input
              type="number"
              min={1}
              max={365}
              disabled={!parcel.giveCoupon}
              value={parcel.validDays}
              onChange={(e) => onUpdate({ validDays: Math.min(365, Math.max(1, Number(e.target.value) || 1)) })}
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] font-mono text-[#101815] tabular-nums focus:bg-white focus:border-[#00685A] disabled:opacity-50"
            />
          </label>
        </div>
      </div>

      {/* Stamp card */}
      <div className="flex flex-col gap-2 pt-2 border-t border-[#EDF3EF]">
        <span className="text-[12.5px] font-semibold text-[#1E2E28]">Stamp card</span>
        <button
          type="button"
          onClick={() => onUpdate({ giveStamp: !parcel.giveStamp })}
          className={`self-start flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] font-semibold cursor-pointer ${
            parcel.giveStamp
              ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
              : 'bg-white border-[#DCE6E0] text-[#394A43]'
          }`}
        >
          <span
            className={`w-4 h-4 rounded flex items-center justify-center border ${
              parcel.giveStamp ? 'bg-[#00685A] border-[#00685A] text-white' : 'border-[#B8C7C0]'
            }`}
          >
            {parcel.giveStamp && <Check size={11} strokeWidth={3} />}
          </span>
          <span>1 stamp on the card</span>
        </button>
      </div>

      {/* WhatsApp number for reorders */}
      <div className="flex flex-col gap-1.5 pt-2 border-t border-[#EDF3EF]">
        <label className="flex flex-col gap-1.5">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">
            WhatsApp number for reorders <span className="font-normal text-[#73847C]">(optional)</span>
          </span>
          <input
            type="tel"
            maxLength={30}
            value={parcel.whatsappReorder}
            onChange={(e) => onUpdate({ whatsappReorder: e.target.value })}
            placeholder="+91 98765 43210"
            className={`w-full rounded-xl bg-[#F2F6F4] border px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white transition-colors ${
              phoneInvalid ? 'border-[#D92D20]' : 'border-[#E0E8E3] focus:border-[#00685A]'
            }`}
          />
        </label>
        {phoneInvalid ? (
          <span className="text-[11.5px] text-[#D92D20]">Enter a valid 10–15 digit phone number.</span>
        ) : (
          <span className="text-[11.5px] text-[#5C6E67]">
            The buyer gets an &quot;Order again on WhatsApp&quot; button with their coupon code already typed.
          </span>
        )}
      </div>

      {/* What happens when they scan */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#EDF3EF]">
        <span className="text-[13px] font-bold text-[#101815]">What happens when they scan</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: <ScanLine size={15} />, title: '1 · Scans the label', body: 'With the phone camera. No app to install.' },
            { icon: <LogIn size={15} />, title: '2 · Signs in with Google', body: "One tap. That label's code is then used up." },
            { icon: <Gift size={15} />, title: '3 · Gets your offer', body: offerSummary },
          ].map((s) => (
            <div key={s.title} className="rounded-2xl bg-[#F2F6F4] p-3.5 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white text-[#00685A] flex items-center justify-center shrink-0">
                {s.icon}
              </div>
              <div>
                <div className="text-[12.5px] font-bold text-[#101815]">{s.title}</div>
                <div className="text-[11.5px] text-[#4B5E56] mt-0.5 leading-snug">{s.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
