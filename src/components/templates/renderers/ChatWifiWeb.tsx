import React from 'react';
import { Utensils, Sparkles, Lock, MessageCircle, Globe, Heart, Send, Leaf } from 'lucide-react';
import { MicroFooter, QrBox, RendererCtx, WhatsAppLogo, WifiArcIcon } from '../shared';

export function renderChatWifiWeb(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, subtext, footer, wifiSsid, wifiPass, waPhone, websiteText } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── WHATSAPP CHAT (8) ───────────────────────────────────────────
    case 'wa-chat-screen':
      return (
        <div className={base} style={{ backgroundColor: '#ECE5DD', color: '#111B21' }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2.5'} bg-[#075E54] text-white flex items-center gap-1.5 shrink-0`}>
            <span className={`rounded-full bg-white text-[#075E54] font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-4.5 h-4.5 text-[3.5px]' : 'w-6.5 h-6.5 text-[6px]'}`}>
              {ctx.brand.logoDataUrl ? (
                <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain p-0.5" />
              ) : (
                'Logo'
              )}
            </span>
            <div className="min-w-0">
              <div className={`font-bold leading-none truncate ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`opacity-80 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>online</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between relative">
            {/* Faint chat doodles */}
            <Send size={compact ? 8 : 13} className="absolute top-3 left-2 text-[#075E54]/10 pointer-events-none" />
            <Heart size={compact ? 8 : 13} className="absolute top-12 right-2 text-[#075E54]/10 pointer-events-none" />
            <div className="p-2 space-y-1">
              <div className="ml-auto bg-[#DCF8C6] rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.5px' : '6.4px' }}>
                Hi! Can I order on WhatsApp? <span className="text-[#34B7F1]">✓✓</span>
              </div>
              <div className="mr-auto bg-white rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.5px' : '6.4px' }}>
                Yes! Scan the QR and message us anytime.
              </div>
            </div>
            {/* White bottom section */}
            <div className="bg-white px-2 py-2 flex flex-col items-center gap-1 text-center">
              <div className={`font-bold ${compact ? 'text-[4.6px]' : 'text-[8.2px]'}`}>Scan to chat on WhatsApp</div>
              <div className="w-[54%] aspect-square rounded-lg border-[1.5px] border-[#25D366] p-1 bg-white flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#075E54" />
              </div>
              <div className="flex items-center justify-center gap-1 font-mono text-[#075E54] font-bold" style={{ fontSize: compact ? '3.8px' : '7px' }}>
                <WhatsAppLogo size={compact ? 7 : 11} />
                <span>{waPhone}</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'wa-order-now':
      return (
        <div className={base} style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-widest opacity-85 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-extrabold uppercase leading-none mt-1 ${compact ? 'text-[14px]' : 'text-[26px]'}`}>
                ORDER NOW
              </div>
              <div className={`opacity-90 mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>
                on WhatsApp · we reply fast
              </div>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[64%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#14532D" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className={`font-mono font-bold flex items-center gap-1 ${compact ? 'text-[5.2px]' : 'text-[9.2px]'}`}>
                <WhatsAppLogo size={compact ? 8 : 13} />
                {waPhone}
              </span>
              <span className={`opacity-80 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Open your camera and scan</span>
            </div>
          </div>
        </div>
      );

    case 'wa-quiet-chat':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              {/* Thin black outline speech bubble icon */}
              <MessageCircle size={compact ? 15 : 24} strokeWidth={1.35} className="text-[#1F2937]" />
              <div className={`font-serif font-medium mt-1 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Let’s talk
              </div>
              <div className={`opacity-60 mt-0.5 max-w-[85%] leading-snug ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Questions, orders or bookings. We reply on WhatsApp.
              </div>
              <div className="w-8 h-px bg-[#D1D5DB] mx-auto mt-1" />
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#1F2937" ink="#1F2937" />
            <div>
              <div className={`font-mono font-bold ${compact ? 'text-[4.6px]' : 'text-[8.2px]'}`}>{waPhone}</div>
              <div className={`uppercase tracking-widest opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {ctx.businessName}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'wa-chat-window':
      return (
        <div className={base} style={{ backgroundColor: '#F3FBF6', color: '#0E2418' }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} bg-[#128C4A] text-white flex items-center justify-between gap-1 shrink-0`}>
            <div className="flex items-center gap-1 min-w-0">
              <span className={`rounded-full bg-white text-[#128C4A] font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-3.5 h-3.5 text-[2.8px]' : 'w-5 h-5 text-[4.5px]'}`}>
                {ctx.brand.logoDataUrl ? (
                  <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain" />
                ) : (
                  'Logo'
                )}
              </span>
              <div className="min-w-0">
                <div className={`font-bold truncate ${compact ? 'text-[4.6px]' : 'text-[8px]'}`}>{ctx.businessName}</div>
                <div className={`opacity-80 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>Online · replies fast</div>
              </div>
            </div>
            <WhatsAppLogo size={compact ? 9.5 : 14} />
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between text-center`}>
            <div className="space-y-1 text-left">
              <div className="bg-white rounded-lg px-1.5 py-0.5 border border-[#DCF4E5]" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                Hi! I would like to place an order
              </div>
              <div className="ml-auto bg-[#D7F3E2] rounded-lg px-1.5 py-0.5 max-w-[82%]" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                Sure! Send us your order here
              </div>
            </div>
            <div className={`font-extrabold ${compact ? 'text-[7.8px]' : 'text-[13.5px]'}`}>Order on WhatsApp</div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#128C4A" ink="#0E2418" />
            <div>
              <div className={`font-mono font-bold text-[#0D6E39] ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{waPhone}</div>
              <div className={`opacity-60 ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>Order · Pickup · Support</div>
            </div>
          </div>
        </div>
      );

    case 'wa-order-now-header':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0E2418' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} bg-[#064E3B] text-white text-center shrink-0`}>
            <div className="flex items-center justify-between uppercase opacity-80" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{ctx.businessName}</span>
              <WhatsAppLogo size={compact ? 8 : 13} />
            </div>
            <div className={`font-extrabold uppercase leading-none mt-1 ${compact ? 'text-[12px]' : 'text-[23px]'}`}>
              ORDER NOW
            </div>
            <div className={`opacity-80 mt-0.5 tracking-wider ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
              CHAT WITH US DIRECTLY ON WHATSAPP
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={58} frame="border" accent="#064E3B" ink="#0E2418" />
            <div className="w-full">
              <div className={`font-mono font-extrabold text-[#064E3B] flex items-center justify-center gap-1 ${compact ? 'text-[6.8px]' : 'text-[12px]'}`}>
                <WhatsAppLogo size={compact ? 8 : 13} />
                <span>{waPhone}</span>
              </div>
              <div className={`border-t border-[#E5E7EB] pt-1 mt-1 flex items-center justify-around opacity-65 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                <span>Quick replies</span>
                <span>Easy orders</span>
                <span>Bookings</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'wa-clinic-desk':
      return (
        <div className={base} style={{ backgroundColor: '#F1F7F4', color: '#0A221B' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} bg-[#065F46] text-white shrink-0`}>
            <div className="flex items-center justify-between opacity-80" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{ctx.businessName}</span>
              <WhatsAppLogo size={compact ? 8 : 13} />
            </div>
            <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[9.2px]' : 'text-[16.5px]'}`}>
              Message us on <span className="text-[#6EE7B7]">WhatsApp</span>
            </div>
            <div className={`opacity-80 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
              Book appointments &amp; ask questions in seconds
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#065F46" ink="#0A221B" />
            <div className="flex items-center justify-center gap-1 flex-wrap">
              {['Book visit', 'Ask a question', 'Reschedule'].map((c) => (
                <span
                  key={c}
                  className="px-1.5 py-0.5 rounded-full bg-white border border-[#B7DFCC] font-semibold text-[#065F46]"
                  style={{ fontSize: compact ? '3px' : '5.5px' }}
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="w-full flex items-center justify-between opacity-75" style={{ fontSize: compact ? '3.4px' : '6px' }}>
              <span className="font-mono font-bold truncate">{waPhone}</span>
              <span className="uppercase font-bold shrink-0">SCAN TO CHAT</span>
            </div>
          </div>
        </div>
      );

    case 'wa-ivory-concierge':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#2D2218' }}>
          <div className="m-1.5 flex-1 border border-[#DFD2BE] flex flex-col items-center justify-between text-center p-2">
            <WhatsAppLogo size={compact ? 14 : 22} />
            <div>
              <div className={`font-serif font-semibold leading-tight ${compact ? 'text-[9.8px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Personal styling
                <br />
                <span className="italic text-[#B0832A]">&amp; inquiries</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Scan to chat with our team on WhatsApp
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#4B3420" />
            </div>
            <div>
              <span className={`px-2 py-0.5 rounded-full bg-[#EFE5D4] font-mono font-bold ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {waPhone}
              </span>
              <div className={`uppercase tracking-widest opacity-55 mt-1 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                WHATSAPP CONCIERGE
              </div>
            </div>
          </div>
        </div>
      );

    case 'wa-green-squircle':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#14532D' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              <span className={`px-1.5 py-[1px] rounded-full bg-[#14532D] text-white font-bold shrink-0 ${compact ? 'text-[2.8px]' : 'text-[4.8px]'}`}>
                Logo
              </span>
              <span className={`uppercase font-bold opacity-65 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {ctx.businessName}
              </span>
            </div>
            <div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                APPOINTMENTS &amp; INQUIRIES
              </div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Chat with us
              </div>
            </div>
            <div className="relative w-[68%] aspect-square rounded-[26%] bg-[#14532D] p-[11%] flex items-center justify-center shadow-sm">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs">
                <WhatsAppLogo size={compact ? 11 : 17} />
              </span>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#14532D" />
              </div>
            </div>
            <div>
              <div className={`font-mono font-bold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{waPhone}</div>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#14532D] text-white font-bold uppercase ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                MESSAGE ON WHATSAPP
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // ── GUEST WIFI (8) ──────────────────────────────────────────────
    case 'wifi-waves':
      return (
        <div className={base} style={{ backgroundColor: '#F5F8FF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <div className={`rounded-full bg-[#DBEAFE] flex items-center justify-center ${compact ? 'w-9 h-9' : 'w-14 h-14'}`}>
                <WifiArcIcon size={compact ? 22 : 34} color="#1D4ED8" />
              </div>
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`}>
                Free WiFi
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                Scan to connect. No password typing.
              </div>
            </div>
            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square rounded-xl border-[1.5px] border-[#1D4ED8] p-1 bg-white flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full bg-[#1D4ED8] text-white font-extrabold uppercase tracking-wider z-10 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                CONNECT
              </span>
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <span className={`px-2 py-[2px] rounded-full bg-[#DBEAFE] text-[#1E3A8A] font-mono font-bold truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                Network: {wifiSsid}
              </span>
              <div className={`uppercase opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{ctx.businessName}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'wifi-cafe-cup':
      return (
        <div className={base} style={{ backgroundColor: '#F3E7D7', color: '#3E2716' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <WifiArcIcon size={compact ? 13 : 20} color="#92400E" />
              {/* Wide flat cafe mug with handle on right */}
              <svg viewBox="0 0 40 24" className={`${compact ? 'w-7 h-4' : 'w-11 h-6.5'} -mt-0.5`}>
                <path d="M5 4 H30 V14 C30 20 25 22 17.5 22 C10 22 5 20 5 14 Z" fill="#92400E" />
                <path d="M30 7 H33.5 C36 7 36 14 33.5 14 H30" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Free WiFi
              </div>
              <div className={`opacity-70 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {subtext || 'Grab a coffee & connect'}
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border-[1.5px] border-[#92400E]/60 w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5C3A21" />
            </div>
            <div>
              <div className={`font-mono font-semibold ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>Network: {wifiSsid}</div>
              <div className={`font-bold mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>{ctx.businessName}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'wifi-plain':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`uppercase tracking-[0.2em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                GUEST NETWORK
              </div>
              <div className={`font-extrabold tracking-tight leading-none mt-0.5 ${compact ? 'text-[20px]' : 'text-[38px]'}`}>
                WIFI
              </div>
              <div className="w-full h-px bg-[#111816]/40 my-1.5" />
              <div className={`font-mono font-semibold ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>Network: {wifiSsid}</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#111816" ink="#111816" />
            <div className="w-full">
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                Point your camera at the code
              </div>
              <div className={`uppercase tracking-[0.14em] font-bold mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>
                {ctx.businessName}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'wifi-guest-access-pass':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full relative`}>
            {/* Faint concentric signal rings behind QR */}
            <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full border border-[#DBEAFE] pointer-events-none" />
            <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] aspect-square rounded-full border border-[#EFF6FF] pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className={`uppercase font-bold opacity-60 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </span>
                <span className={`px-1.5 py-[1px] rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-bold shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  FREE
                </span>
              </div>
              <div className={`font-extrabold leading-[0.95] mt-1 ${compact ? 'text-[12px]' : 'text-[22px]'}`}>
                GUEST
                <br />
                <span className="text-[#1D4ED8]">WIFI</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>{subtext}</div>
            </div>
            <div className="relative z-10 w-[60%] mx-auto aspect-square rounded-xl border-[1.5px] border-[#1D4ED8] p-1 bg-white flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
            </div>
            <div className={`relative z-10 grid grid-cols-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] divide-x divide-[#CBD5E1] px-1.5 py-1 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
              <div className="pr-1">
                <div className="uppercase opacity-50">Network</div>
                <div className="font-mono font-bold truncate">{wifiSsid}</div>
              </div>
              <div className="pl-1.5">
                <div className="uppercase opacity-50">Password</div>
                <div className="font-mono font-bold truncate">{wifiPass}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'wifi-hotel-lobby':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#1F3A34' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`uppercase tracking-[0.18em] opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
              {ctx.businessName}
            </div>
            <div className="flex flex-col items-center">
              <div className={`rounded-full bg-[#DCECE8] flex items-center justify-center mb-1 ${compact ? 'w-7 h-7' : 'w-11 h-11'}`}>
                <WifiArcIcon size={compact ? 14 : 22} color="#1E6B60" />
              </div>
              <div className={`font-serif leading-tight ${compact ? 'text-[9.5px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Complimentary
                <br />
                <span className="italic text-[#1E6B60]">guest WiFi</span>
              </div>
              <div className={`opacity-60 mt-0.5 max-w-[90%] leading-tight ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                Point your phone camera at the code below to join automatically
              </div>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#CBDAD6] w-[54%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E6B60" />
            </div>
            <div className={`grid grid-cols-2 gap-1.5 w-full border-t border-[#D2DFDC] pt-1 font-serif ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              <div><div className="opacity-55 font-sans">NETWORK</div><div className="font-mono font-bold truncate">{wifiSsid}</div></div>
              <div><div className="opacity-55 font-sans">PASSWORD</div><div className="font-mono font-bold truncate">{wifiPass}</div></div>
            </div>
          </div>
        </div>
      );

    case 'wifi-big-type':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className="h-1.5 w-full bg-[#EA580C] shrink-0" />
          <div className={`${pad} flex-1 flex flex-col justify-between relative`}>
            {/* Subtle crosshairs */}
            <div className="absolute inset-x-4 top-[54%] h-px bg-[#E5E7EB]/80 pointer-events-none" />
            <div className="absolute inset-y-12 left-1/2 w-px bg-[#E5E7EB]/80 pointer-events-none" />
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <div className={`font-extrabold leading-none ${compact ? 'text-[15px]' : 'text-[28px]'}`}>WIFI</div>
                <div className={`font-bold uppercase tracking-wider text-[#EA580C] ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  SCAN TO JOIN
                </div>
              </div>
              <span className={`px-1.5 py-0.5 rounded bg-[#111816] text-white font-bold uppercase ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                FREE
              </span>
            </div>
            {/* Hard offset black shadow QR box */}
            <div className="relative w-[60%] mx-auto aspect-square z-10">
              <div className="absolute inset-0 translate-x-[3px] translate-y-[3px] bg-[#111816]" />
              <div className="relative w-full h-full bg-white p-1 border-[1.5px] border-[#111816] flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
              </div>
            </div>
            <div className="relative z-10 border-t border-dashed border-[#CBD5E1] pt-1 flex items-center justify-between gap-1">
              <div className="min-w-0 leading-tight font-mono" style={{ fontSize: compact ? '3.2px' : '5.8px' }}>
                <div className="font-bold truncate">NET: {wifiSsid}</div>
                <div className="opacity-65 truncate">PASS: {wifiPass}</div>
              </div>
              <span className={`px-1.5 py-0.5 rounded-full bg-[#EA580C] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                JOIN NOW
              </span>
            </div>
          </div>
        </div>
      );

    case 'wifi-matte-charcoal':
      return (
        <div className={base} style={{ backgroundColor: '#1E2423', color: '#F3FAF8' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              <span className={`opacity-80 font-semibold truncate ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                {ctx.businessName}
              </span>
              <span className={`px-1.5 py-[1px] rounded-full bg-[#36C29B]/20 text-[#5CE1BA] font-bold shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                FREE WIFI
              </span>
            </div>
            <div className="flex flex-col items-center">
              <WifiArcIcon size={compact ? 14 : 22} color="#FFFFFF" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#36C29B] -mt-1" />
              <div className={`font-extrabold uppercase tracking-wide mt-1 ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
                CONNECT TO WIFI
              </div>
            </div>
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
            <div className="bg-white rounded-xl p-1.5 w-[56%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E2423" />
            </div>
            <div className={`uppercase tracking-widest opacity-65 font-semibold ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
              SCAN TO CONNECT
            </div>
          </div>
        </div>
      );

    case 'wifi-bistro-table-card':
      return (
        <div className={base} style={{ backgroundColor: '#FBF5F1', color: '#3E2218' }}>
          {/* Diagonal soft blush bottom band */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[40%] bg-[#F4DDD3]/70 pointer-events-none"
            style={{ clipPath: 'polygon(0 35%, 100% 0, 100% 100%, 0 100%)' }}
          />
          <div className={`m-1.5 flex-1 border border-[#C67A5B]/55 flex flex-col items-center justify-between text-center relative z-10 ${compact ? 'p-1.5' : 'p-3'}`}>
            <div className={`uppercase tracking-[0.14em] opacity-60 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
              {ctx.businessName} · GUEST WIFI
            </div>
            <div className={`font-serif leading-tight ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              Join our <span className="italic text-[#B8502C]">network</span>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#E5C9BC] w-[58%] aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#7C2D12" />
            </div>
            <div className={`grid grid-cols-2 gap-1 w-full border-t border-[#C67A5B]/35 pt-1 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
              <div><div className="opacity-55">NETWORK</div><div className="font-mono font-bold truncate">{wifiSsid}</div></div>
              <div><div className="opacity-55">PASSWORD</div><div className="font-mono font-bold truncate">{wifiPass}</div></div>
            </div>
          </div>
        </div>
      );

    // ── WEBSITE OR ANY LINK (8) ─────────────────────────────────────
    case 'web-menu-card':
      return (
        <div className={base} style={{ backgroundColor: '#FAF6EE', color: '#3A2B1D' }}>
          <div className="m-1.5 flex-1 border border-[#B89768]/65 p-[3px] flex flex-col">
            <div className={`flex-1 border border-[#B89768]/35 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`}>
              <div className="flex flex-col items-center">
                <Utensils size={compact ? 11 : 17} strokeWidth={1.6} className="text-[#8C6A3D]" />
                <div className={`uppercase tracking-[0.18em] opacity-65 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  {ctx.businessName}
                </div>
                <div className={`font-serif font-bold tracking-[0.12em] mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  MENU
                </div>
                <div className="flex items-center gap-1 my-0.5">
                  <span className="w-4 h-px bg-[#B89768]/70" />
                  <span className="w-1 h-1 rotate-45 bg-[#8C6A3D]" />
                  <span className="w-4 h-px bg-[#B89768]/70" />
                </div>
                <div className={`italic opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                  Scan to see today’s menu
                </div>
              </div>
              <div className="bg-white p-1.5 border border-[#D6C3A5] w-[56%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5A4024" />
              </div>
              <div className={`font-bold text-[#8C6A3D] ${compact ? 'text-[6.5px]' : 'text-[11px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Bon appétit
              </div>
            </div>
          </div>
        </div>
      );

    case 'web-browser-window':
      return (
        <div className={base} style={{ backgroundColor: '#F1F5F9', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-xl border-[1.5px] border-[#0F172A] overflow-hidden shadow-xs flex-1 flex flex-col">
              {/* Browser top bar with traffic light dots */}
              <div className="bg-[#E2E8F0] px-2 py-1 flex items-center gap-1 border-b border-[#CBD5E1]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                <div className="ml-1 flex-1 bg-white rounded px-1.5 py-[1px] flex items-center gap-0.5 truncate" style={{ fontSize: compact ? '3.1px' : '5.4px' }}>
                  <Lock size={compact ? 3.8 : 5.5} className="text-[#16A34A] shrink-0" />
                  <span className="truncate font-mono">{websiteText}</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-between p-2 text-center">
                <div className="w-[58%] aspect-square flex items-center justify-center my-auto">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
                </div>
                <div>
                  <div className={`font-extrabold ${compact ? 'text-[6.2px]' : 'text-[10.5px]'}`}>Visit our website</div>
                  <div className={`opacity-60 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>Shop, book or browse online</div>
                </div>
                <span className={`px-2 py-0.5 rounded-full bg-[#0F172A] text-white font-bold ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  Scan to open
                </span>
                <div className={`opacity-60 flex items-center gap-0.5 ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                  <Globe size={compact ? 4.5 : 7} />
                  <span>Open on your phone. No app needed.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'web-polish-studio':
      return (
        <div
          className={base}
          style={{
            background: 'linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 60%, #DDD6FE 100%)',
            color: '#3B0764',
          }}
        >
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Sparkles size={compact ? 8 : 13} className="text-[#7C3AED]" />
                {/* Glossy purple nail polish bottle SVG */}
                <svg viewBox="0 0 32 42" className={compact ? 'w-5 h-6.5' : 'w-8 h-10'}>
                  <rect x="11" y="2" width="10" height="14" rx="2" fill="#2E1065" />
                  <rect x="5" y="16" width="22" height="23" rx="6" fill="#7C3AED" />
                  <rect x="8.5" y="20" width="3.5" height="13" rx="1.7" fill="#FFFFFF" fillOpacity="0.45" />
                </svg>
                <Sparkles size={compact ? 8 : 13} className="text-[#7C3AED]" />
              </div>
              <div className={`font-extrabold mt-0.5 leading-tight ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
                Book your nail
                <br />
                appointment
              </div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 border-[1.5px] border-[#8B5CF6] w-[58%] aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5B21B6" />
            </div>
            <div>
              <div className={`opacity-70 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                Pick a time that suits you
              </div>
              <div className={`font-bold text-[#6D28D9] mt-0.5 ${compact ? 'text-[7px]' : 'text-[13px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {ctx.businessName}
              </div>
            </div>
          </div>
        </div>
      );

    case 'web-bistro-digital-menu':
      return (
        <div className={base} style={{ backgroundColor: '#FBF5F1', color: '#3E2218' }}>
          <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#F3DFD2] pointer-events-none" />
          <div className="absolute -bottom-8 -right-4 w-20 h-20 rounded-full bg-[#DCE6D0]/80 pointer-events-none" />
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between uppercase opacity-60" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{ctx.businessName}</span>
              <span className="shrink-0">TABLE SERVICE</span>
            </div>
            <div className="flex items-stretch gap-1.5">
              <span className="w-[2px] bg-[#B8502C] rounded-full shrink-0" />
              <div>
                <div className={`font-serif font-bold leading-none ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  Digital
                  <br />
                  <span className="italic text-[#B8502C]">menu</span>
                </div>
                <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  Seasonal dishes, specials &amp; drinks
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5C9BC] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#933B1D" />
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className={`px-2 py-0.5 rounded-full bg-[#3E2218] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                SCAN TO ORDER
              </span>
              <span className={`font-mono opacity-65 truncate ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {websiteText}
              </span>
            </div>
          </div>
        </div>
      );

    case 'web-blush-service-menu':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F8', color: '#4A1D2C' }}>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#FBCFE8]/60 pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#FED7AA]/45 pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Service <span className="italic text-[#BE3D5E]">menu</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Scan for prices, designs &amp; booking
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#BE3D5E" ink="#9E2A4D" />
            <div>
              <div className={`uppercase tracking-wider font-bold text-[#BE3D5E] ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                SCAN TO VIEW MENU
              </div>
              <div className={`font-mono opacity-60 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{websiteText}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'web-sage-arch':
      return (
        <div className={base} style={{ backgroundColor: '#F5F7F0', color: '#28331B' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1">
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Studio <span className="italic">lookbook</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                Scan for designs, prices &amp; swatches
              </div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full bg-[#556B2F] flex flex-col items-center justify-center p-2.5 gap-1">
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#405222" />
              </div>
              <div className={`uppercase tracking-widest font-bold text-white ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                SCAN TO EXPLORE
              </div>
              <div className={`font-mono text-white/80 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {websiteText}
              </div>
            </div>
          </div>
        </div>
      );

    case 'web-catalogue-index':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#101B3B' }}>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="flex items-center justify-between uppercase opacity-60" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span>01 / DIGITAL INDEX</span>
              <span className="truncate ml-1">{ctx.businessName}</span>
            </div>
            <div>
              <div className={`font-extrabold uppercase leading-[0.95] ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                VIEW
                <br />
                <span className="text-[#1E40AF]">CATALOGUE</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{subtext}</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#101B3B" ink="#1E3A8A" />
          </div>
          <div
            className="px-2 py-1.5 bg-[#DBEAFE] flex items-center justify-between gap-1 shrink-0"
            style={{ fontSize: compact ? '3.1px' : '5.6px' }}
          >
            <span className="font-mono font-bold text-[#1E3A8A] truncate">{websiteText}</span>
            <span className="uppercase font-bold text-[#1E3A8A]/75 shrink-0">CATALOGUES &amp; PRICES</span>
          </div>
        </div>
      );

    case 'web-spa-rituals':
      return (
        <div className={base} style={{ backgroundColor: '#F2F7F6', color: '#132624' }}>
          <div className={`m-1.5 flex-1 border border-[#9BB5B1]/55 flex flex-col items-center justify-between text-center ${compact ? 'p-1.5' : 'p-3'}`}>
            <div className="flex flex-col items-center">
              <span className={`rounded-full bg-[#DCE8E6] text-[#2C6963] inline-flex items-center justify-center mb-0.5 ${compact ? 'w-4 h-4' : 'w-6.5 h-6.5'}`}>
                <Leaf size={compact ? 8 : 13} strokeWidth={1.8} />
              </span>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[10px]' : 'text-[18.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Treatments
                <br />
                <span className="italic text-[#2C6963]">&amp; rituals</span>
              </div>
            </div>
            <div className="w-[62%] aspect-square rounded-full bg-[#DCE8E6] p-[12%] flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#20514C" />
              </div>
            </div>
            <div>
              <span className={`px-2 py-[2px] rounded-full bg-white border border-[#CBDAD6] font-mono opacity-80 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                {websiteText}
              </span>
              <div className={`uppercase tracking-wider opacity-55 mt-1 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                {footer || 'BOOK ONLINE · VIEW PRICES'}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
