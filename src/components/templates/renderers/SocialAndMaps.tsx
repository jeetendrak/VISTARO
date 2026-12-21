import React from 'react';
import {
  Instagram,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Navigation,
  MapPin,
  Flower2,
  Sparkles,
  ShoppingBag,
  Coffee,
} from 'lucide-react';
import { InstagramLogo, MapPinIcon, MicroFooter, MiniCityMapSvg, QrBox, RendererCtx } from '../shared';

export function renderSocialAndMaps(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, subtext, footer, igHandle } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── INSTAGRAM FOLLOW (9) ────────────────────────────────────────
    case 'ig-insta-glow':
      return (
        <div
          className={base}
          style={{
            background: 'linear-gradient(155deg, #833AB4 0%, #C13584 40%, #FD1D1D 78%, #FCB045 100%)',
            color: '#FFFFFF',
          }}
        >
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <Instagram size={compact ? 14 : 24} strokeWidth={2.2} />
              <div className={`uppercase tracking-widest opacity-85 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                Follow us on Instagram
              </div>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[66%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#C13584" />
            </div>
            <div className="bg-white text-[#111816] rounded-xl px-2.5 py-1.5 w-full flex flex-col items-center gap-0.5">
              <span className={`font-bold truncate max-w-full ${compact ? 'text-[5.2px]' : 'text-[9.2px]'}`}>
                @{igHandle}
              </span>
              <div className="flex items-center gap-1.5 text-[#E1306C]">
                <Heart size={compact ? 5.5 : 9} fill="#E1306C" />
                <MessageCircle size={compact ? 5.5 : 9} />
                <Send size={compact ? 5.5 : 9} />
                <Bookmark size={compact ? 5.5 : 9} />
              </div>
              <span className={`opacity-60 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Tag us in your posts
              </span>
            </div>
          </div>
        </div>
      );

    case 'ig-profile-card':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F9', color: '#1F1223' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full`}>
            {/* Black phone outline frame */}
            <div className="w-full bg-white rounded-[12px] border-[1.75px] border-[#111816] p-1.5 shadow-xs flex flex-col gap-1">
              <div className="w-5 h-[2px] rounded-full bg-[#CBD5E1] mx-auto" />
              <div className={`text-center font-bold truncate ${compact ? 'text-[4px]' : 'text-[7px]'}`}>
                @{igHandle}
              </div>
              <div className="flex items-center justify-between gap-1">
                <div
                  className={`rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[1.5px] shrink-0 ${compact ? 'w-5.5 h-5.5' : 'w-9 h-9'}`}
                >
                  <div
                    className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-[#C13584] overflow-hidden"
                    style={{ fontSize: compact ? '3.5px' : '6px' }}
                  >
                    {ctx.brand.logoDataUrl ? (
                      <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain p-0.5" />
                    ) : (
                      'Logo'
                    )}
                  </div>
                </div>
                <span className="flex-1 bg-[#1D9BF0] text-white text-center font-bold rounded py-[2px]" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                  Follow
                </span>
                <span className="flex-1 bg-[#F1F5F9] text-[#0F172A] text-center font-bold rounded py-[2px]" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                  Message
                </span>
              </div>
              <div className={`font-semibold opacity-75 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {ctx.businessName}
              </div>
              {/* 2x3 pastel icon post grid */}
              <div className="grid grid-cols-3 gap-0.5">
                {[
                  { bg: '#FCE7F3', icon: <Heart size={compact ? 5.5 : 8.5} className="text-[#DB2777]" /> },
                  { bg: '#FEF3C7', icon: <Flower2 size={compact ? 5.5 : 8.5} className="text-[#D97706]" /> },
                  { bg: '#EDE9FE', icon: <Sparkles size={compact ? 5.5 : 8.5} className="text-[#7C3AED]" /> },
                  { bg: '#DCFCE7', icon: <ShoppingBag size={compact ? 5.5 : 8.5} className="text-[#16A34A]" /> },
                  { bg: '#E0F2FE', icon: <Coffee size={compact ? 5.5 : 8.5} className="text-[#0284C7]" /> },
                  { bg: '#FFE4E6', icon: <Heart size={compact ? 5.5 : 8.5} className="text-[#E11D48]" /> },
                ].map((tile, i) => (
                  <div key={i} className="h-3.5 rounded-[2px] flex items-center justify-center" style={{ backgroundColor: tile.bg }}>
                    {tile.icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Below phone: pink-bordered QR */}
            <div className="flex flex-col items-center gap-0.5 w-full">
              <div className="w-[50%] aspect-square rounded-lg border-[1.5px] border-[#EC4899] bg-white p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9B1F67" />
              </div>
              <div className={`text-center font-bold text-[#C13584] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                Scan to follow us
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'ig-polaroid':
      return (
        <div className={base} style={{ backgroundColor: '#FDF2F8', color: '#4A1D33' }}>
          {/* Decorative outlined hearts */}
          <Heart
            size={compact ? 9 : 14}
            className="absolute top-6 right-2 text-[#EC4899]/60 pointer-events-none"
            strokeWidth={1.6}
          />
          <Heart
            size={compact ? 8 : 12}
            className="absolute bottom-9 left-2 text-[#EC4899]/60 pointer-events-none"
            strokeWidth={1.6}
          />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div
              className={`font-bold leading-tight ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}
              style={{ fontFamily: 'var(--font-script)', color: '#B8336A' }}
            >
              Follow our story
            </div>
            <div className="relative w-[74%] my-auto flex items-center justify-center">
              {/* Tilted pale-pink backing card */}
              <div className="absolute inset-0 bg-[#F9D0DF] rounded-[2px] rotate-6 scale-[1.03]" />
              <div className="relative bg-white p-2 pb-3.5 shadow-md border border-[#F3E8EE] w-full -rotate-2 flex flex-col items-center">
                {/* Pink masking tape strip */}
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-[#F472B6]/55 rounded-[1px] rotate-2" />
                <div className="w-full aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#831843" />
                </div>
                <div
                  className={`font-bold text-[#B8336A] mt-1 truncate max-w-full ${compact ? 'text-[5.8px]' : 'text-[10.5px]'}`}
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  @{igHandle}
                </div>
              </div>
            </div>
            <div>
              <div className={`opacity-70 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                Tag us &amp; share the love
              </div>
              <div className={`font-bold uppercase tracking-wider mt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                {ctx.businessName}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'ig-instagram-post':
      return (
        <div className={base} style={{ backgroundColor: '#FFFDF8', color: '#18181B' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`font-extrabold leading-tight ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                Double tap
                <br />
                <span className="text-[#E1306C]">in real life</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#E4E4E7] p-1.5 shadow-xs flex flex-col gap-1 my-auto">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className={`rounded-full bg-[#FCE7F3] text-[#BE185D] font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-3.5 h-3.5 text-[2.8px]' : 'w-5 h-5 text-[4.5px]'}`}>
                    {ctx.brand.logoDataUrl ? (
                      <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain" />
                    ) : (
                      'Logo'
                    )}
                  </span>
                  <span className={`font-bold truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                    {ctx.businessName}
                  </span>
                </div>
                <InstagramLogo size={compact ? 7.5 : 12} />
              </div>
              <div className="w-[74%] mx-auto aspect-square bg-[#FDF2F8] rounded-md p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#18181B" />
              </div>
              <div className="flex items-center justify-between text-[#18181B]">
                <div className="flex items-center gap-1">
                  <Heart size={compact ? 5.5 : 9.5} fill="#EF4444" color="#EF4444" />
                  <MessageCircle size={compact ? 5.5 : 9.5} />
                  <Send size={compact ? 5.5 : 9.5} />
                </div>
                <Bookmark size={compact ? 5.5 : 9.5} />
              </div>
              <div className={`font-bold truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>@{igHandle}</div>
            </div>
            <div>
              <div className={`text-center uppercase tracking-widest opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                TAG US IN STORIES
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'ig-editorial-spine':
      return (
        <div className={base} style={{ backgroundColor: '#F4F6FF', color: '#0F172A' }}>
          <div className="flex h-full w-full">
            <div className="w-[10%] h-full bg-[#0F172A] text-white flex flex-col items-center justify-between py-2 shrink-0">
              <span className="flex-1 flex items-center justify-center">
                <span
                  className="-rotate-90 whitespace-nowrap uppercase tracking-[0.2em] font-bold"
                  style={{ fontSize: compact ? '2.8px' : '5px' }}
                >
                  FOLLOW · TAG · SHARE
                </span>
              </span>
              <span className={`bg-[#254EDB] shrink-0 ${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'}`} />
            </div>
            <div className={`flex-1 flex flex-col justify-between ${pad}`}>
              <div className="flex items-start justify-between gap-1">
                <div>
                  <div className={`uppercase opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                    {ctx.businessName}
                  </div>
                  <div className={`font-extrabold leading-[0.95] mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                    FOLLOW
                    <br />
                    <span className="text-[#254EDB]">OUR STORY</span>
                  </div>
                </div>
                <InstagramLogo size={compact ? 11 : 17} />
              </div>
              {/* Hard offset black-shadow white QR card */}
              <div className="relative w-[68%] mx-auto aspect-square">
                <div className="absolute inset-0 translate-x-[3px] translate-y-[3px] bg-[#0F172A] rounded-md" />
                <div className="relative w-full h-full bg-white rounded-md border-[1.5px] border-[#0F172A] p-1 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1D3FA8" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className={`font-bold truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>@{igHandle}</span>
                  <span className={`px-1.5 py-0.5 rounded bg-[#0F172A] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                    SCAN NOW
                  </span>
                </div>
                <MicroFooter compact={compact} />
              </div>
            </div>
          </div>
        </div>
      );

    case 'ig-snap-and-tag':
      return (
        <div className={base} style={{ backgroundColor: '#F5F7F0', color: '#1B2E1E' }}>
          <div className="absolute -bottom-8 -left-6 w-32 h-24 rounded-full bg-[#DCE6D0] pointer-events-none" />
          <div className="absolute -bottom-6 -right-8 w-28 h-24 rounded-full bg-[#CFE0BF] pointer-events-none" />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="flex flex-col items-center">
              <span className={`px-2 py-[1px] rounded-full bg-[#DCE6D0] text-[#2E4D24] font-bold uppercase tracking-wider ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                {ctx.businessName}
              </span>
              <div className={`font-serif font-bold leading-tight mt-0.5 text-[#2E4D24] ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Snap, share
                <br />
                <span className="italic font-normal text-[#BE3D5E]">&amp; tag us!</span>
              </div>
            </div>
            {/* White QR card with overlapping pink Follow us pill + IG logo */}
            <div className="relative w-[62%] aspect-square bg-white rounded-xl border border-[#CBD5BE] p-1.5 shadow-xs flex items-center justify-center">
              <span
                className={`absolute -top-2 -right-2 px-1.5 py-[2px] rounded-full bg-[#E1306C] text-white font-bold shadow-xs flex items-center gap-0.5 z-10 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}
              >
                <Heart size={compact ? 4 : 6.5} fill="#FFFFFF" color="#FFFFFF" />
                Follow us
              </span>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#2E4D24" />
              <span className="absolute -bottom-1.5 -right-1.5 bg-white rounded-full p-0.5 shadow-2xs z-10">
                <InstagramLogo size={compact ? 7.5 : 12} />
              </span>
            </div>
            <div>
              <div className={`font-bold text-[#2E4D24] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                @{igHandle}
              </div>
              <div className={`uppercase tracking-widest opacity-55 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                POINT CAMERA TO SCAN
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'ig-terracotta-frame':
      return (
        <div className={base} style={{ backgroundColor: '#FBF5F1', color: '#3E2218' }}>
          {/* Soft blush quarter-circle top-right */}
          <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#F5D9CD]/75 pointer-events-none" />
          <div className="m-1.5 flex-1 border border-[#3E2218]/40 flex flex-col relative z-10">
            {/* Top row */}
            <div className="flex items-center justify-between border-b border-[#3E2218]/30 px-1.5 py-1">
              <InstagramLogo size={compact ? 8 : 13} />
              <span className="uppercase tracking-widest opacity-70 truncate mx-1" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                {ctx.businessName}
              </span>
              <span className="uppercase font-bold opacity-60" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                INSTAGRAM
              </span>
            </div>
            {/* Body with left vertical column */}
            <div className="flex-1 flex min-h-0">
              <div className="w-[12%] border-r border-[#3E2218]/30 flex flex-col items-center justify-between py-1 shrink-0">
                <span className="flex-1 flex items-center justify-center">
                  <span
                    className="-rotate-90 whitespace-nowrap font-mono text-[#B8502C] font-bold"
                    style={{ fontSize: compact ? '2.8px' : '5px' }}
                  >
                    @{igHandle}
                  </span>
                </span>
                <span className="font-extrabold border-t border-[#3E2218]/30 w-full text-center pt-0.5" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                  IG
                </span>
              </div>
              <div className={`flex-1 flex flex-col justify-between ${compact ? 'p-1.5' : 'p-2.5'}`}>
                <div className={`font-serif font-semibold leading-none ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  Stay
                  <br />
                  <span className="italic text-[#B8502C]">connected</span>
                </div>
                <div className="w-[74%] mx-auto bg-white p-1 border border-[#E5C9BC] aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#933B1D" />
                </div>
                <div className="flex items-center justify-between uppercase tracking-wider opacity-75" style={{ fontSize: compact ? '2.9px' : '5.2px' }}>
                  <span>SCAN TO FOLLOW</span>
                  <span className="font-bold">@{igHandle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ig-pink-diary':
      return (
        <div className={base} style={{ background: 'linear-gradient(180deg, #FFE4EE 0%, #FFFFFF 50%, #FFD6E5 100%)', color: '#4A1830' }}>
          <span className="absolute top-3 left-2.5 text-[#E03E7E]/60 pointer-events-none" style={{ fontSize: compact ? '7px' : '11px' }}>✦</span>
          <span className="absolute bottom-10 right-2.5 text-[#E03E7E]/60 pointer-events-none" style={{ fontSize: compact ? '7px' : '11px' }}>✦</span>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div>
              <InstagramLogo size={compact ? 12 : 20} className="mx-auto" />
              <div className={`font-extrabold leading-tight mt-1 ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                Follow our
                <br />
                studio diary
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{subtext}</div>
            </div>
            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square bg-white rounded-xl p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#E03E7E" ink="#B8235E" />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full bg-[#E03E7E] text-white font-bold z-10 shadow-2xs ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                @{igHandle}
              </span>
            </div>
            <div>
              <span className={`opacity-65 font-semibold ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                {ctx.businessName}
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'ig-script-connect':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5FF', color: '#2E1065' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                FOLLOW US ON INSTAGRAM
              </div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Let’s Connect
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl p-1.5 border border-[#E9D5FF] flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink="#6D28D9" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <InstagramLogo size={compact ? 10 : 15} />
              <div className={`font-bold uppercase tracking-wider ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`uppercase tracking-wider opacity-55 ${compact ? 'text-[2.6px]' : 'text-[4.8px]'}`}>
                BEHIND THE SCENES · NEW WORK
              </div>
              <span className={`px-2.5 py-0.5 rounded-full bg-[#111816] text-white font-bold uppercase tracking-wider ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                @{igHandle.toUpperCase()}
              </span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    // ── GOOGLE MAPS LOCATION (8) ────────────────────────────────────
    case 'map-city-map':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className="relative h-[44%] w-full overflow-hidden">
            <MiniCityMapSvg />
            {/* Diagonal pale-yellow main avenue */}
            <div
              className="absolute top-[42%] -left-4 -right-4 h-2 bg-[#FEF08A] -rotate-12 pointer-events-none"
              style={{ opacity: 0.9 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPinIcon size={compact ? 22 : 36} />
            </div>
          </div>
          <div className="relative -mt-3 mx-2 flex-1 bg-white rounded-t-2xl px-2 pt-2 pb-1 flex flex-col items-center justify-between text-center shadow-xs">
            <div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                Find us here
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                {subtext || 'Save us for next time or share with a friend.'}
              </div>
            </div>
            <div className="w-[62%] aspect-square rounded-lg border-[1.5px] border-[#1A73E8] p-1 bg-white flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1A73E8" />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-center gap-1 font-bold text-[#1A73E8]" style={{ fontSize: compact ? '3.8px' : '7px' }}>
                <MapPinIcon size={compact ? 7 : 11} />
                <span>Directions on Google Maps</span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'map-route-line':
      return (
        <div className={base} style={{ backgroundColor: '#FFF9F8', color: '#1F2937' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`font-serif font-bold leading-tight ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Come find us
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>Directions in one scan</div>
              <svg viewBox="0 0 120 38" className="w-full h-8 mt-0.5">
                <circle cx="16" cy="24" r="4" fill="#3B82F6" />
                <text x="16" y="35" textAnchor="middle" fill="#3B82F6" fontSize="6.5" fontWeight="700">YOU</text>
                <path d="M 20 24 Q 58 2 96 18" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="102" cy="18" r="5" fill="#EA4335" />
              </svg>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent="#111816" ink="#111816" />
            <div>
              <div className="flex items-center justify-center gap-1 font-bold text-[#DC2626]" style={{ fontSize: compact ? '3.8px' : '6.8px' }}>
                <MapPinIcon size={compact ? 7 : 11} />
                <span>Open in Google Maps</span>
              </div>
              <div className={`font-bold uppercase tracking-wider mt-0.5 opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {ctx.businessName}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'map-little-town':
      return (
        <div className={base} style={{ backgroundColor: '#F3FBF7', color: '#0E241E' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            {/* Soft mint circular town map with white crossroad streets & mini houses */}
            <div className="relative w-[82%] aspect-square max-h-[44%] rounded-full bg-[#D1F2E2] overflow-hidden flex items-center justify-center shrink-0">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-white" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2 bg-white" />
              {/* Mini house 1 */}
              <svg viewBox="0 0 24 24" className={`absolute top-2 left-2.5 ${compact ? 'w-3.5 h-3.5' : 'w-5.5 h-5.5'}`}>
                <polygon points="12,3 2,11 22,11" fill="#F97316" />
                <rect x="5" y="11" width="14" height="10" fill="#FFFFFF" />
                <rect x="10" y="15" width="4" height="6" fill="#0F766E" />
              </svg>
              {/* Mini house 2 */}
              <svg viewBox="0 0 24 24" className={`absolute bottom-2 right-2.5 ${compact ? 'w-3.5 h-3.5' : 'w-5.5 h-5.5'}`}>
                <polygon points="12,3 2,11 22,11" fill="#EA580C" />
                <rect x="5" y="11" width="14" height="10" fill="#FFFFFF" />
                <rect x="10" y="15" width="4" height="6" fill="#0F766E" />
              </svg>
              <span className="absolute bottom-3 left-3 w-2.5 h-2.5 rounded-full bg-[#34D399]" />
              <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#10B981]" />
              <div className="relative z-10">
                <MapPinIcon size={compact ? 18 : 28} color="#E11D48" heart />
              </div>
            </div>
            <div>
              <div className={`font-extrabold text-[#065F46] leading-tight ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                Come say hi!
              </div>
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Tap for directions</div>
            </div>
            <div className="bg-white rounded-xl border-[1.5px] border-[#059669] p-1 w-[54%] aspect-square flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#065F46" />
            </div>
            <div>
              <div className={`font-bold text-[#065F46] ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                {ctx.businessName}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'map-flagship-map':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between gap-1">
                <span className="uppercase opacity-60 truncate" style={{ fontSize: compact ? '3px' : '5.5px' }}>
                  {ctx.businessName}
                </span>
                <span className="px-1.5 py-[1px] rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1A73E8] font-bold shrink-0" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                  Google Maps
                </span>
              </div>
              <div className={`font-extrabold uppercase leading-[0.95] mt-1 ${compact ? 'text-[11px]' : 'text-[20px]'}`}>
                FIND US
                <br />
                <span className="text-[#1A73E8]">ON MAPS</span>
              </div>
            </div>
            <div className="relative flex items-center justify-center my-auto">
              {/* Dashed light-blue route curve */}
              <svg viewBox="0 0 120 70" className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 4 56 Q 35 12 116 26" fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
              <div className="relative w-[62%] aspect-square bg-white rounded-lg p-1 border-[1.5px] border-[#0F172A] shadow-xs flex items-center justify-center">
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs border border-[#E2E8F0]">
                  <MapPinIcon size={compact ? 11 : 17} color="#EA4335" />
                </span>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
              </div>
            </div>
            <div className="border-t border-dashed border-[#CBD5E1] pt-1">
              <div className="flex items-center justify-between gap-1">
                <div className="min-w-0 leading-tight">
                  <div className="uppercase opacity-50 font-bold" style={{ fontSize: compact ? '2.5px' : '4.5px' }}>STORE LOCATION</div>
                  <div className={`font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                    {ctx.brand.address || ctx.businessName}
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full bg-[#1A73E8] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                  GET DIRECTIONS
                </span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'map-and-address':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5EC', color: '#1F2937' }}>
          <div className="relative h-[58%] w-full overflow-hidden flex flex-col items-center justify-between p-2">
            <div className="absolute inset-0 opacity-85"><MiniCityMapSvg /></div>
            <svg viewBox="0 0 120 80" className="absolute inset-0 w-full h-full pointer-events-none">
              <path d="M 8 72 Q 36 30 62 34 T 112 18" fill="none" stroke="#EF4444" strokeWidth="1.6" strokeDasharray="3 3" />
            </svg>
            <div className="relative z-10 w-full flex items-center justify-between gap-1">
              <span className="px-1.5 py-[1px] rounded-full bg-white/95 font-bold truncate" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                {ctx.businessName}
              </span>
              <span className="px-1.5 py-[1px] rounded-full bg-white/95 font-bold text-[#DC2626] shrink-0" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                Google Maps
              </span>
            </div>
            <div className={`relative z-10 font-bold text-[#1E3A8A] leading-none drop-shadow-2xs ${compact ? 'text-[9.5px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
              Find us on Maps
            </div>
            <div className="relative z-10 w-[52%] aspect-square bg-white rounded-xl p-1 border-2 border-white shadow-md flex items-center justify-center">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                <MapPinIcon size={compact ? 11 : 17} color="#EA4335" />
              </span>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
            </div>
          </div>
          <div className={`${pad} pt-1 flex-1 flex flex-col items-center justify-between text-center`}>
            <div className={`uppercase tracking-widest font-bold opacity-65 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
              SCAN FOR LIVE DIRECTIONS
            </div>
            <div className={`uppercase tracking-widest font-bold text-[#DC2626] flex items-center gap-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
              <MapPin size={compact ? 5.5 : 9} /> GOOGLE MAPS
            </div>
            <div>
              <div className={`font-bold ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {ctx.brand.address || 'Save our pin for your next visit'}
              </div>
            </div>
            <div className={`font-bold text-[#1E3A8A] ${compact ? 'text-[6px]' : 'text-[10.5px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
              by {ctx.businessName}
            </div>
          </div>
        </div>
      );

    case 'map-dotted-route':
      return (
        <div className={base} style={{ backgroundColor: '#F9FAFB', color: '#111827' }}>
          <div
            className="relative h-[50%] w-full overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: '#EBF2EC',
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div className="relative z-10 w-[52%] aspect-square bg-white rounded-lg p-1 border border-[#D1D5DB] shadow-md flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111827" />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <svg viewBox="0 0 120 26" className="w-full h-5">
              <circle cx="10" cy="18" r="3" fill="#111827" />
              <path d="M 13 18 Q 56 2 98 14" fill="none" stroke="#15803D" strokeWidth="1.6" strokeDasharray="3 3" />
              <circle cx="104" cy="14" r="4.5" fill="#EA4335" />
            </svg>
            <div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                Find us on Maps
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{subtext}</div>
            </div>
            <div className="flex items-center justify-between uppercase opacity-60 border-t border-[#E5E7EB] pt-1" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span>{ctx.businessName}</span>
              <span className="font-bold">DIRECTIONS &amp; PARKING</span>
            </div>
          </div>
        </div>
      );

    case 'map-green-squircle-pin':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0E291F' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              <div className="flex items-center gap-1 min-w-0">
                <span className={`rounded-[3px] bg-[#134E4A] text-white font-extrabold flex items-center justify-center shrink-0 ${compact ? 'w-3.5 h-3.5 text-[4.5px]' : 'w-5 h-5 text-[7px]'}`}>
                  {(ctx.businessName || 'L')[0]}
                </span>
                <span className={`uppercase font-bold opacity-70 truncate ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>
                  {ctx.businessName}
                </span>
              </div>
              <span className="px-1.5 py-[1px] rounded-full bg-[#FEF2F2] text-[#DC2626] font-bold shrink-0" style={{ fontSize: compact ? '2.6px' : '4.8px' }}>
                Google Maps
              </span>
            </div>
            <div>
              <div className={`font-extrabold uppercase tracking-tight ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                VISIT OUR STUDIO
              </div>
              <div className={`uppercase tracking-widest opacity-60 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                SCAN FOR DIRECTIONS
              </div>
            </div>
            <div className="relative w-[68%] aspect-square rounded-[26%] bg-[#134E4A] p-[10%] flex items-center justify-center shadow-sm">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs">
                <MapPinIcon size={compact ? 12 : 19} color="#DC2626" />
              </div>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#134E4A" />
              </div>
            </div>
            <div>
              <div className={`font-bold ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#134E4A] text-white font-bold uppercase ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                OPEN IN GOOGLE MAPS
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'map-signboard':
      return (
        <div className={base} style={{ backgroundColor: '#FFFDF5', color: '#1F2937' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <MapPinIcon size={compact ? 14 : 22} color="#EA4335" />
              <div className={`uppercase opacity-55 mt-0.5 ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                NEED DIRECTIONS? SAVE OUR PIN
              </div>
              <div className={`font-extrabold uppercase leading-none mt-0.5 ${compact ? 'text-[14px]' : 'text-[26px]'}`}>
                SCAN ME
              </div>
              <div className={`font-bold uppercase tracking-wider text-[#B45309] ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                TO FIND US ON GOOGLE MAPS
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl border border-[#E5E7EB] p-1.5 flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1F2937" />
            </div>
            <div className="w-full">
              <div className={`border-y border-[#E5E7EB] py-0.5 flex items-center justify-around opacity-70 font-semibold ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                <span className="flex items-center gap-0.5"><Navigation size={compact ? 4 : 6.5} />Turn-by-turn</span>
                <span>Save our pin</span>
                <span>Opens in Maps</span>
              </div>
              <div className={`font-serif font-extrabold uppercase tracking-wider mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {ctx.businessName}
              </div>
              <div className={`opacity-55 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {footer || 'See you soon'}
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
