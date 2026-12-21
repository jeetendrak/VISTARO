import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { GoogleG, MicroFooter, QrBox, RendererCtx, StarRow, UpiAppChips } from '../shared';

const RECEIPT_ZIGZAG =
  'polygon(0% 2.5%, 4% 0%, 8% 2.5%, 12% 0%, 16% 2.5%, 20% 0%, 24% 2.5%, 28% 0%, 32% 2.5%, 36% 0%, 40% 2.5%, 44% 0%, 48% 2.5%, 52% 0%, 56% 2.5%, 60% 0%, 64% 2.5%, 68% 0%, 72% 2.5%, 76% 0%, 80% 2.5%, 84% 0%, 88% 2.5%, 92% 0%, 96% 2.5%, 100% 0%, 100% 97.5%, 96% 100%, 92% 97.5%, 88% 100%, 84% 97.5%, 80% 100%, 76% 97.5%, 72% 100%, 68% 97.5%, 64% 100%, 60% 97.5%, 56% 100%, 52% 97.5%, 48% 100%, 44% 97.5%, 40% 100%, 36% 97.5%, 32% 100%, 28% 97.5%, 24% 100%, 20% 97.5%, 16% 100%, 12% 97.5%, 8% 100%, 4% 97.5%, 0% 100%)';

export function renderPaymentsAndReviews(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, headline, subtext, footer, upiId } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── UPI PAYMENT (8) ─────────────────────────────────────────────
    case 'upi-scan-and-pay':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} bg-[#1E3A8A] text-white text-center shrink-0`}>
            <div className={`font-extrabold tracking-wide leading-none ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
              SCAN &amp; PAY
            </div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>with any UPI app</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className={`font-bold truncate max-w-full ${compact ? 'text-[5.2px]' : 'text-[9.5px]'}`}>
              {ctx.businessName}
            </div>
            <div className="w-[62%] aspect-square rounded-lg border-[1.5px] border-[#1E3A8A] p-1 bg-white flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E3A8A" />
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <div className={`font-mono font-semibold text-[#1E3A8A] truncate max-w-full ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                {upiId}
              </div>
              <div className={`uppercase opacity-50 tracking-wider ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                ACCEPTED ON
              </div>
              <div className="flex items-center justify-center gap-1 flex-wrap">
                {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                  <span
                    key={app}
                    className={`rounded-full border border-[#CBD5E1] bg-white font-bold text-[#1E293B] ${compact ? 'px-1 py-[1px] text-[3.1px]' : 'px-1.5 py-0.5 text-[5.5px]'}`}
                  >
                    {app}
                  </span>
                ))}
              </div>
              <div className={`flex items-center justify-center gap-0.5 text-[#475569] opacity-80 mt-0.5 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                <ShieldCheck size={compact ? 5.5 : 8.5} className="text-[#1E3A8A] shrink-0" />
                <span>Money goes straight to our bank</span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-gold-pay':
      return (
        <div className={base} style={{ backgroundColor: '#151513', color: '#F5E7C4' }}>
          <div className="m-1.5 flex-1 border border-[#D4AF37]/60 p-[3px] flex flex-col">
            <div className={`flex-1 border border-[#D4AF37]/35 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`}>
              <div className="flex flex-col items-center">
                <div className={`rounded-full border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center font-bold ${compact ? 'w-4.5 h-4.5 text-[7.5px]' : 'w-7 h-7 text-[12px]'}`}>
                  ₹
                </div>
                <div className={`font-serif font-semibold mt-1 text-[#F5E7C4] leading-tight ${compact ? 'text-[9px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  Pay with UPI
                </div>
                <div className={`tracking-[0.14em] opacity-65 mt-0.5 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                  GPAY · PHONEPE · PAYTM · BHIM
                </div>
              </div>
              <div className="bg-white p-1.5 border border-[#D4AF37]/80 w-[58%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#151513" />
              </div>
              <div>
                <div className={`font-serif font-semibold text-[#F5E7C4] ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {ctx.businessName}
                </div>
                <div className={`font-mono text-[#D4AF37] opacity-85 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                  {upiId}
                </div>
                <MicroFooter compact={compact} color="#A6956F" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'upi-happy-coins':
      return (
        <div className={base} style={{ backgroundColor: '#ECFDF5', color: '#064E3B' }}>
          {/* Soft pale circle blob behind QR */}
          <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full bg-[#D1FAE5]/80 pointer-events-none" />
          {/* 4 golden ₹ coins floating at corners */}
          <span className="absolute top-1.5 left-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 13 : 20, height: compact ? 13 : 20, fontSize: compact ? '6px' : '9.5px' }}>₹</span>
          <span className="absolute top-3 right-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 11 : 17, height: compact ? 11 : 17, fontSize: compact ? '5.5px' : '8.5px' }}>₹</span>
          <span className="absolute bottom-7 left-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 11 : 17, height: compact ? 11 : 17, fontSize: compact ? '5.5px' : '8.5px' }}>₹</span>
          <span className="absolute bottom-3 right-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 14 : 22, height: compact ? 14 : 22, fontSize: compact ? '7px' : '11px' }}>₹</span>

          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="pt-0.5">
              <div className={`font-extrabold text-[#047857] leading-tight ${compact ? 'text-[10px]' : 'text-[18.5px]'}`}>
                Scan &amp; pay
              </div>
              <div className={`opacity-75 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Any UPI app works!</div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 shadow-sm border-[1.5px] border-[#059669] w-[60%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#047857" />
            </div>
            <div>
              <div className={`font-extrabold ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <div className={`font-mono opacity-75 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{upiId}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-counter-scan-me':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <span
                className={`rounded-full border-[1.5px] border-[#00685A] text-[#00685A] font-bold flex items-center justify-center overflow-hidden ${compact ? 'w-5.5 h-5.5 text-[3.8px]' : 'w-8.5 h-8.5 text-[6px]'}`}
              >
                {ctx.brand.logoDataUrl ? (
                  <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain p-0.5" />
                ) : (
                  'Logo'
                )}
              </span>
              <div className={`uppercase tracking-[0.14em] opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif font-bold leading-tight mt-0.5 text-[#0F172A] ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Scan &amp; Pay
              </div>
            </div>

            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square rounded-xl border-[1.5px] border-[#111816] p-1 bg-white flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full bg-[#00685A] text-white font-extrabold uppercase tracking-wider z-10 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                SCAN ME
              </span>
            </div>

            <div className="w-full flex flex-col items-center gap-0.5">
              <span className={`px-2 py-[2px] rounded-full bg-[#E6F4EE] font-mono font-bold text-[#00685A] truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {upiId}
              </span>
              <div className={`opacity-60 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Pay securely using any UPI app
              </div>
              <UpiAppChips compact={compact} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-navy-scan-pay':
      return (
        <div className={base} style={{ backgroundColor: '#F8FAFC', color: '#0B1A33' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} bg-[#0F2447] text-white text-center shrink-0`}>
            <div className="flex items-center justify-between gap-1">
              <span className="uppercase opacity-75 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                {ctx.businessName}
              </span>
              <span className="px-1.5 py-[1px] rounded-full bg-[#0D9488] text-white font-bold uppercase shrink-0" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>
                INSTANT UPI
              </span>
            </div>
            <div className={`font-extrabold tracking-tight leading-none mt-1 ${compact ? 'text-[11.5px]' : 'text-[22px]'}`}>
              SCAN &amp; PAY
            </div>
            <div className={`opacity-75 tracking-wider mt-0.5 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
              ALL UPI APPS ACCEPTED
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="bg-white rounded-xl p-1.5 border border-[#CBD5E1] shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F2447" />
            </div>
            <div className="w-full bg-[#E8EEF5] rounded-lg px-2 py-1 flex items-center justify-between gap-1 text-left">
              <div className="min-w-0 leading-tight">
                <div className="uppercase font-bold opacity-55" style={{ fontSize: compact ? '2.6px' : '4.6px' }}>UPI ID</div>
                <div className={`font-mono font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>{upiId}</div>
              </div>
              <span className={`rounded-full bg-[#0F2447] text-white font-bold flex items-center justify-center shrink-0 ${compact ? 'w-3.5 h-3.5 text-[5.5px]' : 'w-5.5 h-5.5 text-[9.5px]'}`}>
                ₹
              </span>
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <UpiAppChips compact={compact} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-acrylic-minimal':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full border border-[#111816] py-1 px-2">
              <div className={`uppercase tracking-[0.2em] font-semibold ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {ctx.businessName}
              </div>
            </div>
            <div className="w-[64%] aspect-square border border-[#111816] p-1.5 bg-white flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
            </div>
            <div className="w-full flex flex-col items-center gap-1">
              <div className={`font-bold ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>Scan using any app to pay</div>
              <div className="rounded-full bg-[#F1F5F9] border border-[#CBD5E1] px-2 py-0.5 flex items-center gap-1 max-w-full" style={{ fontSize: compact ? '3.4px' : '6.2px' }}>
                <span className="font-bold opacity-60">UPI ID</span>
                <span className="opacity-35">|</span>
                <span className="font-mono font-bold truncate">{upiId}</span>
              </div>
              <div className={`uppercase tracking-wider opacity-50 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                ACCEPTED ON ALL UPI APPS
              </div>
              <UpiAppChips compact={compact} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-scan-settle':
      return (
        <div className={base} style={{ backgroundColor: '#FFF7F9', color: '#3F1D2E' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <span className={`rounded-full bg-[#F7D7E2] text-[#BE3D5E] font-bold flex items-center justify-center ${compact ? 'w-4 h-4 text-[6.5px]' : 'w-6.5 h-6.5 text-[10.5px]'}`}>
                ₹
              </span>
              <div className={`uppercase tracking-[0.16em] opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif font-semibold leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Scan &amp; <span className="italic text-[#BE3D5E]">settle</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                Instant checkout with any UPI app
              </div>
            </div>
            <div className="w-[72%] flex-1 my-1.5 rounded-t-full rounded-b-xl bg-[#F7D7E2] p-2.5 flex items-center justify-center">
              <div className="w-[84%] aspect-square bg-white rounded-lg p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9E2A4D" />
              </div>
            </div>
            <div>
              <div className={`font-mono font-bold text-[#9E2A4D] ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{upiId}</div>
              <div className={`uppercase tracking-widest font-bold text-[#BE3D5E] mt-0.5 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                INSTANT UPI
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-quick-upi-pay':
      return (
        <div className={base} style={{ backgroundColor: '#F7F8F3', color: '#26301D' }}>
          <div className="absolute -bottom-8 left-0 right-0 h-[40%] bg-[#E4E9D6] rounded-t-[100%] pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="w-full flex items-center justify-between opacity-75" style={{ fontSize: compact ? '3.2px' : '5.6px' }}>
              <span className="truncate">{ctx.businessName}</span>
              <span className="px-1.5 py-[1px] rounded-full bg-[#E4E9D6] font-bold shrink-0">UPI ACCEPTED</span>
            </div>
            <div>
              <div className={`font-serif font-bold leading-[1.04] ${compact ? 'text-[10.5px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Quick &amp; <span className="italic font-normal text-[#556B2F]">easy</span>
                <br />
                UPI pay
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                Scan with any UPI app to pay your bill
              </div>
            </div>
            <div className="bg-white rounded-lg p-1 shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#B89B35" ink="#405222" />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-between gap-1">
                <span className="px-2 py-0.5 rounded-full bg-[#26301D] text-white font-mono truncate" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                  {upiId}
                </span>
                <span className="font-bold opacity-60 shrink-0" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                  ALL UPI APPS
                </span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // ── GOOGLE REVIEW (8) ───────────────────────────────────────────
    case 'rev-five-star-bubble':
      return (
        <div className={base} style={{ backgroundColor: '#FFF1F5', color: '#3B1024' }}>
          <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-[#FBCFE8]/60 pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-[#FBCFE8]/60 pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className={`font-bold text-[#BE185D] ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>
              {ctx.businessName}
            </div>
            <div className="relative bg-white rounded-2xl border-2 border-[#EC4899] px-2 py-1.5 shadow-2xs w-full">
              <div className="flex justify-center mb-0.5"><GoogleG size={compact ? 11 : 18} /></div>
              <StarRow size={compact ? 7 : 12} />
              <div className={`font-extrabold mt-0.5 leading-tight ${compact ? 'text-[7.2px]' : 'text-[12.5px]'}`}>
                {headline || 'Loved your visit? Tell Google!'}
              </div>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-[#EC4899] rotate-45" />
            </div>
            <div className="bg-white rounded-xl p-1.5 border-[1.5px] border-[#EC4899] w-[54%] aspect-square flex items-center justify-center shadow-xs mt-1">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9D174D" />
            </div>
            <div className="w-full">
              <div className={`font-semibold text-[#BE185D] ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>
                ♡ Thank you for visiting ♡
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'rev-star-block':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div
            className="w-full h-[44%] bg-[#1A73E8] text-white flex flex-col items-center justify-center p-2 text-center shrink-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)' }}
          >
            <StarRow size={compact ? 10 : 16} color="#FDE047" />
            <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[10px]' : 'text-[18.5px]'}`}>
              Rate us 5 stars
            </div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
              {subtext || 'Takes 30 seconds. Means the world to us.'}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#111816" ink="#0F172A" />
            <div className="flex flex-col items-center gap-0.5 w-full">
              <div className="flex items-center gap-1 font-bold" style={{ fontSize: compact ? '4.5px' : '8px' }}>
                <GoogleG size={compact ? 7 : 12} />
                <span>Review us on Google</span>
              </div>
              <div className={`opacity-60 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'rev-google-counter':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          {/* Faint concentric arcs */}
          <div className="absolute -bottom-14 -right-14 w-36 h-36 rounded-full border border-[#E5E7EB]/70 pointer-events-none" />
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center relative z-10`}>
            <div className="flex flex-col items-center">
              <GoogleG size={compact ? 16 : 28} />
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                Your opinion matters!
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>Review us on Google</div>
            </div>
            <div className="relative w-full flex items-center justify-center">
              {/* Cute small curved arrow pointing from left margin toward QR */}
              <svg viewBox="0 0 24 24" className={`absolute left-0.5 text-[#1F2937] opacity-70 ${compact ? 'w-3.5 h-3.5' : 'w-6 h-6'}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6c1 7 6 10 14 10" />
                <path d="M14 12l4 4-4 4" />
              </svg>
              <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#111816" ink="#111816" />
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <StarRow size={compact ? 6.5 : 10.5} />
              <div className={`opacity-70 font-semibold ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{ctx.businessName}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
          <div className="h-1.5 w-full grid grid-cols-4 shrink-0">
            <div className="bg-[#4285F4]" />
            <div className="bg-[#EA4335]" />
            <div className="bg-[#FBBC05]" />
            <div className="bg-[#34A853]" />
          </div>
        </div>
      );

    case 'rev-olive-five-star':
      return (
        <div className={base} style={{ backgroundColor: '#F5F6EE', color: '#2B331E' }}>
          <div
            className="h-1/3 bg-[#E5E8D5] absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{ clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)' }}
          />
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between">
              <span className={`font-semibold opacity-70 truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                {ctx.businessName}
              </span>
              <span className="rounded-full bg-white p-[2px] shadow-2xs inline-flex shrink-0">
                <GoogleG size={compact ? 7.5 : 12} />
              </span>
            </div>
            <div className="flex items-stretch gap-1.5">
              <span className="w-[2px] bg-[#D4A017] rounded-full shrink-0" />
              <div className={`font-serif font-bold leading-[1.0] ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Loved it?
                <br />
                <span className="text-[#556B2F]">Tell Google</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#C5CCA9] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#3F5022" />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full bg-[#1F2418] text-white font-bold uppercase ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>
                  ★ SCAN TO RATE
                </span>
                <StarRow size={compact ? 4.8 : 7.8} />
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'rev-blush-salon':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F8', color: '#4A1D2C' }}>
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[62%] aspect-square rounded-full bg-[#FCE5EE]/70 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-[34%] bg-[#FCE1EB] rounded-t-[100%] pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div>
              <div className={`uppercase tracking-[0.16em] opacity-60 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                {ctx.businessName}
              </div>
              <div className="my-0.5"><StarRow size={compact ? 4.8 : 7.8} color="#F5B301" /></div>
              <div className={`font-serif font-bold leading-[0.98] ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Loved your
                <br />
                <span className="italic text-[#BE3D5E]">visit?</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                Scan to leave us a quick Google review
              </div>
            </div>
            <div className="w-[58%] aspect-square rounded-lg bg-white p-1 shadow-xs flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#BE3D5E" ink="#9E2A4D" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="rounded-full bg-white p-1 shadow-2xs inline-flex">
                <GoogleG size={compact ? 7 : 11.5} />
              </span>
              <div className={`uppercase tracking-wider font-bold text-[#BE3D5E] ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                REVIEW US ON GOOGLE
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'rev-calm-arch':
      return (
        <div className={base} style={{ backgroundColor: '#F3F7F5', color: '#1F3A34' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1">
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif leading-[0.98] mt-0.5 ${compact ? 'text-[11px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Your words
                <br />
                <span className="italic text-[#5B7670]">matter</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                Share your experience on Google
              </div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full bg-[#5B7670] flex flex-col items-center justify-center p-2.5 gap-1">
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#3A544E" />
              </div>
              <span className="rounded-full bg-white p-0.5 inline-flex">
                <GoogleG size={compact ? 7 : 11} />
              </span>
              <div className={`uppercase tracking-widest font-bold text-white ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>
                SCAN TO REVIEW
              </div>
              <StarRow size={compact ? 4 : 6.8} color="#FDE047" />
            </div>
          </div>
        </div>
      );

    case 'rev-till-receipt':
      return (
        <div className={base} style={{ backgroundColor: '#EAECEF', color: '#18181B' }}>
          <div className="p-2 flex-1 flex flex-col">
            <div
              className="bg-white flex-1 px-2 py-2.5 flex flex-col items-center justify-between text-center font-mono shadow-sm"
              style={{ clipPath: RECEIPT_ZIGZAG }}
            >
              <div className="w-full">
                <div className="flex items-center justify-between">
                  <span className={`font-bold truncate ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</span>
                  <GoogleG size={compact ? 7 : 11.5} />
                </div>
                <div className={`font-extrabold mt-1 leading-none ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                  RATE YOUR
                  <br />
                  VISIT
                </div>
                <div className={`opacity-55 mt-0.5 leading-tight ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                  Scan below to leave a quick 5-star review
                </div>
                <div className="border-b border-dashed border-[#A1A1AA] my-1" />
                <div className={`space-y-0.5 text-left ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  <div className="flex justify-between"><span>01. SERVICE</span><span className="text-[#F59E0B]">★★★★★</span></div>
                  <div className="flex justify-between"><span>02. QUALITY</span><span className="text-[#F59E0B]">★★★★★</span></div>
                  <div className="flex justify-between font-bold"><span>TOTAL</span><span>5 STARS</span></div>
                </div>
              </div>
              <QrBox ctx={ctx} widthPct={56} frame="none" ink="#18181B" />
              <div className={`border-t border-dashed border-[#A1A1AA] pt-1 w-full opacity-70 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                THANK YOU · VISIT AGAIN
              </div>
            </div>
          </div>
        </div>
      );

    case 'rev-thank-you-script':
      return (
        <div className={base} style={{ backgroundColor: '#FAF7F0', color: '#1C1917' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.2em] opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                THANK YOU
              </div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Leave a Review
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl p-1.5 shadow-sm border border-[#E7E5E4] flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink="#1C1917" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <GoogleG size={compact ? 8 : 13} />
              <StarRow size={compact ? 4.5 : 8} />
              <div className={`font-bold uppercase tracking-wider mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`uppercase tracking-wider opacity-60 ${compact ? 'text-[2.7px]' : 'text-[4.8px]'}`}>
                SCAN TO REVIEW US ON GOOGLE
              </div>
              <span className={`px-2 py-0.5 rounded-full bg-[#1C1917] text-white font-bold uppercase ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                {footer || 'SEE YOU AGAIN SOON'}
              </span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    default:
      return null;
  }
}
