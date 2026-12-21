import React from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  GoogleG,
  LogoOrText,
  MicroFooter,
  pickFooter,
  pickHeadline,
  pickLabel,
  pickSubtext,
  QrBox,
  RendererCtx,
  StarRow,
  tAccent,
  tBandText,
  tBg,
  tInk,
  tSoft,
  tSurface,
  UpiAppChips,
} from '../shared';

const RECEIPT_ZIGZAG =
  'polygon(0% 2.5%, 4% 0%, 8% 2.5%, 12% 0%, 16% 2.5%, 20% 0%, 24% 2.5%, 28% 0%, 32% 2.5%, 36% 0%, 40% 2.5%, 44% 0%, 48% 2.5%, 52% 0%, 56% 2.5%, 60% 0%, 64% 2.5%, 68% 0%, 72% 2.5%, 76% 0%, 80% 2.5%, 84% 0%, 88% 2.5%, 92% 0%, 96% 2.5%, 100% 0%, 100% 97.5%, 96% 100%, 92% 97.5%, 88% 100%, 84% 97.5%, 80% 100%, 76% 97.5%, 72% 100%, 68% 97.5%, 64% 100%, 60% 97.5%, 56% 100%, 52% 97.5%, 48% 100%, 44% 97.5%, 40% 100%, 36% 97.5%, 32% 100%, 28% 97.5%, 24% 100%, 20% 97.5%, 16% 100%, 12% 97.5%, 8% 100%, 4% 97.5%, 0% 100%)';

export function renderPaymentsAndReviews(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, blocks, upiId } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── UPI PAYMENT (8) ─────────────────────────────────────────────
    case 'upi-scan-and-pay': {
      const band = tAccent(ctx, '#1E3A8A');
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} text-center shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            <div className={`font-extrabold tracking-wide leading-none break-words ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
              {pickHeadline(ctx, 'SCAN & PAY')}
            </div>
            <div className={`opacity-85 mt-0.5 break-words ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>
              {pickSubtext(ctx, 'with any UPI app')}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            {blocks.showBrand && (
              <div className={`font-bold truncate max-w-full ${compact ? 'text-[5.2px]' : 'text-[9.5px]'}`}>
                {ctx.businessName}
              </div>
            )}
            <div className="w-[62%] aspect-square rounded-lg border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: band }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={band} />
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showShortLink && (
                <div className={`font-mono font-semibold truncate max-w-full ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`} style={{ color: band }}>
                  {upiId}
                </div>
              )}
              {blocks.showContacts && (
                <>
                  <div className={`uppercase opacity-50 tracking-wider ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                    {ctx.hasCustomLabel ? ctx.labelText : 'ACCEPTED ON'}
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
                </>
              )}
              <div className={`flex items-center justify-center gap-0.5 opacity-80 mt-0.5 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                <ShieldCheck size={compact ? 5.5 : 8.5} className="shrink-0" style={{ color: band }} />
                <span>{pickFooter(ctx, 'Money goes straight to our bank')}</span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-gold-pay': {
      const bg = ctx.isDefaultTheme ? '#151513' : theme.isDark ? theme.bg : theme.accent;
      const gold = ctx.isDefaultTheme ? '#D4AF37' : '#F5E7C4';
      const cream = '#F5E7C4';
      return (
        <div className={base} style={{ backgroundColor: bg, color: cream }}>
          <div className="m-1.5 flex-1 p-[3px] flex flex-col" style={{ border: `1px solid ${gold}99` }}>
            <div className={`flex-1 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`} style={{ border: `1px solid ${gold}55` }}>
              <div className="flex flex-col items-center max-w-full">
                <div className={`rounded-full flex items-center justify-center font-bold ${compact ? 'w-4.5 h-4.5 text-[7.5px]' : 'w-7 h-7 text-[12px]'}`} style={{ border: `1px solid ${gold}`, color: gold }}>
                  ₹
                </div>
                <div className={`font-serif font-semibold mt-1 leading-tight break-words ${compact ? 'text-[9px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)', color: cream }}>
                  {pickHeadline(ctx, 'Pay with UPI')}
                </div>
                <div className={`tracking-[0.14em] opacity-65 mt-0.5 break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                  {pickSubtext(ctx, 'GPAY · PHONEPE · PAYTM · BHIM')}
                </div>
              </div>
              <div className="bg-white p-1.5 w-[58%] aspect-square flex items-center justify-center" style={{ border: `1px solid ${gold}CC` }}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={bg} />
              </div>
              <div className="max-w-full">
                {blocks.showBrand && (
                  <div className={`font-serif font-semibold truncate ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`} style={{ fontFamily: 'var(--font-serif)', color: cream }}>
                    {ctx.businessName}
                  </div>
                )}
                {blocks.showShortLink && (
                  <div className={`font-mono opacity-85 truncate ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`} style={{ color: gold }}>
                    {upiId}
                  </div>
                )}
                {ctx.hasCustomFooter && (
                  <div className={`opacity-70 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
                )}
                <MicroFooter compact={compact} color="#A6956F" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'upi-happy-coins': {
      const bg = tBg(ctx, '#ECFDF5');
      const blob = tSurface(ctx, '#D1FAE5');
      const accent = tAccent(ctx, '#047857');
      const ink = tInk(ctx, '#064E3B');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full opacity-80 pointer-events-none" style={{ backgroundColor: blob }} />
          <span className="absolute top-1.5 left-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 13 : 20, height: compact ? 13 : 20, fontSize: compact ? '6px' : '9.5px' }}>₹</span>
          <span className="absolute top-3 right-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 11 : 17, height: compact ? 11 : 17, fontSize: compact ? '5.5px' : '8.5px' }}>₹</span>
          <span className="absolute bottom-7 left-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 11 : 17, height: compact ? 11 : 17, fontSize: compact ? '5.5px' : '8.5px' }}>₹</span>
          <span className="absolute bottom-3 right-1.5 rounded-full bg-[#FACC15] border border-[#CA8A04] flex items-center justify-center font-bold text-[#713F12] shadow-2xs" style={{ width: compact ? 14 : 22, height: compact ? 14 : 22, fontSize: compact ? '7px' : '11px' }}>₹</span>

          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="pt-0.5 max-w-full">
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[10px]' : 'text-[18.5px]'}`} style={{ color: accent }}>
                {pickHeadline(ctx, 'Scan & pay')}
              </div>
              <div className={`opacity-75 break-words ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {pickSubtext(ctx, 'Any UPI app works!')}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 shadow-sm border-[1.5px] w-[60%] aspect-square flex items-center justify-center" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
            </div>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-extrabold truncate ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              )}
              {blocks.showShortLink && (
                <div className={`font-mono opacity-75 truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{upiId}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-65 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-counter-scan-me': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#00685A');
      const soft = tSoft(ctx, '#E6F4EE');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              {blocks.showBrand && (
                <span
                  className={`rounded-full border-[1.5px] font-bold flex items-center justify-center overflow-hidden ${compact ? 'w-5.5 h-5.5 text-[3.8px]' : 'w-8.5 h-8.5 text-[6px]'}`}
                  style={{ borderColor: accent, color: accent }}
                >
                  <LogoOrText ctx={ctx} fallback="Logo" />
                </span>
              )}
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.14em] opacity-55 mt-0.5 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, 'Scan & Pay')}
              </div>
            </div>

            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square rounded-xl border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: ink }}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full text-white font-extrabold uppercase tracking-wider z-10 truncate max-w-[90%] ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`} style={{ backgroundColor: accent }}>
                {pickLabel(ctx, 'SCAN ME')}
              </span>
            </div>

            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showShortLink && (
                <span className={`px-2 py-[2px] rounded-full font-mono font-bold truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ backgroundColor: soft, color: accent }}>
                  {upiId}
                </span>
              )}
              <div className={`opacity-60 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Pay securely using any UPI app')}
              </div>
              {blocks.showContacts && <UpiAppChips compact={compact} dark={theme.isDark && !ctx.isDefaultTheme} />}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-navy-scan-pay': {
      const band = tAccent(ctx, '#0F2447');
      const badge = ctx.isDefaultTheme ? '#0D9488' : theme.accentSoft;
      const bg = tBg(ctx, '#F8FAFC');
      const ink = tInk(ctx, '#0B1A33');
      const soft = tSurface(ctx, '#E8EEF5');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3.5'} text-center shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            <div className="flex items-center justify-between gap-1">
              <span className="uppercase opacity-75 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
              <span className="px-1.5 py-[1px] rounded-full font-bold uppercase shrink-0" style={{ backgroundColor: badge, color: ctx.isDefaultTheme ? '#FFFFFF' : ink, fontSize: compact ? '2.8px' : '4.8px' }}>
                {pickLabel(ctx, 'INSTANT UPI')}
              </span>
            </div>
            <div className={`font-extrabold tracking-tight leading-none mt-1 break-words ${compact ? 'text-[11.5px]' : 'text-[22px]'}`}>
              {pickHeadline(ctx, 'SCAN & PAY')}
            </div>
            <div className={`opacity-75 tracking-wider mt-0.5 break-words ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
              {pickSubtext(ctx, 'ALL UPI APPS ACCEPTED')}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="bg-white rounded-xl p-1.5 border border-[#CBD5E1] shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={band} />
            </div>
            {blocks.showShortLink && (
              <div className="w-full rounded-lg px-2 py-1 flex items-center justify-between gap-1 text-left" style={{ backgroundColor: soft }}>
                <div className="min-w-0 leading-tight">
                  <div className="uppercase font-bold opacity-55" style={{ fontSize: compact ? '2.6px' : '4.6px' }}>UPI ID</div>
                  <div className={`font-mono font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>{upiId}</div>
                </div>
                <span className={`rounded-full text-white font-bold flex items-center justify-center shrink-0 ${compact ? 'w-3.5 h-3.5 text-[5.5px]' : 'w-5.5 h-5.5 text-[9.5px]'}`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
                  ₹
                </span>
              </div>
            )}
            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showContacts && <UpiAppChips compact={compact} dark={theme.isDark && !ctx.isDefaultTheme} />}
              {ctx.hasCustomFooter && (
                <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-acrylic-minimal': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      const borderCol = tAccent(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            {blocks.showBrand && (
              <div className="w-full border py-1 px-2" style={{ borderColor: borderCol }}>
                <div className={`uppercase tracking-[0.2em] font-semibold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                  {ctx.businessName}
                </div>
              </div>
            )}
            <div className="w-[64%] aspect-square border p-1.5 bg-white flex items-center justify-center" style={{ borderColor: borderCol }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
            </div>
            <div className="w-full flex flex-col items-center gap-1">
              <div className={`font-bold break-words ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>
                {pickHeadline(ctx, 'Scan using any app to pay')}
              </div>
              {blocks.showShortLink && (
                <div className="rounded-full bg-[#F1F5F9] border border-[#CBD5E1] px-2 py-0.5 flex items-center gap-1 max-w-full text-[#111816]" style={{ fontSize: compact ? '3.4px' : '6.2px' }}>
                  <span className="font-bold opacity-60">{pickLabel(ctx, 'UPI')} ID</span>
                  <span className="opacity-35">|</span>
                  <span className="font-mono font-bold truncate">{upiId}</span>
                </div>
              )}
              <div className={`uppercase tracking-wider opacity-50 break-words ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                {pickSubtext(ctx, 'ACCEPTED ON ALL UPI APPS')}
              </div>
              {blocks.showContacts && <UpiAppChips compact={compact} dark={theme.isDark && !ctx.isDefaultTheme} />}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-scan-settle': {
      const bg = tBg(ctx, '#FFF7F9');
      const arch = tSurface(ctx, '#F7D7E2');
      const accent = tAccent(ctx, '#BE3D5E');
      const ink = tInk(ctx, '#3F1D2E');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <span className={`rounded-full font-bold flex items-center justify-center ${compact ? 'w-4 h-4 text-[6.5px]' : 'w-6.5 h-6.5 text-[10.5px]'}`} style={{ backgroundColor: arch, color: accent }}>
                ₹
              </span>
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.16em] opacity-55 mt-0.5 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif font-semibold leading-tight mt-0.5 break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Scan &amp; <span className="italic" style={{ color: accent }}>settle</span></>))}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                {pickSubtext(ctx, 'Instant checkout with any UPI app')}
              </div>
            </div>
            <div className="w-[72%] flex-1 my-1.5 rounded-t-full rounded-b-xl p-2.5 flex items-center justify-center" style={{ backgroundColor: arch }}>
              <div className="w-[84%] aspect-square bg-white rounded-lg p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#9E2A4D' : theme.qrInk} />
              </div>
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-bold truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`} style={{ color: accent }}>{upiId}</div>
              )}
              <div className={`uppercase tracking-widest font-bold mt-0.5 truncate ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ color: accent }}>
                {pickFooter(ctx, 'INSTANT UPI')}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'upi-quick-upi-pay': {
      const bg = tBg(ctx, '#F7F8F3');
      const hill = tSurface(ctx, '#E4E9D6');
      const accent = tAccent(ctx, '#556B2F');
      const ink = tInk(ctx, '#26301D');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -bottom-8 left-0 right-0 h-[40%] rounded-t-[100%] pointer-events-none" style={{ backgroundColor: hill }} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="w-full flex items-center justify-between opacity-75 gap-1" style={{ fontSize: compact ? '3.2px' : '5.6px' }}>
              <span className="truncate">{blocks.showBrand ? ctx.businessName : ''}</span>
              <span className="px-1.5 py-[1px] rounded-full font-bold shrink-0" style={{ backgroundColor: hill }}>
                {pickLabel(ctx, 'UPI ACCEPTED')}
              </span>
            </div>
            <div className="max-w-full">
              <div className={`font-serif font-bold leading-[1.04] break-words ${compact ? 'text-[10.5px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Quick &amp; <span className="italic font-normal" style={{ color: accent }}>easy</span><br />UPI pay</>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                {pickSubtext(ctx, 'Scan with any UPI app to pay your bill')}
              </div>
            </div>
            <div className="bg-white rounded-lg p-1 shadow-xs w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent={ctx.isDefaultTheme ? '#B89B35' : accent} ink={ctx.isDefaultTheme ? '#405222' : theme.qrInk} />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-between gap-1">
                {blocks.showShortLink ? (
                  <span className="px-2 py-0.5 rounded-full text-white font-mono truncate" style={{ backgroundColor: ctx.isDefaultTheme ? '#26301D' : accent, fontSize: compact ? '3.4px' : '6px' }}>
                    {upiId}
                  </span>
                ) : <span />}
                <span className="font-bold opacity-60 shrink-0" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                  {pickFooter(ctx, 'ALL UPI APPS')}
                </span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // ── GOOGLE REVIEW (8) ───────────────────────────────────────────
    case 'rev-five-star-bubble': {
      const bg = tBg(ctx, '#FFF1F5');
      const blob = tSurface(ctx, '#FBCFE8');
      const accent = tAccent(ctx, '#EC4899');
      const ink = tInk(ctx, '#3B1024');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full opacity-60 pointer-events-none" style={{ backgroundColor: blob }} />
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-60 pointer-events-none" style={{ backgroundColor: blob }} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            {blocks.showBrand && (
              <div className={`font-bold truncate max-w-full ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: accent }}>
                {ctx.businessName}
              </div>
            )}
            <div className="relative bg-white text-[#3B1024] rounded-2xl border-2 px-2 py-1.5 shadow-2xs w-full" style={{ borderColor: accent }}>
              <div className="flex justify-center mb-0.5"><GoogleG size={compact ? 11 : 18} /></div>
              {blocks.showRating && <StarRow size={compact ? 7 : 12} />}
              <div className={`font-extrabold mt-0.5 leading-tight break-words ${compact ? 'text-[7.2px]' : 'text-[12.5px]'}`}>
                {pickHeadline(ctx, 'Loved your visit? Tell Google!')}
              </div>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-r-2 border-b-2 rotate-45" style={{ borderColor: accent }} />
            </div>
            <div className="bg-white rounded-xl p-1.5 border-[1.5px] w-[54%] aspect-square flex items-center justify-center shadow-xs mt-1" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#9D174D' : theme.qrInk} />
            </div>
            <div className="w-full">
              <div className={`font-semibold break-words ${compact ? 'text-[3.8px]' : 'text-[7px]'}`} style={{ color: accent }}>
                {ctx.hasCustomSubtext ? ctx.subtext : '♡ Thank you for visiting ♡'}
              </div>
              {ctx.hasCustomFooter && (
                <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'rev-star-block': {
      const band = tAccent(ctx, '#1A73E8');
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div
            className="w-full h-[44%] flex flex-col items-center justify-center p-2 text-center shrink-0"
            style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF'), clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)' }}
          >
            {blocks.showRating && <StarRow size={compact ? 10 : 16} color="#FDE047" />}
            <div className={`font-extrabold mt-1 leading-tight break-words max-w-full ${compact ? 'text-[10px]' : 'text-[18.5px]'}`}>
              {pickHeadline(ctx, 'Rate us 5 stars')}
            </div>
            <div className={`opacity-85 mt-0.5 break-words max-w-full ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
              {pickSubtext(ctx, 'Takes 30 seconds. Means the world to us.')}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent={ink} ink={ink} />
            <div className="flex flex-col items-center gap-0.5 w-full">
              <div className="flex items-center gap-1 font-bold" style={{ fontSize: compact ? '4.5px' : '8px' }}>
                <GoogleG size={compact ? 7 : 12} />
                <span>{pickFooter(ctx, 'Review us on Google')}</span>
              </div>
              {blocks.showBrand && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'rev-google-counter': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#1F2937');
      const accent = tAccent(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -bottom-14 -right-14 w-36 h-36 rounded-full border border-[#E5E7EB]/70 pointer-events-none" />
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center relative z-10`}>
            <div className="flex flex-col items-center max-w-full">
              <GoogleG size={compact ? 16 : 28} />
              <div className={`font-extrabold mt-1 leading-tight break-words ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                {pickHeadline(ctx, 'Your opinion matters!')}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>
                {pickSubtext(ctx, 'Review us on Google')}
              </div>
            </div>
            <div className="relative w-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className={`absolute left-0.5 opacity-70 ${compact ? 'w-3.5 h-3.5' : 'w-6 h-6'}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6c1 7 6 10 14 10" />
                <path d="M14 12l4 4-4 4" />
              </svg>
              <QrBox ctx={ctx} widthPct={58} frame="corners" accent={accent} ink={ink} />
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showRating && <StarRow size={compact ? 6.5 : 10.5} />}
              {blocks.showBrand && (
                <div className={`opacity-70 font-semibold truncate max-w-full ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{ctx.businessName}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
              )}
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
    }

    case 'rev-olive-five-star': {
      const bg = tBg(ctx, '#F5F6EE');
      const slab = tSurface(ctx, '#E5E8D5');
      const accent = tAccent(ctx, '#556B2F');
      const ink = tInk(ctx, '#2B331E');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div
            className="h-1/3 absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{ backgroundColor: slab, clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)' }}
          />
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between gap-1">
              <span className={`font-semibold opacity-70 truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
              <span className="rounded-full bg-white p-[2px] shadow-2xs inline-flex shrink-0">
                <GoogleG size={compact ? 7.5 : 12} />
              </span>
            </div>
            <div className="flex items-stretch gap-1.5">
              <span className="w-[2px] rounded-full shrink-0" style={{ backgroundColor: ctx.isDefaultTheme ? '#D4A017' : accent }} />
              <div className={`font-serif font-bold leading-[1.0] break-words ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Loved it?<br /><span style={{ color: accent }}>Tell Google</span></>))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#C5CCA9] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#3F5022' : theme.qrInk} />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-between gap-1">
                <span className={`px-2 py-0.5 rounded-full text-white font-bold uppercase truncate ${compact ? 'text-[3.3px]' : 'text-[6px]'}`} style={{ backgroundColor: ctx.isDefaultTheme ? '#1F2418' : accent }}>
                  ★ {pickLabel(ctx, 'SCAN TO RATE')}
                </span>
                {blocks.showRating && <StarRow size={compact ? 4.8 : 7.8} />}
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 truncate mt-0.5 ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-65 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'rev-blush-salon': {
      const bg = tBg(ctx, '#FFF5F8');
      const circle = tSurface(ctx, '#FCE5EE');
      const accent = tAccent(ctx, '#BE3D5E');
      const ink = tInk(ctx, '#4A1D2C');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[62%] aspect-square rounded-full opacity-70 pointer-events-none" style={{ backgroundColor: circle }} />
          <div className="absolute bottom-0 left-0 right-0 h-[34%] rounded-t-[100%] pointer-events-none" style={{ backgroundColor: circle }} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.16em] opacity-60 truncate ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              {blocks.showRating && <div className="my-0.5"><StarRow size={compact ? 4.8 : 7.8} color="#F5B301" /></div>}
              <div className={`font-serif font-bold leading-[0.98] break-words ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Loved your<br /><span className="italic" style={{ color: accent }}>visit?</span></>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Scan to leave us a quick Google review')}
              </div>
            </div>
            <div className="w-[58%] aspect-square rounded-lg bg-white p-1 shadow-xs flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent={accent} ink={ctx.isDefaultTheme ? '#9E2A4D' : theme.qrInk} />
            </div>
            <div className="flex flex-col items-center gap-0.5 max-w-full">
              <span className="rounded-full bg-white p-1 shadow-2xs inline-flex">
                <GoogleG size={compact ? 7 : 11.5} />
              </span>
              <div className={`uppercase tracking-wider font-bold truncate ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`} style={{ color: accent }}>
                {pickFooter(ctx, 'REVIEW US ON GOOGLE')}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'rev-calm-arch': {
      const bg = tBg(ctx, '#F3F7F5');
      const arch = tAccent(ctx, '#5B7670');
      const ink = tInk(ctx, '#1F3A34');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1 max-w-full">
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.16em] opacity-55 truncate ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif leading-[0.98] mt-0.5 break-words ${compact ? 'text-[11px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Your words<br /><span className="italic" style={{ color: arch }}>matter</span></>))}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, 'Share your experience on Google')}
              </div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full flex flex-col items-center justify-center p-2.5 gap-1" style={{ backgroundColor: arch }}>
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#3A544E' : theme.qrInk} />
              </div>
              <span className="rounded-full bg-white p-0.5 inline-flex">
                <GoogleG size={compact ? 7 : 11} />
              </span>
              <div className={`uppercase tracking-widest font-bold truncate max-w-full ${compact ? 'text-[3.3px]' : 'text-[6px]'}`} style={{ color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'SCAN TO REVIEW')}
              </div>
              {blocks.showRating && <StarRow size={compact ? 4 : 6.8} color="#FDE047" />}
            </div>
          </div>
        </div>
      );
    }

    case 'rev-till-receipt': {
      const outer = tSurface(ctx, '#EAECEF');
      const accent = tAccent(ctx, '#18181B');
      return (
        <div className={base} style={{ backgroundColor: outer, color: '#18181B' }}>
          <div className="p-2 flex-1 flex flex-col">
            <div
              className="bg-white flex-1 px-2 py-2.5 flex flex-col items-center justify-between text-center font-mono shadow-sm"
              style={{ clipPath: RECEIPT_ZIGZAG }}
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-1">
                  <span className={`font-bold truncate ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{blocks.showBrand ? ctx.businessName : ''}</span>
                  <GoogleG size={compact ? 7 : 11.5} />
                </div>
                <div className={`font-extrabold mt-1 leading-none break-words ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                  {pickHeadline(ctx, (<>RATE YOUR<br />VISIT</>))}
                </div>
                <div className={`opacity-55 mt-0.5 leading-tight break-words ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                  {pickSubtext(ctx, 'Scan below to leave a quick 5-star review')}
                </div>
                {blocks.showRating && (
                  <>
                    <div className="border-b border-dashed border-[#A1A1AA] my-1" />
                    <div className={`space-y-0.5 text-left ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                      <div className="flex justify-between"><span>01. SERVICE</span><span className="text-[#F59E0B]">★★★★★</span></div>
                      <div className="flex justify-between"><span>02. QUALITY</span><span className="text-[#F59E0B]">★★★★★</span></div>
                      <div className="flex justify-between font-bold"><span>TOTAL</span><span>{pickLabel(ctx, '5 STARS')}</span></div>
                    </div>
                  </>
                )}
              </div>
              <QrBox ctx={ctx} widthPct={56} frame="none" ink={accent} />
              <div className={`border-t border-dashed border-[#A1A1AA] pt-1 w-full opacity-70 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickFooter(ctx, 'THANK YOU · VISIT AGAIN')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'rev-thank-you-script': {
      const bg = tBg(ctx, '#FAF7F0');
      const ink = tInk(ctx, '#1C1917');
      const accent = tAccent(ctx, '#1C1917');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="max-w-full">
              <div className={`uppercase tracking-[0.2em] opacity-55 break-words ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                {pickSubtext(ctx, 'THANK YOU')}
              </div>
              <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {pickHeadline(ctx, 'Leave a Review')}
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl p-1.5 shadow-sm border border-[#E7E5E4] flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink={ink} />
            </div>
            <div className="flex flex-col items-center gap-0.5 max-w-full">
              <GoogleG size={compact ? 8 : 13} />
              {blocks.showRating && <StarRow size={compact ? 4.5 : 8} />}
              {blocks.showBrand && (
                <div className={`font-bold uppercase tracking-wider mt-0.5 truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`uppercase tracking-wider opacity-60 ${compact ? 'text-[2.7px]' : 'text-[4.8px]'}`}>
                SCAN TO REVIEW US ON GOOGLE
              </div>
              <span className={`px-2 py-0.5 rounded-full font-bold uppercase truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'SEE YOU AGAIN SOON')}
              </span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
