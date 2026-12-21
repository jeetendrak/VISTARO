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
import {
  InstagramLogo,
  LogoOrText,
  MapPinIcon,
  MicroFooter,
  MiniCityMapSvg,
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
  wrapMovable,
} from '../shared';

export function renderSocialAndMaps(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, blocks, igHandle } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // ── INSTAGRAM FOLLOW (9) ────────────────────────────────────────
    case 'ig-insta-glow': {
      const bg = ctx.isDefaultTheme
        ? 'linear-gradient(155deg, #833AB4 0%, #C13584 40%, #FD1D1D 78%, #FCB045 100%)'
        : theme.isDark
          ? `linear-gradient(155deg, ${theme.bg} 0%, ${theme.surface} 100%)`
          : `linear-gradient(155deg, ${theme.accent} 0%, ${theme.qrInk} 100%)`;
      const glowLabel = pickLabel(ctx, 'FOLLOW');
      return (
        <div className={base} style={{ background: bg, color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <Instagram size={compact ? 14 : 24} strokeWidth={2.2} />
              {blocks.showBrand && (
                <div className={`uppercase tracking-widest opacity-85 mt-0.5 truncate max-w-full ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-extrabold leading-tight mt-0.5 break-words ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                {pickHeadline(ctx, 'Follow us on Instagram')}
              </div>
              {glowLabel.trim().length > 0 &&
                wrapMovable(
                  ctx,
                  'label',
                  <span
                    className={`mt-1 inline-flex items-center px-2 py-0.5 rounded-full bg-white/22 backdrop-blur-[1px] border border-white/30 font-bold uppercase tracking-widest leading-none ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}
                  >
                    {glowLabel}
                  </span>,
                )}
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-md w-[64%] aspect-square flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#C13584' : theme.accent} />
            </div>
            <div className="bg-white text-[#111816] rounded-xl px-2.5 py-1.5 w-full flex flex-col items-center gap-0.5">
              {(blocks.showShortLink || ctx.hasCustomFooter) && (
                <span className={`font-bold truncate max-w-full ${compact ? 'text-[5.2px]' : 'text-[9.2px]'}`}>
                  {pickFooter(ctx, `@${igHandle}`)}
                </span>
              )}
              {blocks.showContacts && (
                <div className="flex items-center gap-1.5 text-[#E1306C]">
                  <Heart size={compact ? 5.5 : 9} fill="#E1306C" />
                  <MessageCircle size={compact ? 5.5 : 9} />
                  <Send size={compact ? 5.5 : 9} />
                  <Bookmark size={compact ? 5.5 : 9} />
                </div>
              )}
              <span className={`opacity-60 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Tag us in your posts')}
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'ig-profile-card': {
      const bg = tBg(ctx, '#FFF5F9');
      const ink = tInk(ctx, '#1F1223');
      const accent = tAccent(ctx, '#C13584');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full`}>
            <div className="w-full bg-white text-[#1F1223] rounded-[12px] border-[1.75px] border-[#111816] p-1.5 shadow-xs flex flex-col gap-1">
              <div className="w-5 h-[2px] rounded-full bg-[#CBD5E1] mx-auto" />
              {blocks.showShortLink && (
                <div className={`text-center font-bold truncate ${compact ? 'text-[4px]' : 'text-[7px]'}`}>
                  @{igHandle}
                </div>
              )}
              <div className="flex items-center justify-between gap-1">
                {blocks.showBrand && (
                  <div className={`rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[1.5px] shrink-0 ${compact ? 'w-5.5 h-5.5' : 'w-9 h-9'}`}>
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold overflow-hidden" style={{ color: accent, fontSize: compact ? '3.5px' : '6px' }}>
                      <LogoOrText ctx={ctx} fallback="Logo" />
                    </div>
                  </div>
                )}
                <span className="flex-1 bg-[#1D9BF0] text-white text-center font-bold rounded py-[2px] truncate" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                  {ctx.hasCustomHeadline ? ctx.headline : pickLabel(ctx, 'Follow')}
                </span>
                <span className="flex-1 bg-[#F1F5F9] text-[#0F172A] text-center font-bold rounded py-[2px]" style={{ fontSize: compact ? '3.4px' : '6px' }}>
                  Message
                </span>
              </div>
              {blocks.showBrand && (
                <div className={`font-semibold opacity-75 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              {blocks.showContacts && (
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
              )}
            </div>

            <div className="flex flex-col items-center gap-0.5 w-full">
              <div className="w-[50%] aspect-square rounded-lg border-[1.5px] bg-white p-1 flex items-center justify-center" style={{ borderColor: accent }}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#9B1F67' : theme.qrInk} />
              </div>
              <div className={`text-center font-bold break-words ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`} style={{ color: accent }}>
                {pickSubtext(ctx, 'Scan to follow us')}
              </div>
              {ctx.hasCustomFooter && (
                <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'ig-polaroid': {
      const bg = tBg(ctx, '#FDF2F8');
      const accent = tAccent(ctx, '#B8336A');
      const backing = tSurface(ctx, '#F9D0DF');
      const ink = tInk(ctx, '#4A1D33');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <Heart size={compact ? 9 : 14} className="absolute top-6 right-2 opacity-60 pointer-events-none" style={{ color: accent }} strokeWidth={1.6} />
          <Heart size={compact ? 8 : 12} className="absolute bottom-9 left-2 opacity-60 pointer-events-none" style={{ color: accent }} strokeWidth={1.6} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className={`font-bold leading-tight break-words max-w-full ${compact ? 'text-[10.5px]' : 'text-[19px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
              {pickHeadline(ctx, 'Follow our story')}
            </div>
            <div className="relative w-[74%] my-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-[2px] rotate-6 scale-[1.03]" style={{ backgroundColor: backing }} />
              <div className="relative bg-white p-2 pb-3.5 shadow-md border border-[#F3E8EE] w-full -rotate-2 flex flex-col items-center">
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2.5 rounded-[1px] rotate-2 opacity-55" style={{ backgroundColor: accent }} />
                <div className="w-full aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#831843' : theme.qrInk} />
                </div>
                {blocks.showShortLink && (
                  <div className={`font-bold mt-1 truncate max-w-full ${compact ? 'text-[5.8px]' : 'text-[10.5px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
                    @{igHandle}
                  </div>
                )}
              </div>
            </div>
            <div className="max-w-full">
              <div className={`opacity-70 break-words ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                {pickSubtext(ctx, 'Tag us & share the love')}
              </div>
              {blocks.showBrand && (
                <div className={`font-bold uppercase tracking-wider mt-0.5 truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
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

    case 'ig-instagram-post': {
      const bg = tBg(ctx, '#FFFDF8');
      const ink = tInk(ctx, '#18181B');
      const accent = tAccent(ctx, '#E1306C');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                {pickHeadline(ctx, (<>Double tap<br /><span style={{ color: accent }}>in real life</span></>))}
              </div>
            </div>
            <div className="bg-white text-[#18181B] rounded-xl border border-[#E4E4E7] p-1.5 shadow-xs flex flex-col gap-1 my-auto">
              <div className="flex items-center justify-between gap-1">
                {blocks.showBrand ? (
                  <div className="flex items-center gap-1 min-w-0">
                    <span className={`rounded-full bg-[#FCE7F3] text-[#BE185D] font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-3.5 h-3.5 text-[2.8px]' : 'w-5 h-5 text-[4.5px]'}`}>
                      <LogoOrText ctx={ctx} fallback="Logo" imgClassName="w-full h-full object-contain" />
                    </span>
                    <span className={`font-bold truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                      {ctx.businessName}
                    </span>
                  </div>
                ) : <span />}
                <InstagramLogo size={compact ? 7.5 : 12} />
              </div>
              <div className="w-[74%] mx-auto aspect-square bg-[#FDF2F8] rounded-md p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#18181B" />
              </div>
              {blocks.showContacts && (
                <div className="flex items-center justify-between text-[#18181B]">
                  <div className="flex items-center gap-1">
                    <Heart size={compact ? 5.5 : 9.5} fill="#EF4444" color="#EF4444" />
                    <MessageCircle size={compact ? 5.5 : 9.5} />
                    <Send size={compact ? 5.5 : 9.5} />
                  </div>
                  <Bookmark size={compact ? 5.5 : 9.5} />
                </div>
              )}
              {blocks.showShortLink && (
                <div className={`font-bold truncate ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>@{igHandle}</div>
              )}
            </div>
            <div>
              {ctx.hasCustomSubtext && (
                <div className={`text-center opacity-65 truncate ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
              )}
              <div className={`text-center uppercase tracking-widest opacity-55 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickFooter(ctx, 'TAG US IN STORIES')}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'ig-editorial-spine': {
      const bg = tBg(ctx, '#F4F6FF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#254EDB');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="flex h-full w-full">
            <div className="w-[10%] h-full bg-[#0F172A] text-white flex flex-col items-center justify-between py-2 shrink-0">
              <span className="flex-1 flex items-center justify-center">
                <span className="-rotate-90 whitespace-nowrap uppercase tracking-[0.2em] font-bold" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                  FOLLOW · TAG · SHARE
                </span>
              </span>
              <span className={`shrink-0 ${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'}`} style={{ backgroundColor: accent }} />
            </div>
            <div className={`flex-1 flex flex-col justify-between ${pad}`}>
              <div className="flex items-start justify-between gap-1">
                <div className="min-w-0">
                  {blocks.showBrand && (
                    <div className={`uppercase opacity-55 truncate ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>
                      {ctx.businessName}
                    </div>
                  )}
                  <div className={`font-extrabold leading-[0.95] mt-0.5 break-words ${compact ? 'text-[10.5px]' : 'text-[19px]'}`}>
                    {pickHeadline(ctx, (<>FOLLOW<br /><span style={{ color: accent }}>OUR STORY</span></>))}
                  </div>
                </div>
                <InstagramLogo size={compact ? 11 : 17} />
              </div>
              <div className="relative w-[68%] mx-auto aspect-square">
                <div className="absolute inset-0 translate-x-[3px] translate-y-[3px] bg-[#0F172A] rounded-md" />
                <div className="relative w-full h-full bg-white rounded-md border-[1.5px] border-[#0F172A] p-1 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#1D3FA8' : theme.qrInk} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-1">
                  {blocks.showShortLink ? (
                    <span className={`font-bold truncate ${compact ? 'text-[4px]' : 'text-[7.2px]'}`}>@{igHandle}</span>
                  ) : <span />}
                  <span className={`px-1.5 py-0.5 rounded text-white font-bold uppercase shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`} style={{ backgroundColor: ctx.isDefaultTheme ? '#0F172A' : accent }}>
                    {pickLabel(ctx, 'SCAN NOW')}
                  </span>
                </div>
                {ctx.hasCustomSubtext && (
                  <div className={`opacity-65 truncate mt-0.5 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
                )}
                {ctx.hasCustomFooter && (
                  <div className={`opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
                )}
                <MicroFooter compact={compact} />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'ig-snap-and-tag': {
      const bg = tBg(ctx, '#F5F7F0');
      const hill = tSurface(ctx, '#DCE6D0');
      const accent = tAccent(ctx, '#2E4D24');
      const ink = tInk(ctx, '#1B2E1E');
      const rose = ctx.isDefaultTheme ? '#BE3D5E' : accent;
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -bottom-8 -left-6 w-32 h-24 rounded-full pointer-events-none" style={{ backgroundColor: hill }} />
          <div className="absolute -bottom-6 -right-8 w-28 h-24 rounded-full opacity-85 pointer-events-none" style={{ backgroundColor: hill }} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="flex flex-col items-center max-w-full">
              {blocks.showBrand && (
                <span className={`px-2 py-[1px] rounded-full font-bold uppercase tracking-wider truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: hill, color: accent }}>
                  {ctx.businessName}
                </span>
              )}
              <div className={`font-serif font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[10.5px]' : 'text-[19.5px]'}`} style={{ fontFamily: 'var(--font-serif)', color: accent }}>
                {pickHeadline(ctx, (<>Snap, share<br /><span className="italic font-normal" style={{ color: rose }}>&amp; tag us!</span></>))}
              </div>
            </div>
            <div className="relative w-[62%] aspect-square bg-white rounded-xl border border-[#CBD5BE] p-1.5 shadow-xs flex items-center justify-center">
              <span className={`absolute -top-2 -right-2 px-1.5 py-[2px] rounded-full bg-[#E1306C] text-white font-bold shadow-xs flex items-center gap-0.5 z-10 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>
                <Heart size={compact ? 4 : 6.5} fill="#FFFFFF" color="#FFFFFF" />
                {pickLabel(ctx, 'Follow us')}
              </span>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
              <span className="absolute -bottom-1.5 -right-1.5 bg-white rounded-full p-0.5 shadow-2xs z-10">
                <InstagramLogo size={compact ? 7.5 : 12} />
              </span>
            </div>
            <div className="max-w-full">
              {blocks.showShortLink && (
                <div className={`font-bold truncate ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`} style={{ color: accent }}>
                  @{igHandle}
                </div>
              )}
              <div className={`uppercase tracking-widest opacity-55 break-words ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                {pickFooter(ctx, 'POINT CAMERA TO SCAN')}
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'ig-terracotta-frame': {
      const bg = tBg(ctx, '#FBF5F1');
      const ink = tInk(ctx, '#3E2218');
      const accent = tAccent(ctx, '#B8502C');
      const corner = tSurface(ctx, '#F5D9CD');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full opacity-75 pointer-events-none" style={{ backgroundColor: corner }} />
          <div className="m-1.5 flex-1 border border-[#3E2218]/40 flex flex-col relative z-10">
            <div className="flex items-center justify-between border-b border-[#3E2218]/30 px-1.5 py-1">
              <InstagramLogo size={compact ? 8 : 13} />
              <span className="uppercase tracking-widest opacity-70 truncate mx-1" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
              <span className="uppercase font-bold opacity-60 shrink-0" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                {pickLabel(ctx, 'INSTAGRAM')}
              </span>
            </div>
            <div className="flex-1 flex min-h-0">
              <div className="w-[12%] border-r border-[#3E2218]/30 flex flex-col items-center justify-between py-1 shrink-0">
                <span className="flex-1 flex items-center justify-center">
                  {blocks.showShortLink && (
                    <span className="-rotate-90 whitespace-nowrap font-mono font-bold" style={{ color: accent, fontSize: compact ? '2.8px' : '5px' }}>
                      @{igHandle}
                    </span>
                  )}
                </span>
                <span className="font-extrabold border-t border-[#3E2218]/30 w-full text-center pt-0.5" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                  IG
                </span>
              </div>
              <div className={`flex-1 flex flex-col justify-between ${compact ? 'p-1.5' : 'p-2.5'}`}>
                <div className={`font-serif font-semibold leading-none break-words ${compact ? 'text-[10.5px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {pickHeadline(ctx, (<>Stay<br /><span className="italic" style={{ color: accent }}>connected</span></>))}
                </div>
                <div className="w-[74%] mx-auto bg-white p-1 border border-[#E5C9BC] aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#933B1D' : theme.qrInk} />
                </div>
                <div className="flex items-center justify-between uppercase tracking-wider opacity-75 gap-1" style={{ fontSize: compact ? '2.9px' : '5.2px' }}>
                  <span className="truncate">{pickFooter(ctx, 'SCAN TO FOLLOW')}</span>
                  {blocks.showShortLink && <span className="font-bold shrink-0">@{igHandle}</span>}
                </div>
                {ctx.hasCustomSubtext && (
                  <div className={`opacity-65 truncate mt-0.5 ${compact ? 'text-[2.6px]' : 'text-[4.6px]'}`}>{ctx.subtext}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'ig-pink-diary': {
      const bg = ctx.isDefaultTheme
        ? 'linear-gradient(180deg, #FFE4EE 0%, #FFFFFF 50%, #FFD6E5 100%)'
        : `linear-gradient(180deg, ${theme.surface} 0%, ${theme.bg} 50%, ${theme.accentSoft} 100%)`;
      const accent = tAccent(ctx, '#E03E7E');
      const ink = tInk(ctx, '#4A1830');
      return (
        <div className={base} style={{ background: bg, color: ink }}>
          <span className="absolute top-3 left-2.5 opacity-60 pointer-events-none" style={{ color: accent, fontSize: compact ? '7px' : '11px' }}>✦</span>
          <span className="absolute bottom-10 right-2.5 opacity-60 pointer-events-none" style={{ color: accent, fontSize: compact ? '7px' : '11px' }}>✦</span>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className="max-w-full">
              <InstagramLogo size={compact ? 12 : 20} className="mx-auto" />
              <div className={`font-extrabold leading-tight mt-1 break-words ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                {pickHeadline(ctx, (<>Follow our<br />studio diary</>))}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, ctx.subtext)}
              </div>
            </div>
            <div className="flex flex-col items-center w-full">
              <div className="w-[58%] aspect-square bg-white rounded-xl p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="corners" accent={accent} ink={ctx.isDefaultTheme ? '#B8235E' : theme.qrInk} />
              </div>
              {blocks.showShortLink && (
                <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full text-white font-bold z-10 shadow-2xs truncate max-w-[90%] ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ backgroundColor: accent }}>
                  @{igHandle}
                </span>
              )}
            </div>
            <div className="max-w-full">
              {blocks.showBrand && (
                <span className={`opacity-65 font-semibold truncate block ${compact ? 'text-[3.6px]' : 'text-[6.4px]'}`}>
                  {ctx.businessName}
                </span>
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

    case 'ig-script-connect': {
      const bg = tBg(ctx, '#FAF5FF');
      const ink = tInk(ctx, '#2E1065');
      const accent = tAccent(ctx, '#6D28D9');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="max-w-full">
              <div className={`uppercase tracking-[0.16em] opacity-55 break-words ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                {pickSubtext(ctx, 'FOLLOW US ON INSTAGRAM')}
              </div>
              <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[12px]' : 'text-[23px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {pickHeadline(ctx, 'Let’s Connect')}
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl p-1.5 border border-[#E9D5FF] flex items-center justify-center shadow-2xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" pattern="dots" ink={accent} />
            </div>
            <div className="flex flex-col items-center gap-0.5 max-w-full">
              <InstagramLogo size={compact ? 10 : 15} />
              {blocks.showBrand && (
                <div className={`font-bold uppercase tracking-wider truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`uppercase tracking-wider opacity-55 ${compact ? 'text-[2.6px]' : 'text-[4.8px]'}`}>
                BEHIND THE SCENES · NEW WORK
              </div>
              {blocks.showShortLink && (
                <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider truncate max-w-full ${compact ? 'text-[3.4px]' : 'text-[6px]'}`} style={{ backgroundColor: ctx.isDefaultTheme ? '#111816' : accent, color: tBandText(ctx, '#FFFFFF') }}>
                  {ctx.hasCustomFooter ? ctx.footer : `@${igHandle.toUpperCase()}`}
                </span>
              )}
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );
    }

    // ── GOOGLE MAPS LOCATION (8) ────────────────────────────────────
    case 'map-city-map': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#1A73E8');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="relative h-[44%] w-full overflow-hidden">
            <MiniCityMapSvg />
            <div className="absolute top-[42%] -left-4 -right-4 h-2 bg-[#FEF08A] -rotate-12 pointer-events-none" style={{ opacity: 0.9 }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPinIcon size={compact ? 22 : 36} />
            </div>
          </div>
          <div className="relative -mt-3 mx-2 flex-1 rounded-t-2xl px-2 pt-2 pb-1 flex flex-col items-center justify-between text-center shadow-xs" style={{ backgroundColor: bg }}>
            <div className="max-w-full">
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                {pickHeadline(ctx, 'Find us here')}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6.2px]'}`}>
                {pickSubtext(ctx, 'Save us for next time or share with a friend.')}
              </div>
            </div>
            <div className="w-[62%] aspect-square rounded-lg border-[1.5px] p-1 bg-white flex items-center justify-center" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
            </div>
            <div className="w-full">
              <div className="flex items-center justify-center gap-1 font-bold" style={{ color: accent, fontSize: compact ? '3.8px' : '7px' }}>
                <MapPinIcon size={compact ? 7 : 11} />
                <span className="truncate">{pickFooter(ctx, 'Directions on Google Maps')}</span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'map-route-line': {
      const bg = tBg(ctx, '#FFF9F8');
      const ink = tInk(ctx, '#1F2937');
      const accent = tAccent(ctx, '#DC2626');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`font-serif font-bold leading-tight break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, 'Come find us')}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                {pickSubtext(ctx, 'Directions in one scan')}
              </div>
              <svg viewBox="0 0 120 38" className="w-full h-8 mt-0.5">
                <circle cx="16" cy="24" r="4" fill="#3B82F6" />
                <text x="16" y="35" textAnchor="middle" fill="#3B82F6" fontSize="6.5" fontWeight="700">YOU</text>
                <path d="M 20 24 Q 58 2 96 18" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="102" cy="18" r="5" fill="#EA4335" />
              </svg>
            </div>
            <QrBox ctx={ctx} widthPct={58} frame="corners" accent={ink} ink={ink} />
            <div className="max-w-full">
              <div className="flex items-center justify-center gap-1 font-bold" style={{ color: accent, fontSize: compact ? '3.8px' : '6.8px' }}>
                <MapPinIcon size={compact ? 7 : 11} />
                <span className="truncate">{pickFooter(ctx, 'Open in Google Maps')}</span>
              </div>
              {blocks.showBrand && (
                <div className={`font-bold uppercase tracking-wider mt-0.5 opacity-65 truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'map-little-town': {
      const bg = tBg(ctx, '#F3FBF7');
      const circle = tSurface(ctx, '#D1F2E2');
      const accent = tAccent(ctx, '#065F46');
      const ink = tInk(ctx, '#0E241E');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="relative w-[82%] aspect-square max-h-[44%] rounded-full overflow-hidden flex items-center justify-center shrink-0" style={{ backgroundColor: circle }}>
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-white" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2 bg-white" />
              <svg viewBox="0 0 24 24" className={`absolute top-2 left-2.5 ${compact ? 'w-3.5 h-3.5' : 'w-5.5 h-5.5'}`}>
                <polygon points="12,3 2,11 22,11" fill="#F97316" />
                <rect x="5" y="11" width="14" height="10" fill="#FFFFFF" />
                <rect x="10" y="15" width="4" height="6" fill="#0F766E" />
              </svg>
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
            <div className="max-w-full">
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`} style={{ color: accent }}>
                {pickHeadline(ctx, 'Come say hi!')}
              </div>
              <div className={`opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, 'Tap for directions')}
              </div>
            </div>
            <div className="bg-white rounded-xl border-[1.5px] p-1 w-[54%] aspect-square flex items-center justify-center shadow-2xs" style={{ borderColor: accent }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
            </div>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-bold truncate ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`} style={{ color: accent }}>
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

    case 'map-flagship-map': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#1A73E8');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between gap-1">
                <span className="uppercase opacity-60 truncate" style={{ fontSize: compact ? '3px' : '5.5px' }}>
                  {blocks.showBrand ? ctx.businessName : ''}
                </span>
                <span className="px-1.5 py-[1px] rounded-full border font-bold shrink-0" style={{ backgroundColor: tSoft(ctx, '#EFF6FF'), borderColor: `${accent}55`, color: accent, fontSize: compact ? '2.8px' : '5px' }}>
                  Google Maps
                </span>
              </div>
              <div className={`font-extrabold uppercase leading-[0.95] mt-1 break-words ${compact ? 'text-[11px]' : 'text-[20px]'}`}>
                {pickHeadline(ctx, (<>FIND US<br /><span style={{ color: accent }}>ON MAPS</span></>))}
              </div>
            </div>
            <div className="relative flex items-center justify-center my-auto">
              <svg viewBox="0 0 120 70" className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 4 56 Q 35 12 116 26" fill="none" stroke={ctx.isDefaultTheme ? '#93C5FD' : `${accent}66`} strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
              <div className="relative w-[62%] aspect-square bg-white rounded-lg p-1 border-[1.5px] shadow-xs flex items-center justify-center" style={{ borderColor: ink }}>
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs border border-[#E2E8F0]">
                  <MapPinIcon size={compact ? 11 : 17} color="#EA4335" />
                </span>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
              </div>
            </div>
            <div className="border-t border-dashed border-[#CBD5E1] pt-1">
              <div className="flex items-center justify-between gap-1">
                <div className="min-w-0 leading-tight">
                  <div className="uppercase opacity-50 font-bold" style={{ fontSize: compact ? '2.5px' : '4.5px' }}>STORE LOCATION</div>
                  <div className={`font-bold truncate ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}>
                    {blocks.showContacts ? (ctx.brand.address || ctx.businessName) : ctx.businessName}
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-white font-bold uppercase shrink-0 ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                  {pickLabel(ctx, 'GET DIRECTIONS')}
                </span>
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 truncate mt-0.5 ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.subtext}</div>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate ${compact ? 'text-[2.6px]' : 'text-[4.8px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'map-and-address': {
      const bg = tBg(ctx, '#FAF5EC');
      const ink = tInk(ctx, '#1F2937');
      const accent = tAccent(ctx, '#1E3A8A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="relative h-[58%] w-full overflow-hidden flex flex-col items-center justify-between p-2">
            <div className="absolute inset-0 opacity-85"><MiniCityMapSvg /></div>
            <svg viewBox="0 0 120 80" className="absolute inset-0 w-full h-full pointer-events-none">
              <path d="M 8 72 Q 36 30 62 34 T 112 18" fill="none" stroke="#EF4444" strokeWidth="1.6" strokeDasharray="3 3" />
            </svg>
            <div className="relative z-10 w-full flex items-center justify-between gap-1">
              <span className="px-1.5 py-[1px] rounded-full bg-white/95 text-[#111816] font-bold truncate" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                {blocks.showBrand ? ctx.businessName : ''}
              </span>
              <span className="px-1.5 py-[1px] rounded-full bg-white/95 font-bold text-[#DC2626] shrink-0" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                Google Maps
              </span>
            </div>
            <div className={`relative z-10 font-bold leading-none drop-shadow-2xs break-words max-w-full text-center ${compact ? 'text-[9.5px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
              {pickHeadline(ctx, 'Find us on Maps')}
            </div>
            <div className="relative z-10 w-[52%] aspect-square bg-white rounded-xl p-1 border-2 border-white shadow-md flex items-center justify-center">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                <MapPinIcon size={compact ? 11 : 17} color="#EA4335" />
              </span>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
            </div>
          </div>
          <div className={`${pad} pt-1 flex-1 flex flex-col items-center justify-between text-center`}>
            <div className={`uppercase tracking-widest font-bold opacity-65 break-words ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
              {pickSubtext(ctx, 'SCAN FOR LIVE DIRECTIONS')}
            </div>
            <div className={`uppercase tracking-widest font-bold text-[#DC2626] flex items-center gap-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
              <MapPin size={compact ? 5.5 : 9} /> GOOGLE MAPS
            </div>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-bold truncate ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              )}
              {blocks.showContacts && (
                <div className={`opacity-65 truncate max-w-full ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                  {pickFooter(ctx, ctx.brand.address || 'Save our pin for your next visit')}
                </div>
              )}
            </div>
            {blocks.showBrand && (
              <div className={`font-bold truncate max-w-full ${compact ? 'text-[6px]' : 'text-[10.5px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
                by {ctx.businessName}
              </div>
            )}
          </div>
        </div>
      );
    }

    case 'map-dotted-route': {
      const bg = tBg(ctx, '#F9FAFB');
      const ink = tInk(ctx, '#111827');
      const topBg = tSurface(ctx, '#EBF2EC');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div
            className="relative h-[50%] w-full overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: topBg,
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
              <circle cx="10" cy="18" r="3" fill={ink} />
              <path d="M 13 18 Q 56 2 98 14" fill="none" stroke={tAccent(ctx, '#15803D')} strokeWidth="1.6" strokeDasharray="3 3" />
              <circle cx="104" cy="14" r="4.5" fill="#EA4335" />
            </svg>
            <div>
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[8.8px]' : 'text-[15.5px]'}`}>
                {pickHeadline(ctx, 'Find us on Maps')}
              </div>
              <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, ctx.subtext)}
              </div>
            </div>
            <div className="flex items-center justify-between uppercase opacity-60 border-t border-[#E5E7EB] pt-1 gap-1" style={{ fontSize: compact ? '3px' : '5.4px' }}>
              <span className="truncate">{blocks.showBrand ? ctx.businessName : ''}</span>
              <span className="font-bold shrink-0">{pickFooter(ctx, 'DIRECTIONS & PARKING')}</span>
            </div>
          </div>
        </div>
      );
    }

    case 'map-green-squircle-pin': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0E291F');
      const accent = tAccent(ctx, '#134E4A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex items-center justify-between gap-1">
              {blocks.showBrand ? (
                <div className="flex items-center gap-1 min-w-0">
                  <span className={`rounded-[3px] text-white font-extrabold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-3.5 h-3.5 text-[4.5px]' : 'w-5 h-5 text-[7px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                    <LogoOrText ctx={ctx} fallback={(ctx.businessName || 'L')[0]} imgClassName="w-full h-full object-contain bg-white" />
                  </span>
                  <span className={`uppercase font-bold opacity-70 truncate ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>
                    {ctx.businessName}
                  </span>
                </div>
              ) : <span />}
              <span className="px-1.5 py-[1px] rounded-full bg-[#FEF2F2] text-[#DC2626] font-bold shrink-0" style={{ fontSize: compact ? '2.6px' : '4.8px' }}>
                Google Maps
              </span>
            </div>
            <div className="max-w-full">
              <div className={`font-extrabold uppercase tracking-tight break-words ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                {pickHeadline(ctx, 'VISIT OUR STUDIO')}
              </div>
              <div className={`uppercase tracking-widest opacity-60 break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {pickSubtext(ctx, 'SCAN FOR DIRECTIONS')}
              </div>
            </div>
            <div className="relative w-[68%] aspect-square rounded-[26%] p-[10%] flex items-center justify-center shadow-sm" style={{ backgroundColor: accent }}>
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white p-[2px] shadow-xs">
                <MapPinIcon size={compact ? 12 : 19} color="#DC2626" />
              </div>
              <div className="w-full h-full bg-white rounded-lg p-1 flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
              </div>
            </div>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-bold truncate ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              )}
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full font-bold uppercase truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`} style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
                {pickFooter(ctx, 'OPEN IN GOOGLE MAPS')}
              </span>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'map-signboard': {
      const bg = tBg(ctx, '#FFFDF5');
      const ink = tInk(ctx, '#1F2937');
      const accent = tAccent(ctx, '#B45309');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center max-w-full">
              <MapPinIcon size={compact ? 14 : 22} color="#EA4335" />
              <div className={`uppercase opacity-55 mt-0.5 break-words ${compact ? 'text-[2.9px]' : 'text-[5.2px]'}`}>
                {pickSubtext(ctx, 'NEED DIRECTIONS? SAVE OUR PIN')}
              </div>
              <div className={`font-extrabold uppercase leading-none mt-0.5 break-words ${compact ? 'text-[14px]' : 'text-[26px]'}`}>
                {pickHeadline(ctx, 'SCAN ME')}
              </div>
              <div className={`font-bold uppercase tracking-wider ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`} style={{ color: accent }}>
                TO FIND US ON GOOGLE MAPS
              </div>
            </div>
            <div className="w-[56%] aspect-square bg-white rounded-xl border border-[#E5E7EB] p-1.5 flex items-center justify-center shadow-xs">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
            </div>
            <div className="w-full">
              <div className={`border-y border-[#E5E7EB] py-0.5 flex items-center justify-around opacity-70 font-semibold ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>
                <span className="flex items-center gap-0.5"><Navigation size={compact ? 4 : 6.5} />Turn-by-turn</span>
                <span>Save our pin</span>
                <span>Opens in Maps</span>
              </div>
              {blocks.showBrand && (
                <div className={`font-serif font-extrabold uppercase tracking-wider mt-1 truncate ${compact ? 'text-[5.5px]' : 'text-[10px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`opacity-55 break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {pickFooter(ctx, 'See you soon')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
