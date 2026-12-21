import React from 'react';
import { GoogleG, MicroFooter, QrBox, RendererCtx, StarRow, UpiAppChips } from '../shared';

export function renderPaymentsAndReviews(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, headline, subtext, footer, upiId } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── UPI PAYMENT (8) ─────────────────────────────────────────────
    case 'upi-scan-and-pay':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} bg-[#1E3A8A] text-white text-center`}>
            <div className={`font-extrabold tracking-wide leading-none ${compact ? 'text-[10px]' : 'text-[19px]'}`}>SCAN &amp; PAY</div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>with any UPI app</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className={`font-bold truncate max-w-full ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>{ctx.businessName}</div>
            <QrBox ctx={ctx} widthPct={58} frame="border" accent="#1E3A8A" />
            <div className="w-full flex flex-col items-center gap-1">
              <div className={`font-mono font-semibold text-[#1E3A8A] truncate max-w-full ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>{upiId}</div>
              <div className={`uppercase opacity-50 tracking-wider ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>Accepted on</div>
              <UpiAppChips compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-gold-pay':
      return (
        <div className={base} style={{ backgroundColor: '#161616', color: '#F5E7C4' }}>
          <div className={`m-2 flex-1 border border-[#D4AF37]/50 flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div>
              <div className={`mx-auto rounded-full border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center font-bold ${compact ? 'w-4 h-4 text-[7px]' : 'w-7 h-7 text-[12px]'}`}>₹</div>
              <div className={`font-serif font-semibold mt-1 text-[#F5E7C4] ${compact ? 'text-[9px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Pay with UPI
              </div>
              <div className={`tracking-[0.14em] opacity-65 mt-0.5 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>GPAY · PHONEPE · PAYTM · BHIM</div>
            </div>
            <div className="bg-white p-1.5 rounded-lg w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#161616" />
            </div>
            <div>
              <div className={`font-semibold text-[#D4AF37] ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <div className={`font-mono opacity-70 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{upiId}</div>
            </div>
          </div>
        </div>
      );

    case 'upi-happy-coins':
      return (
        <div className={base} style={{ backgroundColor: '#EAFBF4', color: '#064E3B' }}>
          <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#A7F3D0]/60 pointer-events-none" />
          <div className="absolute bottom-2 left-2 w-4 h-4 rounded-full bg-[#FDE047] border border-[#CA8A04] flex items-center justify-center font-bold text-[#854D0E]" style={{ fontSize: compact ? '6px' : '9px' }}>₹</div>
          <div className="absolute bottom-8 right-2 w-5 h-5 rounded-full bg-[#FDE047] border border-[#CA8A04] flex items-center justify-center font-bold text-[#854D0E]" style={{ fontSize: compact ? '7px' : '11px' }}>₹</div>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div>
              <div className={`font-extrabold text-[#047857] leading-tight ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>Scan &amp; pay</div>
              <div className={`opacity-75 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>Any UPI app works!</div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 shadow-sm border border-[#A7F3D0] w-[60%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#047857" />
            </div>
            <div>
              <div className={`font-bold ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-mono opacity-75 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{upiId}</div>
            </div>
          </div>
        </div>
      );

    case 'upi-counter-scan-me':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <span className={`inline-block rounded-full border border-[#CBD5E1] px-1.5 py-0.5 font-semibold opacity-65 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>
                {ctx.brand.businessName ? ctx.brand.businessName.slice(0, 8) : 'Logo'}
              </span>
              <div className={`uppercase tracking-wider opacity-55 mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-tight mt-0.5 text-[#0F172A] ${compact ? 'text-[10px]' : 'text-[18px]'}`}>Scan &amp; Pay</div>
            </div>
            <div className="w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="tag" accent="#00685A" tagText="SCAN ME" />
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <div className={`font-mono font-bold text-[#00685A] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{upiId}</div>
              <div className={`opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>Pay securely using any UPI app</div>
              <UpiAppChips compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-navy-scan-pay':
      return (
        <div className={base} style={{ backgroundColor: '#F8FAFC', color: '#0B1A33' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} bg-[#0F2447] text-white text-center`}>
            <div className="flex items-center justify-between uppercase opacity-70" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>{ctx.businessName}</span>
              <span>INSTANT UPI</span>
            </div>
            <div className={`font-extrabold tracking-tight leading-none mt-1 ${compact ? 'text-[11px]' : 'text-[22px]'}`}>SCAN &amp; PAY</div>
            <div className={`opacity-75 tracking-wider mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>ALL UPI APPS ACCEPTED</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="bg-white rounded-xl p-1.5 border border-[#CBD5E1] shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F2447" />
            </div>
            <div className="w-full bg-[#E2E8F0]/70 rounded-lg px-2 py-1 flex items-center justify-between gap-1">
              <span className={`font-mono font-semibold truncate ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>{upiId}</span>
              <span className={`rounded-full bg-[#0F2447] text-white font-bold flex items-center justify-center shrink-0 ${compact ? 'w-3 h-3 text-[5px]' : 'w-5 h-5 text-[9px]'}`}>₹</span>
            </div>
            <UpiAppChips compact={compact} />
          </div>
        </div>
      );

    case 'upi-acrylic-minimal':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`m-2 flex-1 border border-[#111816] flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div className={`uppercase tracking-[0.18em] font-semibold opacity-70 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{ctx.businessName}</div>
            <div className="w-[62%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
            </div>
            <div className="w-full flex flex-col items-center gap-1">
              <div className={`font-bold ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>Scan using any app to pay</div>
              <div className="rounded-full bg-[#F1F5F9] border border-[#CBD5E1] px-2 py-0.5 font-mono truncate max-w-full" style={{ fontSize: compact ? '3.8px' : '7px' }}>
                UPI ID: {upiId}
              </div>
              <UpiAppChips compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'upi-scan-settle':
      return (
        <div className={base} style={{ backgroundColor: '#FFF7F9', color: '#3F1D2E' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif font-semibold leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Scan &amp; <span className="italic text-[#BE3D5E]">settle</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Instant checkout with any UPI app</div>
            </div>
            <div className="w-[64%] rounded-t-full rounded-b-xl bg-[#FCE7F3] p-2 pb-1.5 flex items-center justify-center aspect-square">
              <div className="w-[82%] aspect-square bg-white rounded-lg p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9E2A4D" />
              </div>
            </div>
            <div>
              <div className={`font-mono font-semibold text-[#9E2A4D] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{upiId}</div>
              <div className={`uppercase tracking-widest opacity-55 mt-0.5 ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>INSTANT UPI</div>
            </div>
          </div>
        </div>
      );

    case 'upi-quick-upi-pay':
      return (
        <div className={base} style={{ backgroundColor: '#F7F8F3', color: '#26301D' }}>
          <div className="absolute -bottom-8 left-0 right-0 h-[40%] bg-[#E4E9D6] rounded-t-[100%] pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="w-full flex items-center justify-between opacity-65" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
              <span>{ctx.businessName}</span>
              <span className="px-1 py-0.5 rounded bg-[#E4E9D6] font-bold">UPI ACCEPTED</span>
            </div>
            <div>
              <div className={`font-serif font-bold leading-[1.05] ${compact ? 'text-[10px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Quick &amp; <span className="italic font-normal text-[#556B2F]">easy</span>
                <br />
                UPI pay
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Scan with any UPI app to pay your bill</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#CBD5BE] shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#405222" />
            </div>
            <div className="w-full flex items-center justify-between gap-1">
              <span className="px-2 py-0.5 rounded-full bg-[#26301D] text-white font-mono truncate" style={{ fontSize: compact ? '3.6px' : '6.5px' }}>{upiId}</span>
              <span className="font-bold opacity-60 shrink-0" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>ALL UPI APPS</span>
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
            <div className={`font-bold text-[#BE185D] ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>{ctx.businessName}</div>
            {/* White speech bubble */}
            <div className="relative bg-white rounded-2xl border-2 border-[#EC4899] px-2.5 py-2 shadow-2xs w-full">
              <div className="flex justify-center mb-1"><GoogleG size={compact ? 11 : 18} /></div>
              <StarRow size={compact ? 7 : 12} />
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[7.5px]' : 'text-[13px]'}`}>
                {headline}
              </div>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-[#EC4899] rotate-45" />
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#EC4899] w-[54%] aspect-square flex items-center justify-center shadow-xs mt-1">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9D174D" />
            </div>
            <div className={`font-semibold text-[#BE185D] ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>♡ Thank you for visiting ♡</div>
          </div>
        </div>
      );

    case 'rev-star-block':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className="w-full h-[44%] bg-[#1A73E8] text-white flex flex-col items-center justify-center p-2 text-center" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)' }}>
            <StarRow size={compact ? 10 : 16} color="#FDE047" />
            <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>Rate us 5 stars</div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{subtext}</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="w-[56%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="border" accent="#1A73E8" ink="#0F172A" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 font-bold" style={{ fontSize: compact ? '4.5px' : '8px' }}>
                <GoogleG size={compact ? 7 : 12} />
                <span>Review us on Google</span>
              </div>
              <div className={`opacity-60 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'rev-google-counter':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className="h-1.5 w-full grid grid-cols-4">
            <div className="bg-[#4285F4]" />
            <div className="bg-[#EA4335]" />
            <div className="bg-[#FBBC05]" />
            <div className="bg-[#34A853]" />
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="flex flex-col items-center">
              <GoogleG size={compact ? 16 : 28} />
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>Your opinion matters!</div>
              <div className={`opacity-65 ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>Review us on Google</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#4285F4" ink="#111816" />
            <div className="w-full flex flex-col items-center gap-1">
              <StarRow size={compact ? 7 : 11} />
              <div className={`opacity-70 font-semibold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
          <div className="h-1.5 w-full grid grid-cols-4">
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
          <div className="h-1/3 bg-[#E5E8D5] absolute bottom-0 left-0 right-0 pointer-events-none" style={{ clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)' }} />
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between">
              <span className={`font-semibold opacity-70 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</span>
              <GoogleG size={compact ? 8 : 13} />
            </div>
            <div>
              <div className={`font-serif font-bold leading-[1.0] ${compact ? 'text-[11px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Loved it?
                <br />
                <span className="text-[#556B2F]">Tell Google</span>
              </div>
              <div className="h-0.5 w-10 bg-[#D4A017] mt-1" />
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#C5CCA9] w-[58%] aspect-square mx-auto flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#3F5022" />
            </div>
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded bg-[#3F5022] text-white font-bold uppercase ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                ★ SCAN TO RATE
              </span>
              <StarRow size={compact ? 5 : 8} />
            </div>
          </div>
        </div>
      );

    case 'rev-blush-salon':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F8', color: '#4A1D2C' }}>
          <div className="absolute bottom-0 left-0 right-0 h-[36%] bg-[#FCE1EB] rounded-t-[100%] pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div>
              <div className={`uppercase tracking-[0.16em] opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className="my-1"><StarRow size={compact ? 5 : 8} color="#F472B6" /></div>
              <div className={`font-serif italic font-bold text-[#BE3D5E] leading-none ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Loved your visit?
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>Scan to leave us a quick Google review</div>
            </div>
            <div className="w-[58%] aspect-square rounded-full bg-white border border-[#FBCFE8] p-2 shadow-xs flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={88} frame="none" ink="#9E2A4D" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <GoogleG size={compact ? 7 : 12} />
              <div className={`uppercase tracking-wider font-bold text-[#BE3D5E] ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>
                REVIEW US ON GOOGLE
              </div>
            </div>
          </div>
        </div>
      );

    case 'rev-calm-arch':
      return (
        <div className={base} style={{ backgroundColor: '#F3F7F5', color: '#1F3A34' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1">
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Your words <span className="italic">matter</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>Share your experience on Google</div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full bg-[#3A635C] flex flex-col items-center justify-center p-2.5 gap-1.5">
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#2B4E48" />
              </div>
              <GoogleG size={compact ? 7 : 12} />
              <div className={`uppercase tracking-widest font-bold text-white ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                SCAN TO REVIEW
              </div>
              <StarRow size={compact ? 4 : 7} color="#FDE047" />
            </div>
          </div>
        </div>
      );

    case 'rev-till-receipt':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#18181B' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center font-mono`}>
            <div className="w-full">
              <div className="flex items-center justify-between">
                <span className={`font-bold ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</span>
                <GoogleG size={compact ? 7 : 12} />
              </div>
              <div className={`font-extrabold mt-1 leading-none ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                RATE YOUR
                <br />
                VISIT
              </div>
              <div className="border-b border-dashed border-[#A1A1AA] my-1" />
              <div className={`space-y-0.5 text-left ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                <div className="flex justify-between"><span>01. SERVICE</span><span className="text-[#F59E0B]">★★★★★</span></div>
                <div className="flex justify-between"><span>02. QUALITY</span><span className="text-[#F59E0B]">★★★★★</span></div>
                <div className="flex justify-between font-bold"><span>TOTAL</span><span>5 STARS</span></div>
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={54} frame="none" ink="#18181B" />
            <div className={`border-t border-dashed border-[#A1A1AA] pt-1 w-full opacity-70 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
              THANK YOU · VISIT AGAIN
            </div>
          </div>
        </div>
      );

    case 'rev-thank-you-script':
      return (
        <div className={base} style={{ backgroundColor: '#FAF7F0', color: '#1C1917' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.2em] opacity-55 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>THANK YOU</div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Leave a Review
              </div>
            </div>
            <div className="w-[54%] aspect-square bg-white rounded-xl p-1.5 border border-[#E7E5E4] flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink="#1C1917" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <GoogleG size={compact ? 8 : 13} />
              <StarRow size={compact ? 4.5 : 8} />
              <div className={`font-bold uppercase tracking-wider mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <span className={`px-2 py-0.5 rounded bg-[#1C1917] text-white font-bold uppercase ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>
                {footer}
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
