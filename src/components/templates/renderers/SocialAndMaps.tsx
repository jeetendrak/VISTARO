import React from 'react';
import {
  Instagram,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Navigation,
  MapPin,
} from 'lucide-react';
import { MapPinIcon, MicroFooter, MiniCityMapSvg, QrBox, RendererCtx } from '../shared';

export function renderSocialAndMaps(ctx: RendererCtx): React.ReactNode | null {
  const { template, compact, headline, subtext, footer, igHandle } = ctx;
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
              <div className={`uppercase tracking-widest opacity-85 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[9px]' : 'text-[16px]'}`}>Follow us on Instagram</div>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[66%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9B1F67" />
            </div>
            <div className="bg-white text-[#111816] rounded-xl px-2.5 py-1.5 w-full flex flex-col items-center gap-0.5">
              <span className={`font-bold truncate max-w-full ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>@{igHandle}</span>
              <div className="flex items-center gap-1.5 text-[#E1306C]">
                <Heart size={compact ? 5.5 : 9} fill="#E1306C" />
                <MessageCircle size={compact ? 5.5 : 9} />
                <Send size={compact ? 5.5 : 9} />
                <Bookmark size={compact ? 5.5 : 9} />
              </div>
              <span className={`opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>Tag us in your posts</span>
            </div>
          </div>
        </div>
      );

    case 'ig-profile-card':
      return (
        <div className={base} style={{ backgroundColor: '#FFF5F9', color: '#1F1223' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-2xl border border-[#FBCFE8] p-2 shadow-2xs flex-1 flex flex-col justify-between">
              <div>
                <div className={`text-center font-bold mb-1 truncate ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>@{igHandle}</div>
                <div className="flex items-center justify-between gap-1">
                  <div className={`rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[1.5px] shrink-0 ${compact ? 'w-6 h-6' : 'w-10 h-10'}`}>
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-[#C13584]" style={{ fontSize: compact ? '4px' : '7px' }}>
                      IG
                    </div>
                  </div>
                  <span className="flex-1 bg-[#1D9BF0] text-white text-center font-bold rounded py-0.5" style={{ fontSize: compact ? '3.8px' : '7px' }}>Follow</span>
                  <span className="flex-1 bg-[#F1F5F9] text-[#0F172A] text-center font-bold rounded py-0.5" style={{ fontSize: compact ? '3.8px' : '7px' }}>Message</span>
                </div>
                <div className={`font-semibold mt-1 opacity-70 truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{ctx.businessName}</div>
                <div className="grid grid-cols-3 gap-0.5 mt-1">
                  {['#FCE7F3', '#E0E7FF', '#FEF3C7'].map((c, i) => (
                    <div key={i} className="h-3 rounded-sm" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
              <div className="w-[62%] mx-auto aspect-square my-auto flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#9B1F67" />
              </div>
              <div className={`text-center font-bold text-[#C13584] ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>Scan to follow us</div>
            </div>
          </div>
        </div>
      );

    case 'ig-polaroid':
      return (
        <div className={base} style={{ backgroundColor: '#FDF2F8', color: '#4A1D33' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`font-bold leading-tight ${compact ? 'text-[10px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-script)', color: '#B8336A' }}>
              Follow our story
            </div>
            <div className="relative bg-white p-2 pb-4 shadow-md border border-[#F3E8EE] w-[72%] -rotate-2 my-auto flex flex-col items-center">
              {/* Top tape strip */}
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-[#FDE68A]/80 rounded-xs rotate-2" />
              <div className="w-full aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#831843" />
              </div>
              <div className={`font-bold text-[#B8336A] mt-1 truncate max-w-full ${compact ? 'text-[6px]' : 'text-[11px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                @{igHandle}
              </div>
            </div>
            <div>
              <div className={`opacity-70 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Tag us &amp; share the love</div>
              <div className={`font-bold uppercase tracking-wider mt-0.5 ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'ig-instagram-post':
      return (
        <div className={base} style={{ backgroundColor: '#FFFDF8', color: '#18181B' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`font-extrabold leading-tight ${compact ? 'text-[9px]' : 'text-[15.5px]'}`}>
                Double tap
                <br />
                <span className="text-[#E1306C]">in real life</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#E4E4E7] p-1.5 shadow-xs flex flex-col gap-1 my-auto">
              <div className="flex items-center justify-between">
                <span className={`font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{ctx.businessName}</span>
                <Instagram size={compact ? 6 : 10} className="text-[#C13584] shrink-0" />
              </div>
              <div className="w-[74%] mx-auto aspect-square bg-[#FDF2F8] rounded-md p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#18181B" />
              </div>
              <div className="flex items-center justify-between text-[#18181B]">
                <div className="flex items-center gap-1">
                  <Heart size={compact ? 6 : 10} fill="#EF4444" color="#EF4444" />
                  <MessageCircle size={compact ? 6 : 10} />
                  <Send size={compact ? 6 : 10} />
                </div>
                <Bookmark size={compact ? 6 : 10} />
              </div>
              <div className={`font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>@{igHandle}</div>
            </div>
            <div className={`text-center uppercase tracking-widest opacity-55 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>TAG US IN STORIES</div>
          </div>
        </div>
      );

    case 'ig-editorial-spine':
      return (
        <div className={base} style={{ backgroundColor: '#F4F6FF', color: '#0F172A' }}>
          <div className="flex h-full w-full">
            <div className="w-[10%] h-full bg-[#0F172A] text-white flex items-center justify-center">
              <span className="-rotate-90 whitespace-nowrap uppercase tracking-[0.2em] font-bold" style={{ fontSize: compact ? '3px' : '5.5px' }}>
                FOLLOW OUR STORY
              </span>
            </div>
            <div className={`flex-1 flex flex-col justify-between ${pad}`}>
              <div className="flex items-start justify-between gap-1">
                <div>
                  <div className={`uppercase opacity-55 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
                  <div className={`font-extrabold leading-[0.95] mt-0.5 ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                    FOLLOW
                    <br />
                    <span className="text-[#254EDB]">OUR STORY</span>
                  </div>
                </div>
                <Instagram size={compact ? 10 : 16} className="text-[#E1306C] shrink-0" />
              </div>
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-1.5 shadow-sm w-[68%] mx-auto aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1D3FA8" />
              </div>
              <div className="flex items-center justify-between">
                <span className={`font-bold truncate ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>@{igHandle}</span>
                <span className={`px-1.5 py-0.5 rounded bg-[#0F172A] text-white font-bold uppercase ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>SCAN NOW</span>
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
            <div>
              <div className={`uppercase tracking-wider opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif font-bold leading-tight mt-0.5 text-[#3A602D] ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Snap, share
                <br />
                <span className="italic font-normal">&amp; tag us!</span>
              </div>
            </div>
            <div className="w-[60%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="tag" accent="#4C7A3D" ink="#2E4D24" tagText="Follow us" />
            </div>
            <div className={`font-bold text-[#3A602D] ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>@{igHandle}</div>
          </div>
        </div>
      );

    case 'ig-terracotta-frame':
      return (
        <div className={base} style={{ backgroundColor: '#FBF5F1', color: '#3E2218' }}>
          <div className={`m-2 flex-1 border border-[#C67A5B]/50 flex flex-col justify-between ${compact ? 'p-2' : 'p-3.5'}`}>
            <div className="flex items-center justify-between uppercase tracking-widest opacity-60" style={{ fontSize: compact ? '3.3px' : '5.5px' }}>
              <span>{ctx.businessName}</span>
              <span>INSTAGRAM</span>
            </div>
            <div className={`font-serif font-semibold leading-none ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
              Stay
              <br />
              <span className="italic text-[#B8502C]">connected</span>
            </div>
            <div className="flex items-center gap-1.5 my-auto">
              <span className="text-[#B8502C] font-mono -rotate-90 whitespace-nowrap shrink-0" style={{ fontSize: compact ? '3.2px' : '5.5px', width: compact ? '6px' : '10px' }}>
                @{igHandle}
              </span>
              <div className="flex-1 bg-white p-1 border border-[#E5C9BC] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#933B1D" />
              </div>
            </div>
            <div className={`flex items-center justify-between uppercase tracking-wider opacity-70 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
              <span>SCAN TO FOLLOW</span>
              <span className="font-bold">@{igHandle}</span>
            </div>
          </div>
        </div>
      );

    case 'ig-pink-diary':
      return (
        <div className={base} style={{ background: 'linear-gradient(180deg, #FFE4EE 0%, #FFFFFF 50%, #FFD6E5 100%)', color: '#4A1830' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <Instagram size={compact ? 11 : 18} className="mx-auto text-[#E03E7E]" />
              <div className={`font-extrabold leading-tight mt-1 ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                Follow our
                <br />
                studio diary
              </div>
              <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>{subtext}</div>
            </div>
            <div className="w-[58%] aspect-square bg-white rounded-2xl p-1.5 border border-[#F9A8D4] shadow-xs flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#B8235E" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className={`px-2.5 py-0.5 rounded-full bg-[#E03E7E] text-white font-bold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                @{igHandle}
              </span>
              <span className={`opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</span>
            </div>
          </div>
        </div>
      );

    case 'ig-script-connect':
      return (
        <div className={base} style={{ backgroundColor: '#FAF5FF', color: '#2E1065' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>FOLLOW US ON INSTAGRAM</div>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Let’s Connect
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl p-1.5 border border-[#E9D5FF] flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink="#6D28D9" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <Instagram size={compact ? 9 : 14} className="text-[#C13584]" />
              <span className={`px-2.5 py-0.5 rounded-full bg-[#2E1065] text-white font-bold uppercase tracking-wider ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                @{igHandle}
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
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPinIcon size={compact ? 22 : 36} />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div>
              <div className={`font-extrabold leading-tight ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>Find us here</div>
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>{subtext}</div>
            </div>
            <QrBox ctx={ctx} widthPct={56} frame="corners" accent="#1A73E8" ink="#0F172A" />
            <div className="flex items-center gap-1 font-bold text-[#1A73E8]" style={{ fontSize: compact ? '4.2px' : '7.5px' }}>
              <Navigation size={compact ? 6 : 10} />
              <span>Directions on Google Maps</span>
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
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>Directions in one scan</div>
              <svg viewBox="0 0 120 34" className="w-full h-7 mt-1">
                <circle cx="16" cy="24" r="4" fill="#3B82F6" />
                <path d="M 20 24 Q 60 2 96 18" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="102" cy="18" r="5" fill="#EA4335" />
              </svg>
            </div>
            <div className="bg-white p-1.5 rounded-xl border border-[#FEE2E2] w-[58%] aspect-square flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#991B1B" />
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 font-bold text-[#DC2626]" style={{ fontSize: compact ? '4px' : '7px' }}>
                <MapPin size={compact ? 5 : 9} />
                <span>Open in Google Maps</span>
              </div>
              <div className={`font-bold uppercase tracking-wider mt-0.5 opacity-65 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    case 'map-little-town':
      return (
        <div className={base} style={{ backgroundColor: '#F3FBF7', color: '#0E241E' }}>
          <div className="relative h-[48%] w-full overflow-hidden">
            <MiniCityMapSvg theme="pastel" />
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPinIcon size={compact ? 22 : 36} color="#E11D48" heart />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="bg-white rounded-xl border-2 border-[#A7F3D0] p-1.5 w-[56%] aspect-square flex items-center justify-center -mt-4 relative z-10 shadow-sm">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#065F46" />
            </div>
            <div>
              <div className={`font-bold text-[#065F46] ${compact ? 'text-[6px]' : 'text-[10.5px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-65 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>Follow the map right to our door</div>
            </div>
          </div>
        </div>
      );

    case 'map-flagship-map':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between opacity-65" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                <span>{ctx.businessName}</span>
                <span>Google Maps</span>
              </div>
              <div className={`font-extrabold uppercase leading-[0.95] mt-1 ${compact ? 'text-[11px]' : 'text-[20px]'}`}>
                FIND US
                <br />
                <span className="text-[#1A73E8]">ON MAPS</span>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden border border-[#CBD5E1] h-[40%] flex items-center justify-center p-1.5">
              <div className="absolute inset-0 opacity-60"><MiniCityMapSvg /></div>
              <div className="relative z-10 w-[52%] aspect-square bg-white rounded-lg p-1 border border-[#94A3B8] shadow-sm flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0F172A" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-1">
              <div className={`font-semibold truncate ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{ctx.brand.address || ctx.businessName}</div>
              <span className={`px-2 py-0.5 rounded bg-[#1A73E8] text-white font-bold uppercase shrink-0 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>
                GET DIRECTIONS
              </span>
            </div>
          </div>
        </div>
      );

    case 'map-and-address':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#1F2937' }}>
          <div className="relative h-[50%] w-full overflow-hidden flex flex-col items-center justify-center p-2">
            <div className="absolute inset-0 opacity-85"><MiniCityMapSvg /></div>
            <div className="relative z-10 flex flex-col items-center">
              <div className={`font-bold text-[#1E3A8A] leading-none drop-shadow-2xs mb-1 ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                Find us on Maps
              </div>
              <div className="w-[54%] aspect-square bg-white rounded-xl p-1 border-2 border-[#FFFFFF] shadow-md flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
              </div>
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className={`uppercase tracking-widest font-bold text-[#DC2626] flex items-center gap-1 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
              <MapPin size={compact ? 6 : 10} /> GOOGLE MAPS
            </div>
            <div>
              <div className={`font-bold ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{ctx.brand.address || 'Save our pin for next time'}</div>
            </div>
            <div className={`font-bold text-[#1E3A8A] ${compact ? 'text-[6.5px]' : 'text-[11px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
              by {ctx.businessName}
            </div>
          </div>
        </div>
      );

    case 'map-dotted-route':
      return (
        <div className={base} style={{ backgroundColor: '#F9FAFB', color: '#111827' }}>
          <div className="relative h-[44%] w-full overflow-hidden flex items-center justify-center">
            <MiniCityMapSvg />
            <div className="relative z-10 w-[44%] aspect-square bg-white rounded-lg p-1 border border-[#D1D5DB] shadow-md flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111827" />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className={`font-extrabold leading-tight ${compact ? 'text-[9px]' : 'text-[16px]'}`}>Find us on Maps</div>
                <div className={`opacity-65 mt-0.5 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>{subtext}</div>
              </div>
              <MapPinIcon size={compact ? 18 : 28} />
            </div>
            <div className="flex items-center justify-between uppercase opacity-60 border-t border-[#E5E7EB] pt-1" style={{ fontSize: compact ? '3.3px' : '5.8px' }}>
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
            <div>
              <div className={`uppercase opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold uppercase tracking-tight mt-0.5 ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>VISIT OUR STUDIO</div>
              <div className={`uppercase tracking-widest opacity-60 ${compact ? 'text-[3.3px]' : 'text-[5.5px]'}`}>SCAN FOR DIRECTIONS</div>
            </div>
            <div className="relative w-[68%] aspect-square rounded-[26%] bg-[#134E4A] p-[10%] flex items-center justify-center shadow-sm">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                <MapPinIcon size={compact ? 14 : 22} color="#DC2626" />
              </div>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#134E4A" />
              </div>
            </div>
            <div>
              <div className={`font-bold ${compact ? 'text-[5.5px]' : 'text-[9.5px]'}`}>{ctx.businessName}</div>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#134E4A] text-white font-bold uppercase ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                OPEN GOOGLE MAPS
              </span>
            </div>
          </div>
        </div>
      );

    case 'map-signboard':
      return (
        <div className={base} style={{ backgroundColor: '#FFFDF5', color: '#1F2937' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>NEED DIRECTIONS? SAVE OUR PIN</div>
              <div className={`font-extrabold uppercase leading-none mt-0.5 ${compact ? 'text-[14px]' : 'text-[26px]'}`}>SCAN ME</div>
              <div className={`font-bold uppercase tracking-wider text-[#B45309] ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>TO FIND US ON GOOGLE MAPS</div>
            </div>
            <div className="w-[58%] aspect-square bg-white rounded-xl border-2 border-[#D97706] p-1.5 flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1F2937" />
            </div>
            <div className="w-full">
              <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{footer}</div>
              <div className={`font-extrabold uppercase tracking-wider mt-0.5 ${compact ? 'text-[6px]' : 'text-[10.5px]'}`}>{ctx.businessName}</div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
