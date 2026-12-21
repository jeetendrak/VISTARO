import React from 'react';
import {
  Star,
  Instagram,
  MessageCircle,
  MapPin,
  Globe,
  Gift,
  Heart,
  Check,
  ArrowDown,
  Phone,
  Mail,
} from 'lucide-react';
import { BrandText, getDestIcon, GoogleG, MicroFooter, NfcBadge, QrBox, RendererCtx, StarRow } from '../shared';

export function renderUniversalTemplate(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, headline, subtext, footer, labelText, contacts, blocks } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    case 'uni-classic-corners':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center">
              <div
                className={`rounded-full flex items-center justify-center text-white mb-1 ${compact ? 'w-5 h-5' : 'w-8 h-8'}`}
                style={{ backgroundColor: ctx.destination === 'review' ? '#FFFFFF' : theme.accent }}
              >
                {ctx.destination === 'review' ? <GoogleG size={compact ? 14 : 24} /> : getDestIcon(ctx.destination, compact ? 10 : 15)}
              </div>
              {blocks.showRating && <StarRow size={compact ? 6 : 9} />}
              <div className={`font-extrabold leading-tight mt-1 ${compact ? 'text-[8.5px]' : 'text-[14px]'}`}>
                {headline}
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent={theme.accent === '#FFFFFF' ? '#111816' : theme.accent} />
            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showBrand && <BrandText ctx={ctx} />}
              <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[4.5px]' : 'text-[7.5px]'}`}>{subtext}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'uni-counter-card':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center">
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{ctx.businessName}</div>
              <div
                className={`rounded-full flex items-center justify-center text-white my-1 ${compact ? 'w-4.5 h-4.5' : 'w-7 h-7'}`}
                style={{ backgroundColor: ctx.destination === 'review' ? '#FFFFFF' : theme.ink }}
              >
                {ctx.destination === 'review' ? <GoogleG size={compact ? 12 : 20} /> : getDestIcon(ctx.destination, compact ? 9 : 13)}
              </div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[8.5px]' : 'text-[14px]'}`}>{headline}</div>
              {blocks.showRating && <div className="mt-0.5"><StarRow size={compact ? 5 : 8} /></div>}
              <div className={`opacity-60 mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>{subtext}</div>
            </div>
            <div className="w-full flex items-center justify-center gap-2 px-1">
              <QrBox ctx={ctx} widthPct={50} frame={ctx.effectiveFrame === 'none' ? 'border' : ctx.effectiveFrame} accent={theme.accent} className="mx-0" />
              {blocks.showNfc && <NfcBadge compact={compact} color={theme.accent} />}
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'uni-connect-with-us':
      return (
        <div className={base} style={{ background: 'linear-gradient(180deg, #FDF2F8 0%, #FFFFFF 45%, #FCE7F3 100%)', color: '#3B1928' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`uppercase tracking-widest opacity-60 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-bold leading-none mt-0.5 ${compact ? 'text-[11px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-script)', color: '#B8336A' }}>
                {headline || 'Connect with us!'}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 items-center my-auto px-0.5">
              <div className="bg-white rounded-t-full rounded-b-lg p-1.5 border border-[#FBCFE8] flex flex-col items-center gap-0.5 shadow-2xs">
                <span className={`font-bold uppercase tracking-wider text-[#B8336A] ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>
                  {labelText || 'SCAN ME'}
                </span>
                <QrBox ctx={ctx} widthPct={92} frame="none" ink="#B8336A" />
                <StarRow size={compact ? 4 : 6} />
              </div>
              <div className={`flex flex-col ${compact ? 'gap-0.5 text-[3.8px]' : 'gap-1 text-[6.5px]'}`}>
                {(contacts.length > 0
                  ? contacts.slice(0, 4)
                  : [
                      { icon: <Instagram size={compact ? 5 : 8} />, text: '@yourshop' },
                      { icon: <Phone size={compact ? 5 : 8} />, text: '+91 98765 43210' },
                      { icon: <Globe size={compact ? 5 : 8} />, text: 'yourshop.com' },
                      { icon: <Mail size={compact ? 5 : 8} />, text: 'hello@shop.com' },
                    ]
                ).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1 bg-white/80 rounded px-1 py-0.5 border border-[#F9A8D4]/40 truncate">
                    <span className="text-[#B8336A] shrink-0">{item.icon}</span>
                    <span className="truncate font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between pt-0.5">
              <div className={`font-bold leading-none text-[#B8336A] ${compact ? 'text-[9px]' : 'text-[16px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Thank You!
              </div>
              <span className={`px-1.5 py-0.5 rounded bg-white border border-[#FBCFE8] font-bold text-[#9D174D] ${compact ? 'text-[4px]' : 'text-[7px]'}`}>
                {ctx.brand.businessName ? ctx.brand.businessName.slice(0, 6) : 'Logo'}
              </span>
            </div>
          </div>
        </div>
      );

    case 'uni-floral-band':
      return (
        <div className={base} style={{ backgroundColor: '#FFF7FA', color: '#4A1F31' }}>
          <div className="w-full h-[38%] bg-[#FADCE8] flex items-center justify-center relative overflow-hidden p-2">
            <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#F4B8CF]/60" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-[#F4B8CF]/60" />
            <div className="w-[40%] max-w-[110px] aspect-square bg-white p-1 rounded-md shadow-xs relative z-10 flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9D2D57" />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div>
              <div className={`uppercase tracking-[0.18em] font-bold text-[#B03A68] ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>
                {subtext || 'SCAN ME & STAY CONNECTED'}
              </div>
              <div className={`font-bold leading-tight mt-0.5 text-[#3B1826] ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {ctx.businessName}
              </div>
            </div>
            <div className={`flex flex-col items-center gap-0.5 opacity-80 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
              <span className="flex items-center gap-1"><Instagram size={compact ? 5 : 8} className="text-[#B03A68]" />@{ctx.igHandle}</span>
              <span className="flex items-center gap-1"><Phone size={compact ? 5 : 8} className="text-[#B03A68]" />{ctx.waPhone}</span>
              <span className="flex items-center gap-1"><Globe size={compact ? 5 : 8} className="text-[#B03A68]" />{ctx.websiteText}</span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'uni-social-card':
      return (
        <div className={base} style={{ backgroundColor: '#F6F2EB', color: '#2B2118' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-xl p-1.5 border border-[#E5DDD0] shadow-2xs flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={82} frame="none" ink="#6B4F35" />
            </div>
            <div className="px-0.5 my-auto">
              <div className={`font-bold flex items-center gap-1 truncate ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>
                <span className="w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: theme.accent }} />
                <span className="truncate">{ctx.destination === 'wifi' ? `Network: ${ctx.wifiSsid}` : ctx.destination === 'upi' ? ctx.upiId : ctx.businessName}</span>
              </div>
              <div className={`mt-1 font-bold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>Contact:</div>
              <div className={`space-y-0.5 opacity-75 ${compact ? 'text-[3.9px]' : 'text-[7px]'}`}>
                <div className="flex items-center gap-1 truncate"><Instagram size={compact ? 5 : 8} />@{ctx.igHandle}</div>
                <div className="flex items-center gap-1 truncate"><Phone size={compact ? 5 : 8} />{ctx.waPhone}</div>
                <div className="flex items-center gap-1 truncate"><Globe size={compact ? 5 : 8} />{ctx.websiteText}</div>
              </div>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'uni-minimal-follow':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#3E2F21' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`opacity-50 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>Logo</div>
              <div className={`font-bold leading-tight ${compact ? 'text-[11px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {ctx.businessName}
              </div>
              <div className={`uppercase tracking-[0.16em] opacity-60 mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6px]'}`}>
                {subtext}
              </div>
            </div>
            <div className="w-full h-px bg-[#D9CCB8]" />
            <div className="p-1.5 bg-white rounded-md border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5A4531" />
            </div>
            <div className="w-full h-px bg-[#D9CCB8]" />
            <div className={`space-y-0.5 opacity-75 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>
              <div>@{ctx.igHandle}</div>
              <div>{ctx.waPhone}</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'uni-bold-band':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#101815' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-4'} text-center text-white`} style={{ backgroundColor: theme.isDark ? '#142622' : theme.accent }}>
            <div className={`opacity-85 truncate ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>{ctx.businessName}</div>
            <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>{headline}</div>
            <div className={`opacity-80 mt-0.5 ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>{subtext}</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <QrBox ctx={ctx} widthPct={58} frame="border" accent={theme.isDark ? '#00685A' : theme.accent} />
            <div className="flex flex-col items-center gap-0.5 w-full">
              <span
                className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider text-white ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}
                style={{ backgroundColor: theme.isDark ? '#00685A' : theme.accent }}
              >
                {labelText || 'SCAN ME'}
              </span>
              <span className={`font-mono opacity-60 truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[7px]'}`}>
                {ctx.destination === 'wifi' ? `Network: ${ctx.wifiSsid}` : ctx.destination === 'upi' ? ctx.upiId : ctx.websiteText}
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export function renderSmartTemplate(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, headline, subtext, footer } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    case 'smart-stamp-card':
      return (
        <div className={base} style={{ backgroundColor: '#DCF3EC', color: '#0E241E' }}>
          <div className={`${pad} flex flex-col justify-between h-full text-center relative`}>
            <div>
              <div className={`font-semibold opacity-70 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-[1.05] mt-0.5 text-[#00685A] ${compact ? 'text-[10px]' : 'text-[18px]'}`}>
                Collect stamps,
                <br />
                <span className="italic font-serif font-semibold">get rewarded</span>
              </div>
            </div>
            {/* White loyalty ticket card with notches */}
            <div className="relative bg-white rounded-xl border border-[#CBE6DC] p-1.5 shadow-2xs my-1">
              <div className="flex items-center justify-between text-[4px] font-bold uppercase tracking-wider text-[#00685A] mb-1 px-0.5" style={{ fontSize: compact ? '3.5px' : '6px' }}>
                <span>STAMP CARD</span>
                <span className="opacity-60">Every visit counts</span>
              </div>
              <div className="flex items-center justify-between gap-1 px-0.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`rounded-full flex-1 aspect-square flex items-center justify-center border ${
                      i < 3
                        ? 'bg-[#008C76] border-[#008C76] text-white'
                        : i === 5
                          ? 'bg-[#FFF4D6] border-[#EAB308] text-[#D97706]'
                          : 'bg-white border-[#CBD5E1]'
                    }`}
                  >
                    {i < 3 && <Star size={compact ? 5 : 9} fill="#FFFFFF" />}
                    {i === 5 && <Heart size={compact ? 5 : 9} />}
                  </div>
                ))}
              </div>
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#DCF3EC]" />
              <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#DCF3EC]" />
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#CBE6DC] shadow-2xs w-[58%] mx-auto aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#00685A" />
            </div>
            <div>
              <span className={`inline-block px-2 py-0.5 rounded-full bg-[#00685A] text-white font-bold uppercase tracking-wide ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>
                SCAN TO START
              </span>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{footer}</div>
            </div>
          </div>
        </div>
      );

    case 'smart-phone-preview':
      return (
        <div className={base} style={{ backgroundColor: '#F3F7FF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-[1.05] ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                Everything about us,
                <br />
                <span className="text-[#1A73E8]">in one scan</span>
              </div>
              <div className={`opacity-60 mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{subtext}</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 items-center my-auto">
              <div className="rounded-xl border-2 border-[#0F172A] bg-white p-1.5 flex flex-col gap-1 shadow-xs">
                <div className="h-1 w-5 rounded-full bg-[#CBD5E1] mx-auto" />
                <div className={`rounded bg-[#1A73E8] text-white font-bold text-center py-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>
                  Stamp card 1/6
                </div>
                {[
                  { label: 'Reviews', color: '#FEF0A4' },
                  { label: 'Instagram', color: '#FCE7F3' },
                  { label: 'WhatsApp', color: '#DCFCE7' },
                ].map((b) => (
                  <div key={b.label} className="rounded px-1 py-0.5 font-semibold text-center" style={{ backgroundColor: b.color, fontSize: compact ? '3.5px' : '6px' }}>
                    {b.label}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className={`font-bold text-center leading-tight ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                  Scan to open
                  <br />
                  our page
                </div>
                <div className="w-[92%] aspect-square bg-white rounded-lg border border-[#CBD5E1] p-1 shadow-2xs flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <BrandText ctx={ctx} />
              <span className={`opacity-55 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>No app needed</span>
            </div>
          </div>
        </div>
      );

    case 'smart-shopping-list':
      return (
        <div className={base} style={{ backgroundColor: '#14532D', color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`uppercase tracking-widest opacity-80 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold tracking-tight leading-none mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`}>
                {headline}
              </div>
            </div>
            <div className="bg-[#FFFBEB] text-[#1C1917] rounded-xl p-2 shadow-sm flex flex-col items-center gap-1.5 relative my-auto">
              {/* Spiral binder dots */}
              <div className="flex items-center justify-around w-full -mt-3 mb-0.5">
                {[0, 1, 2, 3, 4].map((d) => (
                  <span key={d} className="w-1.5 h-1.5 rounded-full bg-[#14532D] border border-white" />
                ))}
              </div>
              <div className="w-full space-y-0.5 border-b border-dashed border-[#D6D3D1] pb-1">
                {['Digital stamp card', 'Google reviews', 'WhatsApp chat', 'Directions & links'].map((row) => (
                  <div key={row} className={`flex items-center gap-1 font-semibold ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                    <Check size={compact ? 5 : 8} className="text-[#15803D] shrink-0" strokeWidth={3} />
                    <span className="truncate">{row}</span>
                  </div>
                ))}
              </div>
              <QrBox ctx={ctx} widthPct={58} frame="none" ink="#14532D" />
            </div>
            <div className="text-center">
              <span className={`px-2 py-0.5 rounded bg-[#FDE047] text-[#14532D] font-extrabold uppercase ${compact ? 'text-[4px]' : 'text-[7px]'}`}>
                {ctx.labelText || 'SCAN ME'}
              </span>
            </div>
          </div>
        </div>
      );

    case 'smart-bento-board':
      return (
        <div className={base} style={{ backgroundColor: '#F5F3FF', color: '#1E1B4B' }}>
          <div className={`${pad} flex flex-col gap-1.5 h-full`}>
            <div className="grid grid-cols-3 gap-1 flex-1 min-h-0">
              <div className="col-span-2 bg-[#5B21B6] text-white rounded-xl p-1.5 flex flex-col justify-between">
                <div className={`font-extrabold leading-[1.05] ${compact ? 'text-[8px]' : 'text-[14px]'}`}>
                  All of us,
                  <br />
                  one scan
                </div>
                <div className={`opacity-80 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              </div>
              <div className="bg-white rounded-xl p-1 border border-[#E9D5FF] flex flex-col items-center justify-center">
                <GoogleG size={compact ? 11 : 18} />
                <StarRow size={compact ? 3.5 : 5} />
              </div>
              <div className="col-span-2 row-span-2 bg-white rounded-xl p-1.5 border border-[#E9D5FF] flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={88} frame="none" ink="#4C1D95" />
              </div>
              <div className="bg-[#FCE7F3] rounded-xl p-1 flex flex-col items-center justify-center text-[#BE185D]">
                <Instagram size={compact ? 10 : 16} />
              </div>
              <div className="bg-[#FEF0A4] rounded-xl p-1 flex flex-col items-center justify-center text-[#854D0E]">
                <Gift size={compact ? 10 : 16} />
              </div>
              <div className="col-span-2 bg-[#065F46] text-white rounded-xl px-2 py-1 flex items-center justify-between">
                <span className={`font-bold ${compact ? 'text-[4px]' : 'text-[7px]'}`}>Stamp card</span>
                <span className={`opacity-80 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>1/6 ★</span>
              </div>
              <div className="bg-[#DCFCE7] rounded-xl p-1 flex items-center justify-center text-[#15803D]">
                <MessageCircle size={compact ? 10 : 16} />
              </div>
            </div>
          </div>
        </div>
      );

    case 'smart-shop-front':
      return (
        <div className={base} style={{ backgroundColor: '#FFF7ED', color: '#292524' }}>
          {/* Striped awning */}
          <div className={`grid grid-cols-6 w-full shrink-0 ${compact ? 'h-4' : 'h-7'}`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-full rounded-b-lg shadow-2xs" style={{ backgroundColor: i % 2 === 0 ? '#DC2626' : '#FFFFFF' }} />
            ))}
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="bg-[#14532D] text-[#FEF08A] rounded-lg px-2.5 py-1 w-full shadow-2xs">
              <div className={`font-extrabold uppercase tracking-wider truncate ${compact ? 'text-[6.5px]' : 'text-[11px]'}`}>
                {ctx.businessName}
              </div>
            </div>
            <div className={`font-extrabold leading-tight ${compact ? 'text-[7px]' : 'text-[12px]'}`}>
              Our whole shop,
              <br />
              in one scan
            </div>
            <div className="bg-white rounded-xl border-[3px] border-[#0EA5E9]/40 p-1.5 w-[56%] aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E293B" />
            </div>
            <div className={`opacity-70 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Stamp card, reviews, chat &amp; directions</div>
          </div>
        </div>
      );

    case 'smart-editorial':
      return (
        <div className={base} style={{ backgroundColor: '#FAF6EE', color: '#1F1B16' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="flex items-center justify-between uppercase tracking-[0.14em] opacity-55" style={{ fontSize: compact ? '3.5px' : '6px' }}>
              <span>{ctx.businessName}</span>
              <span>OUR SHOP PAGE</span>
            </div>
            <div className={`font-serif font-bold leading-[0.9] mt-0.5 ${compact ? 'text-[17px]' : 'text-[32px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              One
              <br />
              <span className="italic font-normal text-[#785A3A]">scan.</span>
            </div>
            <div className="w-full h-px bg-[#D6CCB8]" />
            <div className="grid grid-cols-2 gap-1.5 items-center my-auto">
              <div className={`space-y-0.5 font-medium ${compact ? 'text-[3.9px]' : 'text-[6.8px]'}`}>
                <div className="border-b border-[#E5DEC9] pb-0.5">01 Stamp card</div>
                <div className="border-b border-[#E5DEC9] pb-0.5">02 Google reviews</div>
                <div className="border-b border-[#E5DEC9] pb-0.5">03 Instagram</div>
                <div>04 Directions</div>
              </div>
              <div className="bg-white p-1 border border-[#D6CCB8] aspect-square w-full flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#2C2218" />
              </div>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'smart-velvet-night':
      return (
        <div className={base} style={{ backgroundColor: '#13203B', color: '#F8F4E8' }}>
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full border border-[#E0B84C]/25 pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full border border-[#E0B84C]/20 pointer-events-none" />
          <div className={`m-2 flex-1 border border-[#E0B84C]/40 flex flex-col items-center justify-between text-center ${compact ? 'p-2' : 'p-3.5'}`}>
            <div>
              <div className={`uppercase tracking-[0.2em] text-[#E0B84C] ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>WELCOME TO</div>
              <div className={`font-semibold mt-0.5 truncate ${compact ? 'text-[6px]' : 'text-[10px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif italic text-[#E0B84C] leading-tight mt-1 ${compact ? 'text-[9px]' : 'text-[16px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {headline}
              </div>
            </div>
            <div className="bg-white rounded-lg p-1.5 w-[58%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#13203B" />
            </div>
            <div className="flex items-center justify-center gap-1.5">
              {[<Star key="s" size={compact ? 5 : 8} />, <Instagram key="i" size={compact ? 5 : 8} />, <MessageCircle key="m" size={compact ? 5 : 8} />, <MapPin key="p" size={compact ? 5 : 8} />].map((icon, i) => (
                <span key={i} className={`rounded-full bg-[#E0B84C]/20 text-[#E0B84C] flex items-center justify-center ${compact ? 'w-3.5 h-3.5' : 'w-6 h-6'}`}>
                  {icon}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'smart-clean-white':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`uppercase tracking-[0.18em] opacity-55 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
            <div className="w-[66%] aspect-square p-2 rounded-xl border border-[#E2E8F0] flex items-center justify-center my-auto">
              <QrBox ctx={ctx} widthPct={100} frame="corners" ink="#111816" accent="#111816" />
            </div>
            <div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                One scan,
                <br />
                everything about us
              </div>
              <div className="flex items-center justify-center gap-2 mt-1.5 opacity-75">
                <GoogleG size={compact ? 6 : 10} />
                <Instagram size={compact ? 6 : 10} className="text-[#C13584]" />
                <MessageCircle size={compact ? 6 : 10} className="text-[#16A34A]" />
                <MapPin size={compact ? 6 : 10} className="text-[#EA4335]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'smart-colour-split':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className="flex h-full w-full relative">
            <div className="w-[46%] h-full bg-[#1C3D38] text-white flex flex-col justify-between p-2">
              <div className={`uppercase tracking-wider opacity-75 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-[1.05] ${compact ? 'text-[10px]' : 'text-[18px]'}`}>
                Scan.
                <br />
                See it all.
              </div>
              <div className={`space-y-0.5 opacity-80 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                <div>• Stamp card</div>
                <div>• Reviews</div>
                <div>• Instagram</div>
                <div>• Directions</div>
              </div>
            </div>
            <div className="w-[54%] h-full flex flex-col items-center justify-between p-2 bg-white">
              <div className="my-auto w-[92%] aspect-square bg-white rounded-xl p-1 border-2 border-[#1C3D38] flex items-center justify-center shadow-sm">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1C3D38" />
              </div>
              <span className={`font-bold text-[#1C3D38] uppercase ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>No app needed</span>
            </div>
          </div>
        </div>
      );

    case 'smart-app-icons':
      return (
        <div className={base} style={{ backgroundColor: '#EEF2FF', color: '#1E293B' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`opacity-55 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                Find us everywhere,
                <br />
                with one scan
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1 w-full px-0.5">
              {[
                { icon: <GoogleG size={compact ? 9 : 14} />, bg: '#FFFFFF', label: 'Reviews' },
                { icon: <Instagram size={compact ? 9 : 14} className="text-[#C13584]" />, bg: '#FCE7F3', label: 'Instagram' },
                { icon: <MessageCircle size={compact ? 9 : 14} className="text-[#16A34A]" />, bg: '#DCFCE7', label: 'WhatsApp' },
                { icon: <MapPin size={compact ? 9 : 14} className="text-[#EA4335]" />, bg: '#FEE2E2', label: 'Maps' },
              ].map((tile) => (
                <div key={tile.label} className="flex flex-col items-center gap-0.5">
                  <div className="w-full aspect-square rounded-lg flex items-center justify-center shadow-2xs" style={{ backgroundColor: tile.bg }}>
                    {tile.icon}
                  </div>
                  <span style={{ fontSize: compact ? '3.3px' : '5.5px' }} className="font-semibold opacity-70 truncate w-full">{tile.label}</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl p-1.5 border border-[#C7D2FE] w-[58%] aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1E3A8A" />
            </div>
            <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{footer}</div>
          </div>
        </div>
      );

    case 'smart-brand-orbit':
      return (
        <div className={base} style={{ background: 'linear-gradient(180deg, #FDF2F8 0%, #F5F3FF 100%)', color: '#2E1065' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`font-extrabold leading-tight ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
              Scan once,
              <br />
              find us everywhere
            </div>
            <div className="relative w-full flex-1 flex items-center justify-center my-1">
              <span className="absolute top-1 left-1 rounded-full bg-white shadow-xs p-1"><GoogleG size={compact ? 8 : 13} /></span>
              <span className="absolute top-1 right-1 rounded-full bg-[#FCE7F3] text-[#BE185D] shadow-xs p-1"><Instagram size={compact ? 8 : 13} /></span>
              <span className="absolute bottom-1 left-1 rounded-full bg-[#DCFCE7] text-[#15803D] shadow-xs p-1"><MessageCircle size={compact ? 8 : 13} /></span>
              <span className="absolute bottom-1 right-1 rounded-full bg-[#FEF0A4] text-[#854D0E] shadow-xs p-1"><Gift size={compact ? 8 : 13} /></span>
              <div className="w-[58%] aspect-square bg-white rounded-2xl p-1.5 border border-[#E9D5FF] shadow-sm flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#6D28D9" />
              </div>
            </div>
            <BrandText ctx={ctx} color="#6D28D9" />
          </div>
        </div>
      );

    case 'smart-privilege-card':
      return (
        <div className={base} style={{ backgroundColor: '#13302A', color: '#F5EFE6' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`uppercase tracking-[0.18em] text-[#D8B979] ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>PRIVILEGE CARD</div>
              <div className={`font-serif font-semibold leading-tight mt-0.5 ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Become a regular
              </div>
            </div>
            <div className="rounded-xl bg-[#1D443B] border border-[#D8B979]/40 p-1.5 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="w-3.5 h-2.5 rounded-sm bg-[#D8B979]/80 inline-block" />
                <span className={`text-[#D8B979] font-semibold ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className={`aspect-square rounded-full border border-[#D8B979]/50 ${i < 2 ? 'bg-[#D8B979]' : ''}`} />
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg p-1.5 w-[50%] mx-auto aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#13302A" />
            </div>
            <div className={`text-center opacity-75 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{footer}</div>
          </div>
        </div>
      );

    case 'smart-big-buttons':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                Reviews, reels,
                <br />
                routes &amp; more
              </div>
              <div className={`opacity-60 mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{subtext}</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 items-center my-auto">
              <div className="flex flex-col gap-1">
                {[
                  { label: 'Reviews', icon: <GoogleG size={compact ? 6 : 10} />, bg: '#F8FAFC' },
                  { label: 'Instagram', icon: <Instagram size={compact ? 6 : 10} className="text-[#C13584]" />, bg: '#FDF2F8' },
                  { label: 'WhatsApp', icon: <MessageCircle size={compact ? 6 : 10} className="text-[#16A34A]" />, bg: '#F0FDF4' },
                  { label: 'Directions', icon: <MapPin size={compact ? 6 : 10} className="text-[#EA4335]" />, bg: '#FEF2F2' },
                ].map((btn) => (
                  <div key={btn.label} className="flex items-center gap-1 rounded-full border border-[#E2E8F0] px-1.5 py-0.5 font-bold" style={{ backgroundColor: btn.bg, fontSize: compact ? '3.6px' : '6.5px' }}>
                    {btn.icon}
                    <span className="truncate">{btn.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-[92%] aspect-square bg-white rounded-xl border border-[#CBD5E1] p-1 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
                </div>
                <span className={`font-semibold opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>Scan me</span>
              </div>
            </div>
            <BrandText ctx={ctx} />
          </div>
        </div>
      );

    case 'smart-shop-bill':
      return (
        <div className={base} style={{ backgroundColor: '#FFFBEB', color: '#1C1917' }}>
          <div className="h-1.5 w-full bg-[#F59E0B]" />
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center font-mono`}>
            <div className="w-full">
              <div className={`font-extrabold tracking-wide ${compact ? 'text-[7px]' : 'text-[12px]'}`}>{ctx.businessName}</div>
              <div className="w-full border-b border-dashed border-[#A8A29E] my-1" />
              <div className={`space-y-0.5 text-left ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                <div className="flex justify-between"><span>STAMP CARD</span><span>✓</span></div>
                <div className="flex justify-between"><span>GOOGLE REVIEW</span><span>✓</span></div>
                <div className="flex justify-between"><span>INSTAGRAM</span><span>✓</span></div>
                <div className="flex justify-between"><span>DIRECTIONS</span><span>✓</span></div>
              </div>
              <div className="w-full border-b border-dashed border-[#A8A29E] my-1" />
              <div className={`flex justify-between font-extrabold ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                <span>TOTAL</span><span>1 SCAN</span>
              </div>
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="none" ink="#1C1917" bg="#FFFFFF" className="p-1 bg-white border border-[#E7E5E4]" />
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'smart-signal-arrow':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-[#FEF08A] rounded-xl p-2 flex items-start justify-between gap-1">
              <div className={`font-extrabold uppercase leading-[0.95] ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                SCAN FOR
                <br />
                OUR SHOP
                <br />
                PAGE
              </div>
              <ArrowDown size={compact ? 16 : 28} strokeWidth={3} className="shrink-0" />
            </div>
            <div className="flex items-center gap-2 my-auto">
              <div className="w-[58%] aspect-square bg-white border-2 border-[#111816] p-1 flex items-center justify-center shrink-0">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
              </div>
              <div className="flex flex-col gap-1 items-center">
                <GoogleG size={compact ? 8 : 13} />
                <Instagram size={compact ? 8 : 13} className="text-[#C13584]" />
                <MessageCircle size={compact ? 8 : 13} className="text-[#16A34A]" />
                <Globe size={compact ? 8 : 13} className="text-[#1D4ED8]" />
              </div>
            </div>
            <div className="bg-[#111816] text-[#FEF08A] rounded-md px-2 py-1 text-center font-extrabold uppercase tracking-wider" style={{ fontSize: compact ? '4.5px' : '8px' }}>
              Stamp card, reviews &amp; more
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
