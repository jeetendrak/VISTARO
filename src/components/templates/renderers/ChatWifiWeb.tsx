import React from 'react';
import { Utensils, Sparkles, Lock, MessageCircle, Globe, Heart, Send, Leaf } from 'lucide-react';
import {
  LogoOrText,
  MicroFooter,
  pickFooter,
  pickHeadline,
  pickLabel,
  pickSubtext,
  QrBox,
  RendererCtx,
  tAccent,
  tBandText,
  tBg,
  tInk,
  tSoft,
  tSurface,
  WhatsAppLogo,
  WifiArcIcon,
} from '../shared';

export function renderChatWifiWeb(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, blocks, wifiSsid, wifiPass, waPhone, websiteText } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── WHATSAPP CHAT (8) ───────────────────────────────────────────
    case 'wa-chat-screen': {
      const band = tAccent(ctx, '#075E54');
      const wall = tSurface(ctx, '#ECE5DD');
      return (
        <div className={base} style={{ backgroundColor: wall, color: '#111B21' }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2.5'} flex items-center gap-1.5 shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            {blocks.showBrand && (
              <span className={`rounded-full bg-white font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-4.5 h-4.5 text-[3.5px]' : 'w-6.5 h-6.5 text-[6px]'}`} style={{ color: band }}>
                <LogoOrText ctx={ctx} fallback="Logo" />
              </span>
            )}
            <div className="min-w-0">
              {blocks.showBrand && (
                <div className={`font-bold leading-none truncate ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`opacity-80 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>online</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between relative">
            <Send size={compact ? 8 : 13} className="absolute top-3 left-2 text-[#075E54]/10 pointer-events-none" />
            <Heart size={compact ? 8 : 13} className="absolute top-12 right-2 text-[#075E54]/10 pointer-events-none" />
            {blocks.showContacts && (
              <div className="p-2 space-y-1">
                <div className="ml-auto bg-[#DCF8C6] rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.5px' : '6.4px' }}>
                  Hi! Can I order on WhatsApp? <span className="text-[#34B7F1]">✓✓</span>
                </div>
                <div className="mr-auto bg-white rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.5px' : '6.4px' }}>
                  {pickSubtext(ctx, 'Yes! Scan the QR and message us anytime.')}
                </div>
              </div>
            )}
            <div className="bg-white px-2 py-2 flex flex-col items-center gap-1 text-center mt-auto">
              <div className={`font-bold break-words max-w-full ${compact ? 'text-[4.6px]' : 'text-[8.2px]'}`}>
                {pickHeadline(ctx, 'Scan to chat on WhatsApp')}
              </div>
              <div className="w-[54%] aspect-square rounded-lg border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: ctx.isDefaultTheme ? '#25D366' : band }}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={band} />
              </div>
              {blocks.showShortLink && (
                <div className="flex items-center justify-center gap-1 font-mono font-bold" style={{ color: band, fontSize: compact ? '3.8px' : '7px' }}>
                  <WhatsAppLogo size={compact ? 7 : 11} />
                  <span>{waPhone}</span>
                </div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'wa-order-now': {
      const bg = tAccent(ctx, '#16A34A');
      const ink = tBandText(ctx, '#FFFFFF');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-85 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-extrabold uppercase leading-none mt-1 break-words ${compact ? 'text-[14px]' : 'text-[26px]'}`}>
                {pickHeadline(ctx, 'ORDER NOW')}
              </div>
              <div className={`opacity-90 mt-0.5 break-words ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>
                {pickSubtext(ctx, 'on WhatsApp · we reply fast')}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[64%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#14532D' : theme.qrInk} />
            </div>
            <div className="flex flex-col items-center gap-0.5 max-w-full">
              {blocks.showShortLink && (
                <span className={`font-mono font-bold flex items-center gap-1 ${compact ? 'text-[5.2px]' : 'text-[9.2px]'}`}>
                  <WhatsAppLogo size={compact ? 8 : 13} />
                  {waPhone}
                </span>
              )}
              <span className={`opacity-80 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickFooter(ctx, 'Open your camera and scan')}
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'wa-quiet-chat': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#1F2937');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <MessageCircle size={compact ? 15 : 24} strokeWidth={1.35} />
              <div className={`font-serif font-medium mt-1 break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, 'Let’s talk')}
              </div>
              <div className={`opacity-60 mt-0.5 max-w-[85%] leading-snug break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Questions, orders or bookings. We reply on WhatsApp.')}
              </div>
              <div className="w-8 h-px bg-[#D1D5DB] mx-auto mt-1" />
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent={tAccent(ctx, '#1F2937')} ink={ink} />
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-bold truncate ${compact ? 'text-[4.6px]' : 'text-[8.2px]'}`}>{waPhone}</div>
              )}
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-55 mt-0.5 truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-55 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'wa-chat-window': {
      const band = tAccent(ctx, '#128C4A');
      const bg = tBg(ctx, '#F3FBF6');
      const ink = tInk(ctx, '#0E2418');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} flex items-center justify-between gap-1 shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            {blocks.showBrand ? (
              <div className="flex items-center gap-1 min-w-0">
                <span className={`rounded-full bg-white font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-3.5 h-3.5 text-[2.8px]' : 'w-5 h-5 text-[4.5px]'}`} style={{ color: band }}>
                  <LogoOrText ctx={ctx} fallback="Logo" imgClassName="w-full h-full object-contain" />
                </span>
                <div className="min-w-0">
                  <div className={`font-bold truncate ${compact ? 'text-[4.6px]' : 'text-[8px]'}`}>{ctx.businessName}</div>
                  <div className={`opacity-80 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>Online · replies fast</div>
                </div>
              </div>
            ) : <span />}
            <WhatsAppLogo size={compact ? 9.5 : 14} />
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between text-center`}>
            {blocks.showContacts && (
              <div className="space-y-1 text-left text-[#0E2418]">
                <div className="bg-white rounded-lg px-1.5 py-0.5 border border-[#DCF4E5]" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                  Hi! I would like to place an order
                </div>
                <div className="ml-auto bg-[#D7F3E2] rounded-lg px-1.5 py-0.5 max-w-[82%]" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                  {pickSubtext(ctx, 'Sure! Send us your order here')}
                </div>
              </div>
            )}
            <div className={`font-extrabold break-words ${compact ? 'text-[7.8px]' : 'text-[13.5px]'}`}>
              {pickHeadline(ctx, 'Order on WhatsApp')}
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent={band} ink={ink} />
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-bold truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`} style={{ color: band }}>{waPhone}</div>
              )}
              <div className={`opacity-60 break-words ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                {pickFooter(ctx, 'Order · Pickup · Support')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'wa-order-now-header': {
      const band = tAccent(ctx, '#064E3B');
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0E2418');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} text-center shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            <div className="flex items-center justify-between uppercase opacity-80" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{blocks.showBrand ? ctx.businessName : ''}</span>
              <WhatsAppLogo size={compact ? 8 : 13} />
            </div>
            <div className={`font-extrabold uppercase leading-none mt-1 break-words ${compact ? 'text-[12px]' : 'text-[23px]'}`}>
              {pickHeadline(ctx, 'ORDER NOW')}
            </div>
            <div className={`opacity-80 mt-0.5 tracking-wider break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
              {pickSubtext(ctx, 'CHAT WITH US DIRECTLY ON WHATSAPP')}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={58} frame="border" accent={band} ink={ink} />
            <div className="w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-extrabold flex items-center justify-center gap-1 ${compact ? 'text-[6.8px]' : 'text-[12px]'}`} style={{ color: band }}>
                  <WhatsAppLogo size={compact ? 8 : 13} />
                  <span>{waPhone}</span>
                </div>
              )}
              {blocks.showContacts && (
                <div className={`border-t border-[#E5E7EB] pt-1 mt-1 flex items-center justify-around opacity-65 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                  <span>Quick replies</span>
                  <span>Easy orders</span>
                  <span>Bookings</span>
                </div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate mt-0.5 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'wa-clinic-desk': {
      const band = tAccent(ctx, '#065F46');
      const bg = tBg(ctx, '#F1F7F4');
      const ink = tInk(ctx, '#0A221B');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} shrink-0`} style={{ backgroundColor: band, color: tBandText(ctx, '#FFFFFF') }}>
            <div className="flex items-center justify-between opacity-80" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{blocks.showBrand ? ctx.businessName : ''}</span>
              <WhatsAppLogo size={compact ? 8 : 13} />
            </div>
            <div className={`font-extrabold leading-tight mt-0.5 break-words ${compact ? 'text-[9.2px]' : 'text-[16.5px]'}`}>
              {pickHeadline(ctx, (<>Message us on <span style={{ color: ctx.isDefaultTheme ? '#6EE7B7' : '#FFFFFF' }}>WhatsApp</span></>))}
            </div>
            <div className={`opacity-80 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
              {pickSubtext(ctx, 'Book appointments & ask questions in seconds')}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent={band} ink={ink} />
            {blocks.showContacts && (
              <div className="flex items-center justify-center gap-1 flex-wrap">
                {['Book visit', 'Ask a question', 'Reschedule'].map((c) => (
                  <span key={c} className="px-1.5 py-0.5 rounded-full bg-white border font-semibold" style={{ borderColor: `${band}55`, color: band, fontSize: compact ? '3px' : '5.5px' }}>
                    {c}
                  </span>
                ))}
              </div>
            )}
            <div className="w-full flex items-center justify-between opacity-75 gap-1" style={{ fontSize: compact ? '3.4px' : '6px' }}>
              <span className="font-mono font-bold truncate">{blocks.showShortLink ? waPhone : ''}</span>
              <span className="uppercase font-bold shrink-0">{pickFooter(ctx, 'SCAN TO CHAT')}</span>
            </div>
          </div>
        </div>
      );
    }

    case 'wa-ivory-concierge': {
      const bg = tBg(ctx, '#FAF5EC');
      const ink = tInk(ctx, '#2D2218');
      const accent = tAccent(ctx, '#B0832A');
      const soft = tSurface(ctx, '#EFE5D4');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="m-1.5 flex-1 border border-[#DFD2BE] flex flex-col items-center justify-between text-center p-2">
            <WhatsAppLogo size={compact ? 14 : 22} />
            <div className="max-w-full">
              <div className={`font-serif font-semibold leading-tight break-words ${compact ? 'text-[9.8px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Personal styling<br /><span className="italic" style={{ color: accent }}>&amp; inquiries</span></>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Scan to chat with our team on WhatsApp')}
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#4B3420' : theme.qrInk} />
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <span className={`px-2 py-0.5 rounded-full font-mono font-bold truncate inline-block max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ backgroundColor: soft }}>
                  {waPhone}
                </span>
              )}
              <div className={`uppercase tracking-widest opacity-55 mt-1 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {pickFooter(ctx, 'WHATSAPP CONCIERGE')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'wa-green-squircle': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#14532D');
      const accent = tAccent(ctx, '#14532D');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              {blocks.showBrand ? (
                <span className={`px-1.5 py-[1px] rounded-full font-bold shrink-0 inline-flex items-center justify-center overflow-hidden ${compact ? 'text-[2.8px]' : 'text-[4.8px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                  <LogoOrText ctx={ctx} fallback="Logo" imgClassName="h-3 max-w-[20px] object-contain" />
                </span>
              ) : <span />}
              <span className={`uppercase font-bold opacity-65 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
            </div>
            <div className="max-w-full">
              <div className={`uppercase tracking-widest opacity-55 break-words ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                {pickSubtext(ctx, 'APPOINTMENTS & INQUIRIES')}
              </div>
              <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[12px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {pickHeadline(ctx, 'Chat with us')}
              </div>
            </div>
            <div className="relative w-[68%] aspect-square rounded-[26%] p-[11%] flex items-center justify-center shadow-sm" style={{ backgroundColor: accent }}>
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs">
                <WhatsAppLogo size={compact ? 11 : 17} />
              </span>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
              </div>
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-bold truncate ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{waPhone}</div>
              )}
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full font-bold uppercase truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'MESSAGE ON WHATSAPP')}
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // ── GUEST WIFI (8) ──────────────────────────────────────────────
    case 'wifi-waves': {
      const bg = tBg(ctx, '#F5F8FF');
      const soft = tSurface(ctx, '#DBEAFE');
      const accent = tAccent(ctx, '#1D4ED8');
      const ink = tInk(ctx, '#0F172A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <div className={`rounded-full flex items-center justify-center ${compact ? 'w-9 h-9' : 'w-14 h-14'}`} style={{ backgroundColor: soft }}>
                <WifiArcIcon size={compact ? 22 : 34} color={accent} />
              </div>
              <div className={`font-extrabold mt-1 leading-tight break-words ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`}>
                {pickHeadline(ctx, 'Free WiFi')}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                {pickSubtext(ctx, 'Scan to connect. No password typing.')}
              </div>
            </div>
            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square rounded-xl border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: accent }}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full font-extrabold uppercase tracking-wider z-10 truncate max-w-[90%] ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickLabel(ctx, 'CONNECT')}
              </span>
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showShortLink && (
                <span className={`px-2 py-[2px] rounded-full font-mono font-bold truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ backgroundColor: soft, color: accent }}>
                  Network: {wifiSsid}
                </span>
              )}
              {blocks.showBrand && (
                <div className={`uppercase opacity-55 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{ctx.businessName}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-55 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'wifi-cafe-cup': {
      const bg = tBg(ctx, '#F3E7D7');
      const accent = tAccent(ctx, '#92400E');
      const ink = tInk(ctx, '#3E2716');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <WifiArcIcon size={compact ? 13 : 20} color={accent} />
              <svg viewBox="0 0 40 24" className={`${compact ? 'w-7 h-4' : 'w-11 h-6.5'} -mt-0.5`}>
                <path d="M5 4 H30 V14 C30 20 25 22 17.5 22 C10 22 5 20 5 14 Z" fill={accent} />
                <path d="M30 7 H33.5 C36 7 36 14 33.5 14 H30" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {pickHeadline(ctx, 'Free WiFi')}
              </div>
              <div className={`opacity-70 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, ctx.subtext || 'Grab a coffee & connect')}
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border-[1.5px] w-[58%] aspect-square flex items-center justify-center" style={{ borderColor: `${accent}99` }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#5C3A21' : theme.qrInk} />
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-mono font-semibold truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>Network: {wifiSsid}</div>
              )}
              {blocks.showBrand && (
                <div className={`font-bold mt-0.5 truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{ctx.businessName}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'wifi-plain': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`uppercase tracking-[0.2em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                {pickLabel(ctx, 'GUEST NETWORK')}
              </div>
              <div className={`font-extrabold tracking-tight leading-none mt-0.5 break-words ${compact ? 'text-[20px]' : 'text-[38px]'}`}>
                {pickHeadline(ctx, 'WIFI')}
              </div>
              <div className="w-full h-px opacity-30 my-1.5" style={{ backgroundColor: ink }} />
              {blocks.showShortLink && (
                <div className={`font-mono font-semibold truncate ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>Network: {wifiSsid}</div>
              )}
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent={tAccent(ctx, '#111816')} ink={ink} />
            <div className="w-full">
              <div className={`opacity-65 break-words ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {pickSubtext(ctx, 'Point your camera at the code')}
              </div>
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.14em] font-bold mt-0.5 truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'wifi-guest-access-pass': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#1D4ED8');
      const soft = tSoft(ctx, '#DBEAFE');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full relative`}>
            <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full border pointer-events-none" style={{ borderColor: soft }} />
            <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] aspect-square rounded-full border pointer-events-none" style={{ borderColor: `${soft}88` }} />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-1">
                <span className={`uppercase font-bold opacity-60 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {blocks.showBrand ? ctx.businessName : ''}
                </span>
                <span className={`px-1.5 py-[1px] rounded-full font-bold shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`} style={{ backgroundColor: soft, color: accent }}>
                  {pickLabel(ctx, 'FREE')}
                </span>
              </div>
              <div className={`font-extrabold leading-[0.95] mt-1 break-words ${compact ? 'text-[12px]' : 'text-[22px]'}`}>
                {pickHeadline(ctx, (<>GUEST<br /><span style={{ color: accent }}>WIFI</span></>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, ctx.subtext)}
              </div>
            </div>
            <div className="relative z-10 w-[60%] mx-auto aspect-square rounded-xl border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
            </div>
            {blocks.showShortLink && (
              <div className={`relative z-10 grid grid-cols-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] divide-x divide-[#CBD5E1] px-1.5 py-1 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                <div className="pr-1">
                  <div className="uppercase opacity-50">Network</div>
                  <div className="font-mono font-bold truncate">{wifiSsid}</div>
                </div>
                <div className="pl-1.5">
                  <div className="uppercase opacity-50">Password</div>
                  <div className="font-mono font-bold truncate">{wifiPass}</div>
                </div>
              </div>
            )}
            {ctx.hasCustomFooter && (
              <div className={`relative z-10 text-center opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
            )}
          </div>
        </div>
      );
    }

    case 'wifi-hotel-lobby': {
      const bg = tBg(ctx, '#FAF5EC');
      const soft = tSurface(ctx, '#DCECE8');
      const accent = tAccent(ctx, '#1E6B60');
      const ink = tInk(ctx, '#1F3A34');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            {blocks.showBrand && (
              <div className={`uppercase tracking-[0.18em] opacity-55 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {ctx.businessName}
              </div>
            )}
            <div className="flex flex-col items-center max-w-full">
              <div className={`rounded-full flex items-center justify-center mb-1 ${compact ? 'w-7 h-7' : 'w-11 h-11'}`} style={{ backgroundColor: soft }}>
                <WifiArcIcon size={compact ? 14 : 22} color={accent} />
              </div>
              <div className={`font-serif leading-tight break-words ${compact ? 'text-[9.5px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Complimentary<br /><span className="italic" style={{ color: accent }}>guest WiFi</span></>))}
              </div>
              <div className={`opacity-60 mt-0.5 max-w-[90%] leading-tight break-words ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                {pickSubtext(ctx, 'Point your phone camera at the code below to join automatically')}
              </div>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#CBDAD6] w-[54%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
            </div>
            {blocks.showShortLink && (
              <div className={`grid grid-cols-2 gap-1.5 w-full border-t border-[#D2DFDC] pt-1 font-serif ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                <div><div className="opacity-55 font-sans">NETWORK</div><div className="font-mono font-bold truncate">{wifiSsid}</div></div>
                <div><div className="opacity-55 font-sans">PASSWORD</div><div className="font-mono font-bold truncate">{wifiPass}</div></div>
              </div>
            )}
            {ctx.hasCustomFooter && (
              <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
            )}
          </div>
        </div>
      );
    }

    case 'wifi-big-type': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#1F2937');
      const accent = tAccent(ctx, '#EA580C');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: accent }} />
          <div className={`${pad} flex-1 flex flex-col justify-between relative`}>
            <div className="absolute inset-x-4 top-[54%] h-px bg-[#E5E7EB]/80 pointer-events-none" />
            <div className="absolute inset-y-12 left-1/2 w-px bg-[#E5E7EB]/80 pointer-events-none" />
            <div className="relative z-10 flex items-start justify-between gap-1">
              <div className="min-w-0">
                <div className={`font-extrabold leading-none break-words ${compact ? 'text-[15px]' : 'text-[28px]'}`}>
                  {pickHeadline(ctx, 'WIFI')}
                </div>
                <div className={`font-bold uppercase tracking-wider truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`} style={{ color: accent }}>
                  {pickSubtext(ctx, 'SCAN TO JOIN')}
                </div>
              </div>
              <span className={`px-1.5 py-0.5 rounded bg-[#111816] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                FREE
              </span>
            </div>
            <div className="relative w-[60%] mx-auto aspect-square z-10">
              <div className="absolute inset-0 translate-x-[3px] translate-y-[3px] bg-[#111816]" />
              <div className="relative w-full h-full bg-white p-1 border-[1.5px] border-[#111816] flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
              </div>
            </div>
            <div className="relative z-10 border-t border-dashed border-[#CBD5E1] pt-1 flex items-center justify-between gap-1">
              {blocks.showShortLink ? (
                <div className="min-w-0 leading-tight font-mono" style={{ fontSize: compact ? '3.2px' : '5.8px' }}>
                  <div className="font-bold truncate">NET: {wifiSsid}</div>
                  <div className="opacity-65 truncate">PASS: {wifiPass}</div>
                </div>
              ) : <span />}
              <span className={`px-1.5 py-0.5 rounded-full text-white font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickLabel(ctx, 'JOIN NOW')}
              </span>
            </div>
            {ctx.hasCustomFooter && (
              <div className={`relative z-10 text-center opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
            )}
          </div>
        </div>
      );
    }

    case 'wifi-matte-charcoal': {
      const bg = ctx.isDefaultTheme ? '#1E2423' : theme.isDark ? theme.bg : theme.accent;
      const mint = ctx.isDefaultTheme ? '#36C29B' : '#FFFFFF';
      return (
        <div className={base} style={{ backgroundColor: bg, color: '#F3FAF8' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              <span className={`opacity-80 font-semibold truncate ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
              <span className={`px-1.5 py-[1px] rounded-full font-bold shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: mint }}>
                {pickLabel(ctx, 'FREE WIFI')}
              </span>
            </div>
            <div className="flex flex-col items-center max-w-full">
              <WifiArcIcon size={compact ? 14 : 22} color="#FFFFFF" />
              <span className="w-1.5 h-1.5 rounded-full -mt-1" style={{ backgroundColor: mint }} />
              <div className={`font-extrabold uppercase tracking-wide mt-1 break-words ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
                {pickHeadline(ctx, 'CONNECT TO WIFI')}
              </div>
            </div>
            {blocks.showShortLink && (
              <div className={`grid grid-cols-2 gap-1 w-full text-left ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                <div className="rounded bg-white/10 px-1.5 py-0.5">
                  <div className="opacity-55">NETWORK</div>
                  <div className="font-mono font-bold truncate">{wifiSsid}</div>
                </div>
                <div className="rounded bg-white/10 px-1.5 py-0.5">
                  <div className="opacity-55">PASSWORD</div>
                  <div className="font-mono font-bold truncate">{wifiPass}</div>
                </div>
              </div>
            )}
            <div className="bg-white rounded-xl p-1.5 w-[56%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={bg} />
            </div>
            <div className={`uppercase tracking-widest opacity-65 font-semibold break-words ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
              {pickFooter(ctx, 'SCAN TO CONNECT')}
            </div>
            {ctx.hasCustomSubtext && (
              <div className={`opacity-70 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
            )}
          </div>
        </div>
      );
    }

    case 'wifi-bistro-table-card': {
      const bg = tBg(ctx, '#FBF5F1');
      const band = tSurface(ctx, '#F4DDD3');
      const accent = tAccent(ctx, '#B8502C');
      const ink = tInk(ctx, '#3E2218');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div
            className="absolute bottom-0 left-0 right-0 h-[40%] opacity-70 pointer-events-none"
            style={{ backgroundColor: band, clipPath: 'polygon(0 35%, 100% 0, 100% 100%, 0 100%)' }}
          />
          <div className={`m-1.5 flex-1 border flex flex-col items-center justify-between text-center relative z-10 ${compact ? 'p-1.5' : 'p-3'}`} style={{ borderColor: `${accent}88` }}>
            {blocks.showBrand && (
              <div className={`uppercase tracking-[0.14em] opacity-60 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                {ctx.businessName} · GUEST WIFI
              </div>
            )}
            <div className={`font-serif leading-tight break-words max-w-full ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              {pickHeadline(ctx, (<>Join our <span className="italic" style={{ color: accent }}>network</span></>))}
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#E5C9BC] w-[58%] aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#7C2D12' : theme.qrInk} />
            </div>
            {blocks.showShortLink && (
              <div className={`grid grid-cols-2 gap-1 w-full border-t pt-1 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`} style={{ borderColor: `${accent}55` }}>
                <div><div className="opacity-55">NETWORK</div><div className="font-mono font-bold truncate">{wifiSsid}</div></div>
                <div><div className="opacity-55">PASSWORD</div><div className="font-mono font-bold truncate">{wifiPass}</div></div>
              </div>
            )}
            {ctx.hasCustomSubtext && (
              <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
            )}
            {ctx.hasCustomFooter && (
              <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[2.6px]' : 'text-[4.8px]'}`}>{ctx.footer}</div>
            )}
          </div>
        </div>
      );
    }

    // ── WEBSITE OR ANY LINK (8) ─────────────────────────────────────
    case 'web-menu-card': {
      const bg = tBg(ctx, '#FAF6EE');
      const accent = tAccent(ctx, '#8C6A3D');
      const ink = tInk(ctx, '#3A2B1D');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="m-1.5 flex-1 p-[3px] flex flex-col" style={{ border: `1px solid ${accent}99` }}>
            <div className={`flex-1 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`} style={{ border: `1px solid ${accent}55` }}>
              <div className="flex flex-col items-center max-w-full">
                <Utensils size={compact ? 11 : 17} strokeWidth={1.6} style={{ color: accent }} />
                {blocks.showBrand && (
                  <div className={`uppercase tracking-[0.18em] opacity-65 mt-0.5 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                    {ctx.businessName}
                  </div>
                )}
                <div className={`font-serif font-bold tracking-[0.12em] mt-0.5 break-words ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {pickHeadline(ctx, 'MENU')}
                </div>
                <div className="flex items-center gap-1 my-0.5">
                  <span className="w-4 h-px" style={{ backgroundColor: `${accent}AA` }} />
                  <span className="w-1 h-1 rotate-45" style={{ backgroundColor: accent }} />
                  <span className="w-4 h-px" style={{ backgroundColor: `${accent}AA` }} />
                </div>
                <div className={`italic opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                  {pickSubtext(ctx, 'Scan to see today’s menu')}
                </div>
              </div>
              <div className="bg-white p-1.5 border border-[#D6C3A5] w-[56%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#5A4024' : theme.qrInk} />
              </div>
              <div className="max-w-full">
                <div className={`font-bold ${compact ? 'text-[6.5px]' : 'text-[11px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
                  {pickFooter(ctx, 'Bon appétit')}
                </div>
                {blocks.showShortLink && ctx.destDetails.websiteUrl && (
                  <div className={`font-mono opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{websiteText}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'web-browser-window': {
      const outer = tSurface(ctx, '#F1F5F9');
      const accent = tAccent(ctx, '#0F172A');
      return (
        <div className={base} style={{ backgroundColor: outer, color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-xl border-[1.5px] border-[#0F172A] overflow-hidden shadow-xs flex-1 flex flex-col">
              <div className="bg-[#E2E8F0] px-2 py-1 flex items-center gap-1 border-b border-[#CBD5E1]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                {blocks.showShortLink && (
                  <div className="ml-1 flex-1 bg-white rounded px-1.5 py-[1px] flex items-center gap-0.5 truncate" style={{ fontSize: compact ? '3.1px' : '5.4px' }}>
                    <Lock size={compact ? 3.8 : 5.5} className="text-[#16A34A] shrink-0" />
                    <span className="truncate font-mono">{websiteText}</span>
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col items-center justify-between p-2 text-center">
                <div className="w-[58%] aspect-square flex items-center justify-center my-auto">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
                </div>
                <div className="max-w-full">
                  <div className={`font-extrabold break-words ${compact ? 'text-[6.2px]' : 'text-[10.5px]'}`}>
                    {pickHeadline(ctx, 'Visit our website')}
                  </div>
                  <div className={`opacity-60 break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                    {pickSubtext(ctx, 'Shop, book or browse online')}
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full font-bold truncate max-w-[90%] ${compact ? 'text-[3.4px]' : 'text-[6px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                  {pickLabel(ctx, 'Scan to open')}
                </span>
                <div className={`opacity-60 flex items-center gap-0.5 ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                  <Globe size={compact ? 4.5 : 7} />
                  <span>{pickFooter(ctx, 'Open on your phone. No app needed.')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'web-polish-studio': {
      const bg = ctx.isDefaultTheme
        ? 'linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 60%, #DDD6FE 100%)'
        : `linear-gradient(180deg, ${theme.bg} 0%, ${theme.surface} 100%)`;
      const accent = tAccent(ctx, '#7C3AED');
      const ink = tInk(ctx, '#3B0764');
      return (
        <div className={base} style={{ background: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <div className="flex items-center gap-1">
                <Sparkles size={compact ? 8 : 13} style={{ color: accent }} />
                <svg viewBox="0 0 32 42" className={compact ? 'w-5 h-6.5' : 'w-8 h-10'}>
                  <rect x="11" y="2" width="10" height="14" rx="2" fill={ink} />
                  <rect x="5" y="16" width="22" height="23" rx="6" fill={accent} />
                  <rect x="8.5" y="20" width="3.5" height="13" rx="1.7" fill="#FFFFFF" fillOpacity="0.45" />
                </svg>
                <Sparkles size={compact ? 8 : 13} style={{ color: accent }} />
              </div>
              <div className={`font-extrabold mt-0.5 leading-tight break-words ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
                {pickHeadline(ctx, (<>Book your nail<br />appointment</>))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 border-[1.5px] w-[58%] aspect-square flex items-center justify-center shadow-xs" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#5B21B6' : theme.qrInk} />
            </div>
            <div className="max-w-full">
              <div className={`opacity-70 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, 'Pick a time that suits you')}
              </div>
              {blocks.showBrand && (
                <div className={`font-bold mt-0.5 truncate ${compact ? 'text-[7px]' : 'text-[13px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
                  {ctx.businessName}
                </div>
              )}
              {blocks.showShortLink && ctx.destDetails.websiteUrl && (
                <div className={`font-mono opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{websiteText}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'web-bistro-digital-menu': {
      const bg = tBg(ctx, '#FBF5F1');
      const circle = tSurface(ctx, '#F3DFD2');
      const accent = tAccent(ctx, '#B8502C');
      const ink = tInk(ctx, '#3E2218');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none" style={{ backgroundColor: circle }} />
          <div className="absolute -bottom-8 -right-4 w-20 h-20 rounded-full bg-[#DCE6D0]/80 pointer-events-none" />
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between uppercase opacity-60 gap-1" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{blocks.showBrand ? ctx.businessName : ''}</span>
              <span className="shrink-0">{pickLabel(ctx, 'TABLE SERVICE')}</span>
            </div>
            <div className="flex items-stretch gap-1.5">
              <span className="w-[2px] rounded-full shrink-0" style={{ backgroundColor: accent }} />
              <div className="min-w-0">
                <div className={`font-serif font-bold leading-none break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {pickHeadline(ctx, (<>Digital<br /><span className="italic" style={{ color: accent }}>menu</span></>))}
                </div>
                <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  {pickSubtext(ctx, 'Seasonal dishes, specials & drinks')}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5C9BC] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#933B1D' : theme.qrInk} />
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className={`px-2 py-0.5 rounded-full font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: ctx.isDefaultTheme ? '#3E2218' : accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'SCAN TO ORDER')}
              </span>
              {blocks.showShortLink && (
                <span className={`font-mono opacity-65 truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  {websiteText}
                </span>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'web-blush-service-menu': {
      const bg = tBg(ctx, '#FFF5F8');
      const circle = tSurface(ctx, '#FBCFE8');
      const accent = tAccent(ctx, '#BE3D5E');
      const ink = tInk(ctx, '#4A1D2C');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-60 pointer-events-none" style={{ backgroundColor: circle }} />
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#FED7AA]/45 pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-55 truncate ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif leading-tight mt-0.5 break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Service <span className="italic" style={{ color: accent }}>menu</span></>))}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Scan for prices, designs & booking')}
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent={accent} ink={ctx.isDefaultTheme ? '#9E2A4D' : theme.qrInk} />
            <div className="max-w-full">
              <div className={`uppercase tracking-wider font-bold truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`} style={{ color: accent }}>
                {pickFooter(ctx, 'SCAN TO VIEW MENU')}
              </div>
              {blocks.showShortLink && (
                <div className={`font-mono opacity-60 truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{websiteText}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'web-sage-arch': {
      const bg = tBg(ctx, '#F5F7F0');
      const arch = tAccent(ctx, '#556B2F');
      const ink = tInk(ctx, '#28331B');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1 max-w-full">
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-55 truncate ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif leading-tight mt-0.5 break-words ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Studio <span className="italic">lookbook</span></>))}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                {pickSubtext(ctx, 'Scan for designs, prices & swatches')}
              </div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full flex flex-col items-center justify-center p-2.5 gap-1" style={{ backgroundColor: arch }}>
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#405222' : theme.qrInk} />
              </div>
              <div className={`uppercase tracking-widest font-bold truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`} style={{ color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'SCAN TO EXPLORE')}
              </div>
              {blocks.showShortLink && (
                <div className={`font-mono opacity-80 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`} style={{ color: tBandText(ctx, '#FFFFFF') }}>
                  {websiteText}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'web-catalogue-index': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#101B3B');
      const accent = tAccent(ctx, '#1E40AF');
      const barBg = tSoft(ctx, '#DBEAFE');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="flex items-center justify-between uppercase opacity-60 gap-1" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span>{pickLabel(ctx, '01 / DIGITAL INDEX')}</span>
              <span className="truncate ml-1">{blocks.showBrand ? ctx.businessName : ''}</span>
            </div>
            <div>
              <div className={`font-extrabold uppercase leading-[0.95] break-words ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                {pickHeadline(ctx, (<>VIEW<br /><span style={{ color: accent }}>CATALOGUE</span></>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, ctx.subtext)}
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent={ink} ink={accent} />
          </div>
          <div className="px-2 py-1.5 flex items-center justify-between gap-1 shrink-0" style={{ backgroundColor: barBg, fontSize: compact ? '3.1px' : '5.6px' }}>
            <span className="font-mono font-bold truncate" style={{ color: accent }}>
              {blocks.showShortLink ? websiteText : ''}
            </span>
            <span className="uppercase font-bold opacity-75 shrink-0" style={{ color: accent }}>
              {pickFooter(ctx, 'CATALOGUES & PRICES')}
            </span>
          </div>
        </div>
      );
    }

    case 'web-spa-rituals': {
      const bg = tBg(ctx, '#F2F7F6');
      const halo = tSurface(ctx, '#DCE8E6');
      const accent = tAccent(ctx, '#2C6963');
      const ink = tInk(ctx, '#132624');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`m-1.5 flex-1 border border-[#9BB5B1]/55 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`}>
            <div className="flex flex-col items-center max-w-full">
              <span className={`rounded-full inline-flex items-center justify-center mb-0.5 ${compact ? 'w-4 h-4' : 'w-6.5 h-6.5'}`} style={{ backgroundColor: halo, color: accent }}>
                <Leaf size={compact ? 8 : 13} strokeWidth={1.8} />
              </span>
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-55 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif leading-tight mt-0.5 break-words ${compact ? 'text-[10px]' : 'text-[18.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Treatments<br /><span className="italic" style={{ color: accent }}>&amp; rituals</span></>))}
              </div>
            </div>
            <div className="w-[62%] aspect-square rounded-full p-[12%] flex items-center justify-center" style={{ backgroundColor: halo }}>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#20514C' : theme.qrInk} />
              </div>
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <span className={`px-2 py-[2px] rounded-full bg-white border border-[#CBDAD6] font-mono opacity-80 text-[#132624] inline-block truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                  {websiteText}
                </span>
              )}
              <div className={`uppercase tracking-wider opacity-55 mt-1 break-words ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                {pickFooter(ctx, 'BOOK ONLINE · VIEW PRICES')}
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 truncate ${compact ? 'text-[2.6px]' : 'text-[4.8px]'}`}>{ctx.subtext}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
