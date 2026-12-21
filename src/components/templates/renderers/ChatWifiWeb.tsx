import React from 'react';
import { MessageCircle, Coffee, Utensils, Sparkles, Lock } from 'lucide-react';
import { MicroFooter, QrBox, RendererCtx, WifiArcIcon } from '../shared';

export function renderChatWifiWeb(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, headline, subtext, footer, wifiSsid, wifiPass, waPhone, websiteText } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── WHATSAPP CHAT (8) ───────────────────────────────────────────
    case 'wa-chat-screen':
      return (
        <div className={base} style={{ backgroundColor: '#ECE5DD', color: '#111B21' }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2.5'} bg-[#075E54] text-white flex items-center gap-1.5`}>
            <span className={`rounded-full bg-white text-[#075E54] font-bold flex items-center justify-center shrink-0 ${compact ? 'w-4 h-4 text-[4px]' : 'w-6 h-6 text-[6.5px]'}`}>
              Logo
            </span>
            <div className="min-w-0">
              <div className={`font-bold leading-none truncate ${compact ? 'text-[5.5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-80 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>online</div>
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="space-y-1">
              <div className="ml-auto bg-[#DCF8C6] rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.8px' : '6.8px' }}>
                Hi! Can I order on WhatsApp? <span className="text-[#34B7F1]">✓✓</span>
              </div>
              <div className="mr-auto bg-white rounded-lg px-1.5 py-1 max-w-[82%] shadow-2xs" style={{ fontSize: compact ? '3.8px' : '6.8px' }}>
                Yes! Scan the QR and message us anytime.
              </div>
            </div>
            <div className="bg-white rounded-xl p-1.5 w-[56%] mx-auto aspect-square flex flex-col items-center justify-center shadow-xs my-1">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#075E54" />
            </div>
            <div className="text-center">
              <div className={`font-bold ${compact ? 'text-[5px]' : 'text-[8.5px]'}`}>Scan to chat on WhatsApp</div>
              <div className={`font-mono text-[#075E54] font-semibold ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{waPhone}</div>
            </div>
          </div>
        </div>
      );

    case 'wa-order-now':
      return (
        <div className={base} style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-widest opacity-85 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold uppercase leading-none mt-1 ${compact ? 'text-[14px]' : 'text-[26px]'}`}>ORDER NOW</div>
              <div className={`opacity-90 mt-0.5 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>on WhatsApp · we reply fast</div>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[64%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#14532D" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className={`font-mono font-bold ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>{waPhone}</span>
              <span className={`opacity-80 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>Open your camera and scan</span>
            </div>
          </div>
        </div>
      );

    case 'wa-quiet-chat':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <MessageCircle size={compact ? 11 : 18} className="mx-auto text-[#15803D]" />
              <div className={`font-serif font-medium mt-1 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Let’s talk
              </div>
              <div className="w-8 h-px bg-[#D1D5DB] mx-auto mt-1" />
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#15803D" ink="#1F2937" />
            <div>
              <div className={`font-mono font-bold ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>{waPhone}</div>
              <div className={`uppercase tracking-widest opacity-55 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'wa-chat-window':
      return (
        <div className={base} style={{ backgroundColor: '#F3FBF6', color: '#0E2418' }}>
          <div className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} bg-[#128C4A] text-white flex items-center justify-between`}>
            <div className="min-w-0">
              <div className={`font-bold truncate ${compact ? 'text-[5px]' : 'text-[8.5px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-80 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>Online · replies fast</div>
            </div>
            <MessageCircle size={compact ? 9 : 14} className="shrink-0" />
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between text-center`}>
            <div className="space-y-1 text-left">
              <div className="bg-white rounded-lg px-1.5 py-0.5 border border-[#DCF4E5]" style={{ fontSize: compact ? '3.5px' : '6.2px' }}>
                Hi! I would like to place an order
              </div>
              <div className="ml-auto bg-[#D7F3E2] rounded-lg px-1.5 py-0.5 max-w-[80%]" style={{ fontSize: compact ? '3.5px' : '6.2px' }}>
                Sure! Send us your order here
              </div>
            </div>
            <div className={`font-extrabold ${compact ? 'text-[8px]' : 'text-[14px]'}`}>Order on WhatsApp</div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#128C4A" ink="#0E2418" />
            <div className={`font-mono font-bold text-[#0D6E39] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{waPhone}</div>
          </div>
        </div>
      );

    case 'wa-order-now-header':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0E2418' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} bg-[#064E3B] text-white text-center`}>
            <div className="flex items-center justify-between uppercase opacity-75" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>{ctx.businessName}</span>
              <MessageCircle size={compact ? 7 : 11} />
            </div>
            <div className={`font-extrabold uppercase leading-none mt-1 ${compact ? 'text-[12px]' : 'text-[23px]'}`}>ORDER NOW</div>
            <div className={`opacity-80 mt-0.5 tracking-wider ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>CHAT WITH US DIRECTLY ON WHATSAPP</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={58} frame="border" accent="#064E3B" ink="#0E2418" />
            <div>
              <div className={`font-mono font-extrabold text-[#064E3B] ${compact ? 'text-[7px]' : 'text-[12.5px]'}`}>{waPhone}</div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>Quick replies · Easy orders · Bookings</div>
            </div>
          </div>
        </div>
      );

    case 'wa-clinic-desk':
      return (
        <div className={base} style={{ backgroundColor: '#F1F7F4', color: '#0A221B' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-3'} bg-[#065F46] text-white`}>
            <div className="flex items-center justify-between opacity-75" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>{ctx.businessName}</span>
              <MessageCircle size={compact ? 7 : 11} />
            </div>
            <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
              Message us on <span className="text-[#6EE7B7]">WhatsApp</span>
            </div>
            <div className={`opacity-80 mt-0.5 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>Book appointments &amp; ask questions in seconds</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#065F46" ink="#0A221B" />
            <div className="flex items-center justify-center gap-1 flex-wrap">
              {['Book visit', 'Ask a question', 'Reschedule'].map((c) => (
                <span key={c} className="px-1.5 py-0.5 rounded-full bg-white border border-[#B7DFCC] font-semibold text-[#065F46]" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                  {c}
                </span>
              ))}
            </div>
            <div className={`font-mono font-semibold opacity-75 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{waPhone}</div>
          </div>
        </div>
      );

    case 'wa-ivory-concierge':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#2D2218' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`rounded-full bg-[#16A34A] text-white flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-10 h-10'}`}>
              <MessageCircle size={compact ? 12 : 18} />
            </div>
            <div>
              <div className={`font-serif font-semibold leading-tight ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Personal styling
                <br />
                <span className="italic text-[#B0832A]">&amp; inquiries</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>Scan to chat with our team on WhatsApp</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#4B3420" />
            </div>
            <div>
              <div className={`font-mono font-bold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{waPhone}</div>
              <div className={`uppercase tracking-widest opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>WHATSAPP CONCIERGE</div>
            </div>
          </div>
        </div>
      );

    case 'wa-green-squircle':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#14532D' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>APPOINTMENTS &amp; INQUIRIES</div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Chat with us
              </div>
            </div>
            <div className="w-[68%] aspect-square rounded-[26%] bg-[#14532D] p-[11%] flex items-center justify-center shadow-sm">
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#14532D" />
              </div>
            </div>
            <div>
              <div className={`font-mono font-bold ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>{waPhone}</div>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#14532D] text-white font-bold uppercase ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                MESSAGE ON WHATSAPP
              </span>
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
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[11px]' : 'text-[20px]'}`}>Free WiFi</div>
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Scan to connect. No password typing.</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="tag" accent="#1D4ED8" ink="#0F172A" tagText="CONNECT" />
            <div className="w-full">
              <div className={`font-mono font-semibold truncate ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>Network: {wifiSsid}</div>
              <div className={`uppercase opacity-55 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'wifi-cafe-cup':
      return (
        <div className={base} style={{ backgroundColor: '#F8EFE2', color: '#3E2716' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <div className="relative">
                <WifiArcIcon size={compact ? 14 : 22} color="#92400E" />
                <Coffee size={compact ? 18 : 30} className="text-[#78350F] mx-auto -mt-1" />
              </div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Free WiFi
              </div>
              <div className={`opacity-70 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{subtext}</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#DEC9B0] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5C3A21" />
            </div>
            <div>
              <div className={`font-mono font-semibold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>Network: {wifiSsid}</div>
              <div className={`font-bold mt-0.5 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'wifi-plain':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`uppercase tracking-[0.2em] opacity-55 ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>GUEST NETWORK</div>
              <div className={`font-extrabold tracking-tight leading-none mt-0.5 ${compact ? 'text-[20px]' : 'text-[38px]'}`}>WIFI</div>
              <div className="w-full h-px bg-[#111816]/40 my-1.5" />
              <div className={`font-mono font-semibold ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>Network: {wifiSsid}</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#111816" ink="#111816" />
            <div className="w-full">
              <div className={`opacity-65 ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>Point your camera at the code</div>
              <div className={`uppercase tracking-[0.14em] font-bold mt-0.5 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'wifi-guest-access-pass':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between">
                <span className={`uppercase font-bold opacity-60 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>{ctx.businessName}</span>
                <span className={`px-1.5 py-0.5 rounded bg-[#DBEAFE] text-[#1D4ED8] font-bold ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>FREE</span>
              </div>
              <div className={`font-extrabold leading-[0.95] mt-1 ${compact ? 'text-[12px]' : 'text-[22px]'}`}>
                GUEST
                <br />
                <span className="text-[#1D4ED8]">WIFI</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>{subtext}</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#1D4ED8" ink="#0F172A" />
            <div className={`grid grid-cols-2 gap-1.5 border-t border-[#CBD5E1] pt-1.5 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
              <div>
                <div className="uppercase opacity-55">Network</div>
                <div className="font-mono font-bold truncate">{wifiSsid}</div>
              </div>
              <div>
                <div className="uppercase opacity-55">Password</div>
                <div className="font-mono font-bold truncate">{wifiPass}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'wifi-hotel-lobby':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#3E2F21' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`uppercase tracking-[0.18em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
            <div className="flex flex-col items-center">
              <div className={`rounded-full bg-[#EFE5D6] flex items-center justify-center mb-1 ${compact ? 'w-7 h-7' : 'w-11 h-11'}`}>
                <WifiArcIcon size={compact ? 14 : 22} color="#6B4F35" />
              </div>
              <div className={`font-serif leading-tight ${compact ? 'text-[9.5px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Complimentary <span className="italic text-[#6B4F35]">guest WiFi</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#E5DAC8] w-[56%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#4B3420" />
            </div>
            <div className={`grid grid-cols-2 gap-1.5 w-full border-t border-[#DEC9B0] pt-1.5 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
              <div><div className="opacity-55">NETWORK</div><div className="font-mono font-bold truncate">{wifiSsid}</div></div>
              <div><div className="opacity-55">PASSWORD</div><div className="font-mono font-bold truncate">{wifiPass}</div></div>
            </div>
          </div>
        </div>
      );

    case 'wifi-big-type':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className="h-1.5 w-full bg-[#EA580C]" />
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="flex items-start justify-between">
              <div className={`font-extrabold leading-none ${compact ? 'text-[15px]' : 'text-[28px]'}`}>WIFI</div>
              <span className={`px-1.5 py-0.5 rounded bg-[#EA580C] text-white font-bold uppercase ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>FREE</span>
            </div>
            <div className="bg-white rounded-xl p-1.5 border-2 border-[#EA580C] shadow-xs w-[58%] self-end aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1F2937" />
            </div>
            <div className="border-t border-[#E5E7EB] pt-1 flex items-center justify-between gap-1">
              <div className={`font-mono font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>NET: {wifiSsid}</div>
              <span className={`px-1.5 py-0.5 rounded bg-[#1F2937] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>JOIN NOW</span>
            </div>
          </div>
        </div>
      );

    case 'wifi-matte-charcoal':
      return (
        <div className={base} style={{ backgroundColor: '#16201E', color: '#F3FAF8' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between">
              <span className={`opacity-75 truncate ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</span>
              <span className={`px-1.5 py-0.5 rounded bg-[#36C29B]/20 text-[#5CE1BA] font-bold ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>FREE WIFI</span>
            </div>
            <div className="flex flex-col items-center">
              <WifiArcIcon size={compact ? 14 : 22} color="#36C29B" />
              <div className={`font-extrabold uppercase tracking-wide mt-1 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>CONNECT TO WIFI</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 w-[56%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#16201E" />
            </div>
            <div className={`grid grid-cols-2 gap-1 w-full text-left ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
              <div className="rounded bg-white/10 px-1.5 py-1">
                <div className="opacity-55">NETWORK</div>
                <div className="font-mono font-bold truncate">{wifiSsid}</div>
              </div>
              <div className="rounded bg-white/10 px-1.5 py-1">
                <div className="opacity-55">PASSWORD</div>
                <div className="font-mono font-bold truncate">{wifiPass}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'wifi-bistro-table-card':
      return (
        <div className={base} style={{ backgroundColor: '#FBF5F1', color: '#3E2218' }}>
          <div className={`m-2 flex-1 border border-[#C67A5B]/50 flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div className={`uppercase tracking-[0.16em] opacity-60 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>{ctx.businessName} · GUEST WIFI</div>
            <div className={`font-serif leading-tight ${compact ? 'text-[11px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              Join our <span className="italic text-[#B8502C]">network</span>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#E5C9BC] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#7C2D12" />
            </div>
            <div className={`font-mono font-semibold ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{wifiSsid}</div>
          </div>
        </div>
      );

    // ── WEBSITE OR ANY LINK (8) ─────────────────────────────────────
    case 'web-menu-card':
      return (
        <div className={base} style={{ backgroundColor: '#FAF6EE', color: '#3A2B1D' }}>
          <div className={`m-2 flex-1 border border-[#B89768]/60 flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div className="flex flex-col items-center">
              <Utensils size={compact ? 11 : 18} className="text-[#8C6A3D]" />
              <div className={`uppercase tracking-[0.18em] opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif font-bold tracking-[0.12em] mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                MENU
              </div>
              <div className={`italic opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Scan to see today’s menu</div>
            </div>
            <div className="bg-white p-1.5 border border-[#D6C3A5] w-[56%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5A4024" />
            </div>
            <div className={`font-bold text-[#8C6A3D] ${compact ? 'text-[6.5px]' : 'text-[11px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
              Bon appétit
            </div>
          </div>
        </div>
      );

    case 'web-browser-window':
      return (
        <div className={base} style={{ backgroundColor: '#F1F5F9', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden shadow-xs flex-1 flex flex-col">
              {/* Browser top bar */}
              <div className="bg-[#E2E8F0] px-2 py-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                <div className="ml-1 flex-1 bg-white rounded px-1.5 py-[1px] flex items-center gap-0.5 truncate" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
                  <Lock size={compact ? 4 : 6} className="text-[#16A34A] shrink-0" />
                  <span className="truncate font-mono">{websiteText}</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-between p-2 text-center">
                <div className="w-[62%] aspect-square flex items-center justify-center my-auto">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
                </div>
                <span className={`px-2 py-0.5 rounded bg-[#0F172A] text-white font-bold ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                  Scan to open
                </span>
                <div className={`opacity-60 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Open on your phone. No app needed.</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'web-polish-studio':
      return (
        <div className={base} style={{ backgroundColor: '#F5F3FF', color: '#3B0764' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Sparkles size={compact ? 9 : 14} className="text-[#7C3AED]" />
                <span className={`rounded-lg bg-[#7C3AED] inline-block ${compact ? 'w-3.5 h-4' : 'w-5 h-6'}`} />
                <Sparkles size={compact ? 9 : 14} className="text-[#7C3AED]" />
              </div>
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[9px]' : 'text-[16px]'}`}>Book your nail</div>
            </div>
            <div className="bg-white rounded-2xl p-1.5 border border-[#DDD6FE] w-[58%] aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5B21B6" />
            </div>
            <div>
              <div className={`opacity-65 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>Pick a time that suits you</div>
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
          <div className={`${pad} flex flex-col justify-between h-full relative z-10`}>
            <div className="flex items-center justify-between uppercase opacity-60" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>{ctx.businessName}</span>
              <span>TABLE SERVICE</span>
            </div>
            <div>
              <div className={`font-serif font-bold leading-none ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Digital
                <br />
                <span className="italic text-[#B8502C]">menu</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>Seasonal dishes, specials &amp; drinks</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5C9BC] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#933B1D" />
            </div>
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded bg-[#3E2218] text-white font-bold uppercase ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                SCAN TO ORDER
              </span>
              <span className={`font-mono opacity-65 truncate ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{websiteText}</span>
            </div>
          </div>
        </div>
      );

    case 'web-blush-service-menu':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F8', color: '#4A1D2C' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Service <span className="italic text-[#BE3D5E]">menu</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>Scan for prices, designs &amp; booking</div>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#BE3D5E" ink="#9E2A4D" />
            <div>
              <div className={`uppercase tracking-wider font-bold text-[#BE3D5E] ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>SCAN TO VIEW MENU</div>
              <div className={`font-mono opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{websiteText}</div>
            </div>
          </div>
        </div>
      );

    case 'web-sage-arch':
      return (
        <div className={base} style={{ backgroundColor: '#F5F7F0', color: '#28331B' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center pb-0`}>
            <div className="pt-1">
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Studio <span className="italic">lookbook</span>
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Scan for designs, prices &amp; swatches</div>
            </div>
            <div className="w-[82%] flex-1 mt-2 rounded-t-full bg-[#556B2F] flex flex-col items-center justify-center p-2.5 gap-1.5">
              <div className="w-[74%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#405222" />
              </div>
              <div className={`uppercase tracking-widest font-bold text-white ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>SCAN TO EXPLORE</div>
            </div>
          </div>
        </div>
      );

    case 'web-catalogue-index':
      return (
        <div className={base} style={{ backgroundColor: '#F5F8FF', color: '#101B3B' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="flex items-center justify-between uppercase opacity-60" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>01 / DIGITAL INDEX</span>
              <span>{ctx.businessName}</span>
            </div>
            <div>
              <div className={`font-extrabold uppercase leading-[0.95] ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                VIEW
                <br />
                <span className="text-[#1E40AF]">CATALOGUE</span>
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{subtext}</div>
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#BFDBFE] w-[58%] mx-auto aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E3A8A" />
            </div>
            <div className="border-t border-[#CBD5E1] pt-1 flex items-center justify-between" style={{ fontSize: compact ? '3.4px' : '6px' }}>
              <span className="font-mono font-bold truncate">{websiteText}</span>
              <span className="uppercase opacity-60 shrink-0">CATALOGUES &amp; PRICES</span>
            </div>
          </div>
        </div>
      );

    case 'web-spa-rituals':
      return (
        <div className={base} style={{ backgroundColor: '#F2F7F6', color: '#132624' }}>
          <div className={`m-2 flex-1 border border-[#9BB5B1]/60 flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif leading-tight mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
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
              <div className={`font-mono opacity-65 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{websiteText}</div>
              <div className={`uppercase tracking-wider opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>{footer}</div>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    default:
      return null;
  }
}
