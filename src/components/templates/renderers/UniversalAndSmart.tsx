import React from 'react';
import {
  Star,
  Heart,
  Phone,
  Globe,
  Mail,
  QrCode,
  ArrowDownLeft,
  ArrowUpLeft,
} from 'lucide-react';
import {
  BrandText,
  EmvChip,
  FiveBrandRow,
  FloralBotanicalBand,
  getDestIcon,
  GoogleG,
  InstagramLogo,
  LogoOrText,
  MapPinIcon,
  MicroFooter,
  NfcBadge,
  pickFooter,
  pickHeadline,
  pickLabel,
  pickSubtext,
  QrBox,
  RendererCtx,
  SparkleBadge,
  StarCircleBadge,
  StarRow,
  tAccent,
  tBandText,
  tBg,
  tInk,
  tSoft,
  tSurface,
  WhatsAppLogo,
} from '../shared';

interface UniCopy {
  top: string;
  accent: string;
  sub: string;
  badgeLabel: string;
  archCaps: string;
  minimalSub: string;
  minimalCta: string;
  valueText: string;
  boldSub: string;
}

function getUniversalCopy(ctx: RendererCtx): UniCopy {
  const shortUrl = ctx.brand.website
    ? ctx.brand.website.replace(/^https?:\/\//, '')
    : 'vistaro.app/your-shop';

  switch (ctx.destination) {
    case 'smart':
      return {
        top: 'Scan to collect',
        accent: 'stamps & rewards',
        sub: 'One scan: stamp card, reviews, Instagram and more.',
        badgeLabel: 'Shop page',
        archCaps: 'SCAN US',
        minimalSub: 'SCAN TO CONNECT',
        minimalCta: 'SCAN TO CONNECT',
        valueText: shortUrl,
        boldSub: 'Quick, easy, no typing needed.',
      };
    case 'upi':
      return {
        top: 'Scan & pay with',
        accent: 'any UPI app',
        sub: 'GPay · PhonePe · Paytm · BHIM',
        badgeLabel: 'UPI',
        archCaps: 'PAY HERE',
        minimalSub: 'SCAN & PAY WITH ANY UPI APP',
        minimalCta: 'SCAN TO PAY',
        valueText: ctx.upiId,
        boldSub: 'GPay · PhonePe · Paytm · BHIM',
      };
    case 'review':
      return {
        top: 'Leave us a review',
        accent: 'on Google',
        sub: 'It takes 30 seconds and helps us a lot.',
        badgeLabel: 'Google',
        archCaps: 'REVIEW US',
        minimalSub: 'LOVED IT? LEAVE US A GOOGLE REVIEW',
        minimalCta: 'SCAN TO REVIEW US',
        valueText: 'Google Reviews',
        boldSub: 'It takes 30 seconds and helps us a lot.',
      };
    case 'instagram':
      return {
        top: 'Follow us on',
        accent: 'Instagram',
        sub: 'New posts, offers and behind the scenes.',
        badgeLabel: 'Instagram',
        archCaps: 'FOLLOW US',
        minimalSub: 'FOLLOW US ON INSTAGRAM',
        minimalCta: 'SCAN TO FOLLOW US',
        valueText: `@${ctx.igHandle}`,
        boldSub: 'New posts, offers and behind the scenes.',
      };
    case 'maps':
      return {
        top: 'Find us on',
        accent: 'Google Maps',
        sub: 'Save us for next time or share with a friend.',
        badgeLabel: 'Google Maps',
        archCaps: 'FIND US',
        minimalSub: 'FIND US ON GOOGLE MAPS',
        minimalCta: 'SCAN TO FIND US',
        valueText: 'Directions on Google Maps',
        boldSub: 'Save us for next time or share with a friend.',
      };
    case 'whatsapp':
      return {
        top: 'Order or ask us',
        accent: 'on WhatsApp',
        sub: 'Scan to start a chat. We reply fast.',
        badgeLabel: 'WhatsApp',
        archCaps: 'WHATSAPP US',
        minimalSub: 'ORDER OR ASK US ON WHATSAPP',
        minimalCta: 'SCAN TO CHAT WITH US',
        valueText: ctx.waPhone,
        boldSub: 'Scan to start a chat. We reply fast.',
      };
    case 'wifi':
      return {
        top: 'Free WiFi for',
        accent: 'our guests',
        sub: 'Scan with your camera to connect. No typing.',
        badgeLabel: 'Free WiFi',
        archCaps: 'FREE WIFI',
        minimalSub: 'FREE WIFI FOR OUR GUESTS',
        minimalCta: 'SCAN TO GET WIFI',
        valueText: `Network: ${ctx.wifiSsid}`,
        boldSub: 'Scan with your camera to connect. No typing.',
      };
    default:
      return {
        top: 'Scan to see',
        accent: 'our menu',
        sub: 'Opens on your phone. No app needed.',
        badgeLabel: 'Website',
        archCaps: 'VISIT US',
        minimalSub: 'SCAN TO SEE OUR MENU',
        minimalCta: 'SCAN TO VISIT US',
        valueText: ctx.websiteText || 'example.com',
        boldSub: 'Opens on your phone. No app needed.',
      };
  }
}

function renderUniBrandBadge(ctx: RendererCtx, size: number) {
  switch (ctx.destination) {
    case 'smart':
      return <SparkleBadge size={size} bg={tAccent(ctx, '#111816')} fg={tBandText(ctx, '#FFFFFF')} />;
    case 'review':
      return <GoogleG size={size} />;
    case 'instagram':
      return <InstagramLogo size={size} />;
    case 'whatsapp':
      return <WhatsAppLogo size={size} />;
    case 'maps':
      return <MapPinIcon size={size} />;
    default:
      return (
        <span
          className="rounded-full inline-flex items-center justify-center text-white shrink-0"
          style={{ width: size, height: size, backgroundColor: tAccent(ctx, '#111816') }}
        >
          {getDestIcon(ctx.destination, Math.round(size * 0.56))}
        </span>
      );
  }
}

function renderUniSmallIcon(ctx: RendererCtx, size: number, fallbackBg = '#7A6142') {
  switch (ctx.destination) {
    case 'review':
      return <GoogleG size={size} />;
    case 'instagram':
      return <InstagramLogo size={size} />;
    case 'whatsapp':
      return <WhatsAppLogo size={size} />;
    case 'maps':
      return <MapPinIcon size={size} />;
    case 'smart':
      return <SparkleBadge size={size} bg={fallbackBg} fg="#FFFFFF" />;
    default:
      return (
        <span
          className="rounded-full inline-flex items-center justify-center text-white shrink-0"
          style={{ width: size, height: size, backgroundColor: fallbackBg }}
        >
          {getDestIcon(ctx.destination, Math.round(size * 0.58))}
        </span>
      );
  }
}

export function renderUniversalTemplate(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, blocks } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';
  const uni = getUniversalCopy(ctx);

  switch (template.id) {
    case 'uni-classic-corners': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      const accent = tAccent(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center pt-0.5">
              {blocks.showBrand && renderUniBrandBadge(ctx, compact ? 18 : 28)}
              {blocks.showRating && <div className="mt-1"><StarRow size={compact ? 5.2 : 8.5} /></div>}
              <div className={`font-extrabold leading-[1.08] mt-1 break-words max-w-full ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                {pickHeadline(ctx, (<>{uni.top}<br />{uni.accent}</>))}
              </div>
            </div>

            <QrBox ctx={ctx} widthPct={60} frame="corners" accent={accent} ink={ink} />

            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showShortLink && (
                <div className={`font-mono opacity-60 truncate max-w-full ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                  {uni.valueText}
                </div>
              )}
              {blocks.showBrand && <BrandText ctx={ctx} color={ink} className={`font-bold ${compact ? 'text-[5px]' : 'text-[8.8px]'}`} />}
              <div className={`opacity-55 leading-tight max-w-[92%] break-words ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, uni.sub)}
              </div>
              <div className="flex flex-col items-center mt-0.5 opacity-60">
                <QrCode size={compact ? 6 : 10} />
                <span className={compact ? 'text-[3px]' : 'text-[5.2px]'}>
                  {pickFooter(ctx, 'Scan the QR code using your smartphone camera')}
                </span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'uni-counter-card': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      const accent = tAccent(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center pt-0.5">
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.16em] opacity-55 truncate max-w-full ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              {blocks.showBrand && <div className="mt-1">{renderUniBrandBadge(ctx, compact ? 18 : 28)}</div>}
              <div className={`font-extrabold leading-[1.08] mt-1 break-words max-w-full ${compact ? 'text-[8.8px]' : 'text-[15px]'}`}>
                {pickHeadline(ctx, (<>{uni.top}<br />{uni.accent}</>))}
              </div>
              {blocks.showRating && <div className="mt-1"><StarRow size={compact ? 5.2 : 8.5} /></div>}
              <div className={`opacity-60 mt-1 max-w-[88%] leading-snug break-words ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                {pickSubtext(ctx, uni.sub)}
              </div>
            </div>

            <div className="w-full flex items-center justify-center gap-2 my-auto">
              <div className={`${blocks.showNfc ? 'w-[54%]' : 'w-[58%]'} aspect-square flex items-center justify-center`}>
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
              </div>
              {blocks.showNfc && <NfcBadge compact={compact} color={accent} />}
            </div>

            <div className="w-full flex flex-col items-center gap-0.5">
              {blocks.showShortLink && (
                <div className={`font-mono opacity-65 truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                  {uni.valueText}
                </div>
              )}
              <div className={`opacity-50 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {pickFooter(ctx, '')}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'uni-connect-with-us': {
      const bg = ctx.isDefaultTheme
        ? 'linear-gradient(180deg, #FDF4F7 0%, #FFFFFF 45%, #FCEBF1 100%)'
        : `linear-gradient(180deg, ${theme.surface} 0%, ${theme.bg} 50%, ${theme.accentSoft} 100%)`;
      const ink = tInk(ctx, '#2F1922');
      const accent = tAccent(ctx, '#D94D7B');
      const archBg = tSoft(ctx, '#F9D0DF');
      return (
        <div className={base} style={{ background: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <span className="absolute top-3 left-2.5 pointer-events-none" style={{ color: ink, fontSize: compact ? '6px' : '11px' }}>✦</span>
            <span className="absolute top-4 right-2.5 pointer-events-none" style={{ color: ink, fontSize: compact ? '7px' : '12px' }}>✦</span>

            <div className="text-center pt-0.5">
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.14em] opacity-60 font-semibold truncate ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif font-bold leading-[0.98] mt-0.5 break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (
                  <>
                    Connect
                    <br />
                    <span className="italic font-bold" style={{ fontFamily: 'var(--font-script)', color: accent }}>with us!</span>
                  </>
                ))}
              </div>
            </div>

            <div className={`grid ${blocks.showContacts ? 'grid-cols-[1.08fr_1fr]' : 'grid-cols-1 justify-items-center'} gap-1.5 items-center my-auto`}>
              <div
                className={`rounded-t-full rounded-b-xl px-1.5 pt-2 pb-1.5 flex flex-col items-center gap-0.5 ${blocks.showContacts ? '' : 'w-[62%]'}`}
                style={{ backgroundColor: archBg }}
              >
                <span className="px-1.5 py-[1px] rounded-full bg-white font-bold truncate max-w-full" style={{ color: accent, fontSize: compact ? '2.9px' : '5.2px' }}>
                  {uni.badgeLabel}
                </span>
                <span className="font-extrabold uppercase tracking-wider" style={{ color: ink, fontSize: compact ? '3.1px' : '5.6px' }}>
                  {uni.archCaps}
                </span>
                <div className="w-[88%] aspect-square bg-white rounded-md p-[3px] flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent={ink} ink={ink} />
                </div>
                <span className="font-extrabold uppercase tracking-wider truncate max-w-full" style={{ color: ink, fontSize: compact ? '3.1px' : '5.6px' }}>
                  {pickLabel(ctx, 'SCAN ME')}
                </span>
                {blocks.showRating && <StarRow size={compact ? 4 : 6.5} />}
              </div>

              {blocks.showContacts && (
                <div className={`flex flex-col ${compact ? 'gap-1' : 'gap-1.5'}`}>
                  <div className="flex items-center gap-1 min-w-0">
                    <InstagramLogo size={compact ? 9 : 14} />
                    <div className="min-w-0 leading-tight">
                      <div className="font-bold truncate" style={{ fontSize: compact ? '3.6px' : '6.4px' }}>Instagram</div>
                      <div className="opacity-65 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>@{ctx.igHandle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="rounded-[3px] bg-[#16A34A] text-white inline-flex items-center justify-center shrink-0" style={{ width: compact ? 9 : 14, height: compact ? 9 : 14 }}>
                      <Phone size={compact ? 5.5 : 8.5} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <div className="font-bold truncate" style={{ fontSize: compact ? '3.6px' : '6.4px' }}>Call / WhatsApp</div>
                      <div className="opacity-65 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>{ctx.waPhone}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="rounded-[3px] bg-[#2563EB] text-white inline-flex items-center justify-center shrink-0" style={{ width: compact ? 9 : 14, height: compact ? 9 : 14 }}>
                      <Globe size={compact ? 5.5 : 8.5} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <div className="font-bold truncate" style={{ fontSize: compact ? '3.6px' : '6.4px' }}>Website</div>
                      <div className="opacity-65 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>{ctx.websiteText}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="rounded-[3px] bg-[#DC2626] text-white inline-flex items-center justify-center shrink-0" style={{ width: compact ? 9 : 14, height: compact ? 9 : 14 }}>
                      <Mail size={compact ? 5.5 : 8.5} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <div className="font-bold truncate" style={{ fontSize: compact ? '3.6px' : '6.4px' }}>Email</div>
                      <div className="opacity-65 truncate" style={{ fontSize: compact ? '3px' : '5.2px' }}>{ctx.brand.email || 'hello@yourshop.com'}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-end justify-between gap-1 pt-0.5">
              <div className="min-w-0">
                <div className={`font-bold leading-none ${compact ? 'text-[10px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-script)', color: accent }}>
                  {pickFooter(ctx, 'Thank You!')}
                </div>
                <div className="opacity-65 truncate mt-0.5" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                  {pickSubtext(ctx, 'Thanks for supporting our small business!')}
                </div>
              </div>
              {blocks.showBrand && (
                <span
                  className="px-2 py-1.5 rounded-md border font-semibold shrink-0"
                  style={{ backgroundColor: archBg, borderColor: `${accent}55`, color: ink, fontSize: compact ? '4px' : '7px' }}
                >
                  <LogoOrText
                    ctx={ctx}
                    fallback={ctx.brand.businessName ? ctx.brand.businessName.slice(0, 6) : 'Logo'}
                    imgClassName={compact ? 'h-3 max-w-[20px] object-contain' : 'h-4 max-w-[32px] object-contain'}
                  />
                </span>
              )}
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );
    }

    case 'uni-floral-band': {
      const bg = tBg(ctx, '#FFFFFF');
      const bandBg = tSurface(ctx, '#F7CDD9');
      const accent = tAccent(ctx, '#CE4D78');
      const ink = tInk(ctx, '#4A1F31');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div
            className="w-full h-[40%] flex items-center justify-center relative overflow-hidden p-2 border-b-[2px]"
            style={{ backgroundColor: bandBg, borderColor: accent }}
          >
            <FloralBotanicalBand />
            <div className="w-[50%] max-w-[116px] aspect-square bg-white p-1.5 rounded-md shadow-xs border relative z-10 flex items-center justify-center" style={{ borderColor: `${accent}66` }}>
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#C4456E' : theme.qrInk} />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="text-center">
              <div className={`uppercase tracking-[0.14em] font-extrabold break-words ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`} style={{ color: accent }}>
                {pickSubtext(ctx, 'SCAN ME & STAY CONNECTED')}
              </div>
              {blocks.showBrand && (
                <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[13px]' : 'text-[25px]'}`} style={{ fontFamily: 'var(--font-script)', color: ink }}>
                  {pickHeadline(ctx, ctx.businessName)}
                </div>
              )}
              {!blocks.showBrand && ctx.hasCustomHeadline && (
                <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[13px]' : 'text-[25px]'}`} style={{ fontFamily: 'var(--font-script)', color: ink }}>
                  {ctx.headline}
                </div>
              )}
            </div>
            {blocks.showContacts && (
              <div className={`flex flex-col gap-1 px-1 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border p-[2px] inline-flex shrink-0" style={{ borderColor: accent, color: accent }}>
                    <InstagramLogo size={compact ? 6.5 : 10} />
                  </span>
                  <span className="font-semibold truncate">@{ctx.igHandle}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border p-[2px] inline-flex shrink-0" style={{ borderColor: accent, color: accent }}>
                    <Phone size={compact ? 6 : 9} />
                  </span>
                  <span className="font-semibold truncate">{ctx.waPhone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border p-[2px] inline-flex shrink-0" style={{ borderColor: accent, color: accent }}>
                    <Globe size={compact ? 6 : 9} />
                  </span>
                  <span className="font-semibold truncate">{ctx.websiteText}</span>
                </div>
              </div>
            )}
            <div className="text-center">
              <div className={`opacity-65 truncate ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>
                {ctx.hasCustomFooter ? ctx.footer : ''}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'uni-social-card': {
      const bg = tBg(ctx, '#F7F3EC');
      const ink = tInk(ctx, '#2B2118');
      const accent = tAccent(ctx, '#7A6142');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-md p-2 border border-[#ECE4D6] shadow-2xs flex items-center justify-center w-full aspect-square max-h-[58%] mx-auto">
              <QrBox ctx={ctx} widthPct={94} frame="none" ink={ctx.isDefaultTheme ? '#9A8468' : theme.qrInk} />
            </div>
            <div className="px-0.5 my-auto">
              {blocks.showShortLink && (
                <div className={`font-extrabold flex items-center gap-1.5 truncate ${compact ? 'text-[5px]' : 'text-[8.8px]'}`}>
                  {renderUniSmallIcon(ctx, compact ? 10 : 15, accent)}
                  <span className="truncate">{uni.valueText}</span>
                </div>
              )}
              <div className={`mt-1.5 font-extrabold break-words ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
                {pickHeadline(ctx, 'Contact:')}
              </div>
              {blocks.showContacts && (
                <div className={`space-y-0.5 opacity-80 mt-0.5 ${compact ? 'text-[3.7px]' : 'text-[6.5px]'}`}>
                  <div className="flex items-center gap-1 truncate"><InstagramLogo size={compact ? 5.5 : 8.5} />@{ctx.igHandle}</div>
                  <div className="flex items-center gap-1 truncate"><Phone size={compact ? 5.5 : 8.5} />{ctx.waPhone}</div>
                  <div className="flex items-center gap-1 truncate"><Globe size={compact ? 5.5 : 8.5} />{ctx.websiteText}</div>
                </div>
              )}
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{ctx.subtext}</div>
              )}
            </div>
            <div>
              {ctx.hasCustomFooter && (
                <div className={`text-center opacity-60 truncate ${compact ? 'text-[3.1px]' : 'text-[5.4px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'uni-minimal-follow': {
      const bg = tBg(ctx, '#FAF5EC');
      const ink = tInk(ctx, '#3E2F21');
      const accent = tAccent(ctx, '#8A7255');
      const soft = tSurface(ctx, '#EFE5D4');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              {blocks.showBrand && (
                <span
                  className={`rounded-full font-semibold inline-flex items-center justify-center overflow-hidden ${compact ? 'w-5.5 h-5.5 text-[3.8px]' : 'w-9 h-9 text-[6.5px]'}`}
                  style={{ backgroundColor: soft, color: accent }}
                >
                  <LogoOrText ctx={ctx} fallback="Logo" />
                </span>
              )}
              {(blocks.showBrand || ctx.hasCustomHeadline) && (
                <div className={`font-bold leading-tight mt-0.5 break-words ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                  {pickHeadline(ctx, ctx.businessName)}
                </div>
              )}
              <div className={`uppercase tracking-[0.14em] opacity-65 mt-0.5 leading-tight break-words ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                {pickSubtext(ctx, uni.minimalSub)}
              </div>
            </div>

            <div className="w-full flex flex-col items-center gap-1 my-auto">
              <div className="p-1.5 bg-white rounded-md border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={ctx.isDefaultTheme ? '#8A7255' : theme.qrInk} />
              </div>
              <div className={`uppercase tracking-[0.14em] font-semibold ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`} style={{ color: accent }}>
                {pickLabel(ctx, uni.minimalCta)}
              </div>
            </div>

            <div className={`w-full border-t border-[#DFD2BE] pt-0.5 space-y-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
              {blocks.showContacts && (
                <>
                  <div className="flex items-center justify-center gap-1 border-b border-[#DFD2BE] pb-0.5 opacity-80 truncate">
                    <InstagramLogo size={compact ? 5.5 : 8.5} />
                    <span>@{ctx.igHandle}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 border-b border-[#DFD2BE] pb-0.5 opacity-80 truncate">
                    <Phone size={compact ? 5 : 8} />
                    <span>{ctx.waPhone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 opacity-80 truncate">
                    <Globe size={compact ? 5 : 8} />
                    <span>{ctx.websiteText}</span>
                  </div>
                </>
              )}
              {ctx.hasCustomFooter && <div className="opacity-65 truncate">{ctx.footer}</div>}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    case 'uni-bold-band': {
      const bandColor = theme.isDark ? '#00685A' : theme.accent;
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#101815');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-4'} text-center text-white`} style={{ backgroundColor: bandColor }}>
            {blocks.showBrand && (
              <div className={`opacity-85 truncate ${compact ? 'text-[4.2px]' : 'text-[7.8px]'}`}>{ctx.businessName}</div>
            )}
            <div className={`font-extrabold leading-[1.1] mt-0.5 break-words ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
              {pickHeadline(ctx, (<>{uni.top}<br />{uni.accent}</>))}
            </div>
            <div className={`opacity-80 mt-0.5 leading-tight break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
              {pickSubtext(ctx, uni.boldSub)}
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div
              className="w-[64%] aspect-square rounded-xl p-1 flex items-center justify-center border-[1.5px]"
              style={{ borderColor: `${bandColor}66`, backgroundColor: '#FFFFFF' }}
            >
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={bandColor} />
            </div>
            <div className="flex flex-col items-center gap-0.5 w-full">
              <span
                className={`px-2 py-[2px] rounded-full font-bold uppercase tracking-wider text-white truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}
                style={{ backgroundColor: bandColor }}
              >
                {pickLabel(ctx, 'SCAN ME')}
              </span>
              {blocks.showShortLink && (
                <span className={`font-semibold opacity-75 truncate max-w-full inline-flex items-center justify-center gap-1 ${compact ? 'text-[3.5px]' : 'text-[6.4px]'}`}>
                  {renderUniSmallIcon(ctx, compact ? 6.5 : 10, bandColor)}
                  <span className="truncate">{uni.valueText}</span>
                </span>
              )}
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>{ctx.footer}</div>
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

export function renderSmartTemplate(ctx: RendererCtx): React.ReactNode | null {
  const { template, theme, compact, blocks } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // 1. Stamp Card
    case 'smart-stamp-card': {
      const bg = tSurface(ctx, '#D8F3EB');
      const ink = tInk(ctx, '#0E241E');
      const accent = tAccent(ctx, '#007A68');
      const pillBg = ctx.isDefaultTheme ? '#E9FAF5' : theme.accentSoft;
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full pointer-events-none" style={{ backgroundColor: pillBg }} />
          <div className={`${pad} flex flex-col justify-between h-full text-center relative z-10`}>
            <div>
              {blocks.showBrand && (
                <div className={`font-bold opacity-75 truncate ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
              )}
              <div className={`font-extrabold leading-[1.06] mt-0.5 break-words ${compact ? 'text-[9.5px]' : 'text-[17.5px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    Collect stamps,
                    <br />
                    <span className="italic font-serif font-semibold" style={{ fontFamily: 'var(--font-serif)', color: accent }}>get rewarded</span>
                  </>
                ))}
              </div>
            </div>

            <div className="relative bg-white rounded-xl border border-[#CBE6DC] px-2 py-1.5 shadow-2xs my-0.5 text-[#0E241E]">
              <div className="flex items-center justify-between font-bold mb-1 gap-1" style={{ fontSize: compact ? '3px' : '5.5px' }}>
                <span className="uppercase tracking-wider truncate" style={{ color: accent }}>{pickLabel(ctx, 'STAMP CARD')}</span>
                <span className="opacity-55 truncate">{pickSubtext(ctx, 'Every visit counts')}</span>
              </div>
              {blocks.showRating && (
                <div className="grid grid-cols-5 gap-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-full aspect-square flex items-center justify-center border"
                      style={
                        i < 3
                          ? { backgroundColor: accent, borderColor: accent, color: '#FFFFFF' }
                          : i === 9
                            ? { backgroundColor: '#FFF7E6', borderColor: '#F59E0B', color: '#D97706' }
                            : { backgroundColor: '#FFFFFF', borderColor: '#CBE6DC' }
                      }
                    >
                      {i < 3 && <Star size={compact ? 4.5 : 8} fill="#FFFFFF" color="#FFFFFF" />}
                      {i === 9 && <Heart size={compact ? 4.5 : 8} />}
                    </div>
                  ))}
                </div>
              )}
              <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bg }} />
              <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bg }} />
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white rounded-xl p-1 border border-[#CBE6DC] shadow-2xs w-[54%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="corners" accent={accent} ink={accent} />
              </div>
              <span
                className={`-mt-1.5 px-2.5 py-[2px] rounded-full text-white font-extrabold uppercase tracking-wider z-10 shadow-2xs truncate max-w-[90%] ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}
                style={{ backgroundColor: accent }}
              >
                {ctx.hasCustomLabel ? ctx.labelText : 'SCAN ME'}
              </span>
            </div>

            <div>
              <div className={`font-semibold opacity-80 break-words ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                {pickFooter(ctx, 'Plus our reviews, Instagram and more')}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 2. Phone Preview
    case 'smart-phone-preview': {
      const bg = tBg(ctx, '#FAF8F4');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#1A56DB');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-[1.05] break-words ${compact ? 'text-[9.2px]' : 'text-[16.5px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    Everything about us,
                    <br />
                    <span style={{ color: accent }}>in one scan</span>
                  </>
                ))}
              </div>
              <div className={`opacity-55 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Stamp card, reviews, chat and directions on one page')}
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_0.92fr] gap-1.5 items-center my-auto">
              <div className="rounded-[12px] border-[2px] border-[#111816] bg-white text-[#0F172A] p-1 flex flex-col gap-0.5 shadow-xs">
                <div className="w-5 h-[2px] rounded-full bg-[#CBD5E1] mx-auto mb-0.5" />
                {blocks.showBrand && (
                  <div className="flex flex-col items-center">
                    <span className="rounded-full text-white font-bold px-1.5 py-[2px] inline-flex items-center justify-center overflow-hidden" style={{ backgroundColor: accent, fontSize: compact ? '3px' : '5px' }}>
                      <LogoOrText ctx={ctx} fallback="Logo" imgClassName="h-3 max-w-[20px] object-contain" />
                    </span>
                    <span className="font-bold opacity-80 truncate max-w-full mt-0.5" style={{ fontSize: compact ? '2.8px' : '5px' }}>{ctx.businessName}</span>
                  </div>
                )}
                {blocks.showRating && (
                  <div className="rounded-md p-1 flex items-center justify-between gap-0.5" style={{ backgroundColor: accent }}>
                    {[0, 1, 2, 3, 4].map((d) => (
                      <span key={d} className={`flex-1 aspect-square rounded-full border border-white/70 ${d < 2 ? 'bg-white' : ''}`} />
                    ))}
                  </div>
                )}
                {blocks.showContacts && [
                  { label: 'Rate us on Google', icon: <GoogleG size={compact ? 5.5 : 8} />, bg: '#FFFBEB' },
                  { label: 'Follow on Instagram', icon: <InstagramLogo size={compact ? 5.5 : 8} />, bg: '#FDF2F8' },
                  { label: 'Chat on WhatsApp', icon: <WhatsAppLogo size={compact ? 5.5 : 8} />, bg: '#F0FDF4' },
                  { label: 'Get directions', icon: <MapPinIcon size={compact ? 5.5 : 8} />, bg: '#FEF2F2' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-0.5 rounded px-1 py-[2px]" style={{ backgroundColor: row.bg }}>
                    {row.icon}
                    <span className="font-semibold truncate" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>{row.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-1">
                <div className={`font-extrabold text-center leading-tight break-words max-w-full ${compact ? 'text-[4.6px]' : 'text-[8px]'}`}>
                  {pickLabel(ctx, 'Scan to open our page')}
                </div>
                <div className="w-[96%] aspect-square bg-white rounded-lg p-0.5 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#111816" ink={accent} />
                </div>
                <span className={`font-medium opacity-60 text-center break-words ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                  {pickFooter(ctx, 'No app needed')}
                </span>
              </div>
            </div>

            <div className="text-center">
              <BrandText ctx={ctx} color={ink} className={`font-extrabold ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 3. Shopping List
    case 'smart-shopping-list': {
      const bg = tAccent(ctx, '#1A4D2E');
      const bandBg = ctx.isDefaultTheme ? '#F4B41A' : theme.accentSoft;
      return (
        <div className={base} style={{ backgroundColor: bg, color: tBandText(ctx, '#FFFFFF') }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              {blocks.showBrand && (
                <div className={`font-extrabold uppercase tracking-wide leading-none truncate ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`opacity-80 mt-0.5 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                {pickSubtext(ctx, 'Your neighbourhood store')}
              </div>
            </div>

            <div className="bg-white text-[#1C1917] rounded-md overflow-hidden shadow-md flex-1 my-1.5 flex flex-col relative">
              <div className={`w-full flex items-center justify-around px-1 shrink-0 ${compact ? 'h-2.5' : 'h-4'}`} style={{ backgroundColor: bandBg }}>
                {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                  <span key={d} className={`rounded-full ${compact ? 'w-1 h-1' : 'w-1.5 h-1.5'}`} style={{ backgroundColor: bg }} />
                ))}
              </div>
              <div className="relative flex-1 p-1.5 flex flex-col justify-between" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 10px, #E5E7EB 11px)' }}>
                <span className="absolute top-0 bottom-0 left-3 w-px bg-[#F8B4B4]/80 pointer-events-none" />
                <div className="relative z-10 pl-2">
                  <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[7.2px]' : 'text-[12.5px]'}`} style={{ color: ctx.isDefaultTheme ? '#1A4D2E' : theme.qrInk }}>
                    {pickHeadline(ctx, (<>Our shop,<br />on your phone</>))}
                  </div>
                  {blocks.showContacts && (
                    <div className={`space-y-0.5 mt-1 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                      <div className="flex items-center gap-1 font-semibold"><WhatsAppLogo size={compact ? 5.5 : 8.5} /><span>Order on WhatsApp</span></div>
                      <div className="flex items-center gap-1 font-semibold"><span className="rounded-full bg-[#0F766E] text-white inline-flex items-center justify-center font-bold shrink-0" style={{ width: compact ? 5.5 : 8.5, height: compact ? 5.5 : 8.5, fontSize: compact ? '3.5px' : '5.5px' }}>₹</span><span>Pay with any UPI app</span></div>
                      <div className="flex items-center gap-1 font-semibold"><StarCircleBadge size={compact ? 5.5 : 8.5} bg="#F59E0B" /><span>Collect stamps every visit</span></div>
                      <div className="flex items-center gap-1 font-semibold"><MapPinIcon size={compact ? 5.5 : 8.5} /><span>Find us on Google Maps</span></div>
                    </div>
                  )}
                </div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-[58%] aspect-square bg-white flex items-center justify-center">
                    <QrBox ctx={ctx} widthPct={100} frame="corners" accent={bg} ink={bg} />
                  </div>
                  <span className={`font-extrabold uppercase tracking-wider truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`} style={{ color: ctx.isDefaultTheme ? '#1A4D2E' : theme.qrInk }}>
                    {pickLabel(ctx, 'SCAN ME')}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center">
              {ctx.hasCustomFooter && <div className={`opacity-80 truncate ${compact ? 'text-[3px]' : 'text-[5.4px]'}`}>{ctx.footer}</div>}
              <MicroFooter compact={compact} color="#A7F3D0" />
            </div>
          </div>
        </div>
      );
    }

    // 4. Bento Board
    case 'smart-bento-board': {
      const bg = tBg(ctx, '#F5F3FF');
      const ink = tInk(ctx, '#1E1B4B');
      const accent = tAccent(ctx, '#6D47D9');
      const tile = tSoft(ctx, '#EDE9FE');
      const tile2 = tSurface(ctx, '#DDD6FE');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col gap-1 h-full`}>
            <div className="text-white rounded-xl px-2 py-1.5 flex items-center justify-between shrink-0" style={{ backgroundColor: accent, color: tBandText(ctx, '#FFFFFF') }}>
              <div className="min-w-0">
                <div className={`font-extrabold leading-[1.02] break-words ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                  {pickHeadline(ctx, (<>All of us,<br />one scan</>))}
                </div>
                {blocks.showBrand && (
                  <div className={`opacity-80 uppercase tracking-wider mt-0.5 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.businessName}</div>
                )}
              </div>
              {blocks.showBrand && (
                <span className={`rounded-full border border-white/60 bg-white/15 font-bold flex items-center justify-center shrink-0 overflow-hidden ${compact ? 'w-6 h-6 text-[4px]' : 'w-9 h-9 text-[6.5px]'}`}>
                  <LogoOrText ctx={ctx} fallback="Logo" />
                </span>
              )}
            </div>

            <div className="grid grid-cols-[1.35fr_1fr] gap-1 flex-1 min-h-0">
              <div className="bg-white rounded-xl border border-[#EDE9FE] p-1.5 flex flex-col items-center justify-between">
                <div className="w-[90%] aspect-square flex items-center justify-center my-auto">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
                </div>
                <span className={`font-extrabold text-[#1E1B4B] truncate max-w-full ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                  {pickLabel(ctx, 'Scan me')}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex-1 bg-white rounded-xl border border-[#EDE9FE] p-1 flex flex-col items-center justify-center gap-0.5">
                  <GoogleG size={compact ? 11 : 18} />
                  {blocks.showRating && <StarRow size={compact ? 3.8 : 6} />}
                  <span className="font-bold opacity-75 text-[#1E1B4B]" style={{ fontSize: compact ? '3.4px' : '5.8px' }}>Reviews</span>
                </div>
                <div className="flex-1 rounded-xl p-1 flex flex-col items-center justify-center gap-0.5" style={{ backgroundColor: tile }}>
                  <InstagramLogo size={compact ? 12 : 19} />
                  <span className="font-bold" style={{ color: ctx.isDefaultTheme ? '#4C1D95' : ink, fontSize: compact ? '3.4px' : '5.8px' }}>Follow</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1.35fr_1fr] gap-1 shrink-0">
              <div className="rounded-xl px-1.5 py-1.5 flex flex-col justify-between" style={{ backgroundColor: tile2 }}>
                <span className="font-extrabold" style={{ color: ctx.isDefaultTheme ? '#3B0764' : ink, fontSize: compact ? '3.6px' : '6.2px' }}>Stamp card</span>
                {blocks.showRating && (
                  <div className="flex items-center gap-0.5 my-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="flex-1 aspect-square rounded-full flex items-center justify-center border"
                        style={
                          i < 3
                            ? { backgroundColor: accent, borderColor: accent, color: '#FFFFFF' }
                            : { borderColor: `${accent}77` }
                        }
                      >
                        {i < 3 && <Star size={compact ? 3.5 : 6} fill="#FFFFFF" color="#FFFFFF" />}
                      </span>
                    ))}
                  </div>
                )}
                <span className="opacity-65 truncate" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>
                  {pickSubtext(ctx, 'Every visit counts')}
                </span>
              </div>
              <div className="bg-white rounded-xl border border-[#EDE9FE] p-1 flex flex-col items-center justify-center gap-0.5 text-[#1E1B4B]">
                <div className="flex items-center justify-center gap-1">
                  <WhatsAppLogo size={compact ? 10 : 16} />
                  <MapPinIcon size={compact ? 10 : 16} />
                </div>
                <span className="font-bold opacity-75 text-center leading-none break-words" style={{ fontSize: compact ? '3px' : '5.2px' }}>
                  {pickFooter(ctx, 'Chat & directions')}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 5. Shop Front
    case 'smart-shop-front': {
      const bg = tBg(ctx, '#FCEEE7');
      const ink = tInk(ctx, '#181818');
      const accent = tAccent(ctx, '#D94B24');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`grid grid-cols-7 w-full shrink-0 ${compact ? 'h-4.5' : 'h-8'}`}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-full rounded-b-full" style={{ backgroundColor: i % 2 === 0 ? accent : '#FFFFFF' }} />
            ))}
          </div>
          <div className={`${pad} pt-1 flex-1 flex flex-col items-center justify-between text-center`}>
            {blocks.showBrand && (
              <div className="relative w-full flex flex-col items-center">
                <div className="flex justify-between w-[62%] h-1">
                  <span className="w-px h-full bg-[#181818]" />
                  <span className="w-px h-full bg-[#181818]" />
                </div>
                <div className="bg-[#181818] text-white rounded-md px-2.5 py-1 w-full shadow-xs">
                  <div className={`font-extrabold uppercase tracking-wider truncate ${compact ? 'text-[6.8px]' : 'text-[12px]'}`}>
                    {ctx.businessName}
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white text-[#181818] rounded-xl border-[1.75px] border-[#181818] p-2 w-full flex-1 my-1.5 flex flex-col items-center justify-between">
              <div className={`font-extrabold leading-tight break-words max-w-full ${compact ? 'text-[6px]' : 'text-[10.5px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    Our whole shop,
                    <br />
                    <span style={{ color: accent }}>in one scan</span>
                  </>
                ))}
              </div>
              <QrBox ctx={ctx} widthPct={64} frame="none" ink="#181818" />
              {blocks.showContacts && <FiveBrandRow size={compact ? 9 : 15} />}
            </div>

            <div className={`font-medium opacity-75 break-words ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
              {pickSubtext(ctx, 'Stamp card, reviews, chat and directions')}
            </div>
            {ctx.hasCustomFooter && (
              <div className={`font-bold opacity-80 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
            )}
            <MicroFooter compact={compact} />
          </div>
        </div>
      );
    }

    // 6. Editorial
    case 'smart-editorial': {
      const bg = tBg(ctx, '#F6F1E7');
      const ink = tInk(ctx, '#181818');
      const accent = tAccent(ctx, '#D4623B');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between pb-1 border-b border-[#D8CEBC]">
                <span className={`font-semibold truncate ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{blocks.showBrand ? ctx.businessName : ''}</span>
                <span className={`uppercase tracking-[0.14em] opacity-55 shrink-0 ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>
                  {pickFooter(ctx, 'OUR SHOP PAGE')}
                </span>
              </div>
              <div className={`font-serif leading-[0.92] mt-1.5 break-words ${compact ? 'text-[16px]' : 'text-[30px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>One<br /><span className="italic" style={{ color: accent }}>scan.</span></>))}
              </div>
              <div className={`italic opacity-65 mt-1 break-words ${compact ? 'text-[4px]' : 'text-[7px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickSubtext(ctx, 'Everything we offer, on one page')}
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_0.92fr] gap-2 items-center my-auto">
              {blocks.showContacts && (
                <div className={`font-medium ${compact ? 'text-[3.7px]' : 'text-[6.6px]'}`}>
                  {[
                    ['01', 'Stamp card'],
                    ['02', 'Google reviews'],
                    ['03', 'Instagram'],
                    ['04', 'Directions'],
                  ].map(([num, label], i) => (
                    <div key={num} className={`flex items-center gap-1 py-1 ${i < 3 ? 'border-b border-[#E2D8C7]' : ''}`}>
                      <span className="font-mono font-bold" style={{ color: accent }}>{num}</span>
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className={`flex flex-col items-center gap-0.5 ${blocks.showContacts ? '' : 'col-span-2 w-[62%] mx-auto'}`}>
                <div className="w-full aspect-square bg-white border border-[#181818] p-1 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#181818" />
                </div>
                <span className={`opacity-55 truncate ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>
                  {ctx.hasCustomLabel ? ctx.labelText : 'Scan with your camera'}
                </span>
              </div>
            </div>

            <div className="border-t border-[#D8CEBC] pt-1 flex items-center justify-between">
              {blocks.showBrand && (
                <span className={`italic font-serif truncate ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>{ctx.businessName}</span>
              )}
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );
    }

    // 7. Velvet Night
    case 'smart-velvet-night': {
      const bg = ctx.isDefaultTheme ? '#13203B' : theme.isDark ? theme.bg : theme.accent;
      return (
        <div className={base} style={{ backgroundColor: bg, color: '#F8F4E8' }}>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[75%] aspect-square rounded-full border border-white/10" />
            <div className="absolute w-[110%] aspect-square rounded-full border border-white/7" />
          </div>
          <div className={`m-2 flex-1 border border-white/15 rounded-sm flex flex-col items-center justify-between text-center relative z-10 ${compact ? 'p-2' : 'p-3.5'}`}>
            <div className="max-w-full">
              <div className={`uppercase tracking-[0.2em] text-[#DCE5F5]/75 break-words ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'WELCOME TO')}
              </div>
              {blocks.showBrand && (
                <div className={`font-serif font-bold mt-0.5 truncate ${compact ? 'text-[6.2px]' : 'text-[10.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {ctx.businessName}
                </div>
              )}
              <div className={`font-serif italic text-[#DCE5F5] leading-tight mt-1 break-words ${compact ? 'text-[8.5px]' : 'text-[15px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickHeadline(ctx, (<>Scan to be<br />one of our regulars</>))}
              </div>
            </div>

            <div className="bg-white rounded-md p-1.5 w-[64%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={bg} />
            </div>

            <div className="flex flex-col items-center gap-1 max-w-full">
              {blocks.showContacts && <FiveBrandRow size={compact ? 10 : 16} darkBg />}
              <div className={`italic font-serif opacity-75 break-words ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {pickFooter(ctx, 'Stamp card, reviews, chat and directions')}
              </div>
            </div>
            <MicroFooter compact={compact} color="#DCE5F5" />
          </div>
        </div>
      );
    }

    // 8. Clean White
    case 'smart-clean-white': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      const accent = tAccent(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            {blocks.showBrand && (
              <div className={`uppercase tracking-[0.18em] opacity-55 pt-0.5 truncate max-w-full ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>
                {ctx.businessName}
              </div>
            )}
            <div className="w-[74%] aspect-square flex items-center justify-center my-auto">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent={accent} ink={ink} />
            </div>
            <div className="w-full flex flex-col items-center gap-1.5">
              <div className={`leading-tight break-words max-w-full ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    <strong className="font-extrabold">One scan,</strong>
                    <br />
                    <span className="font-light opacity-75">everything about us</span>
                  </>
                ))}
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 break-words ${compact ? 'text-[3.2px]' : 'text-[5.6px]'}`}>{ctx.subtext}</div>
              )}
              <div className="w-full h-px bg-[#E2E8F0]" />
              {blocks.showContacts && <FiveBrandRow size={compact ? 9 : 14} />}
              {ctx.hasCustomFooter && (
                <div className={`opacity-55 truncate max-w-full ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 9. Colour Split
    case 'smart-colour-split': {
      const bandBg = tAccent(ctx, '#5B736E');
      const bg = tBg(ctx, '#F6F2EB');
      const ink = tInk(ctx, '#181818');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="relative h-full w-full flex flex-col">
            <div className="h-[58%] w-full p-2.5 flex flex-col justify-start" style={{ backgroundColor: bandBg, color: tBandText(ctx, '#FFFFFF') }}>
              {blocks.showBrand && (
                <div className={`uppercase tracking-[0.14em] opacity-80 truncate ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              )}
              <div className={`font-extrabold leading-[0.98] mt-1.5 break-words ${compact ? 'text-[12px]' : 'text-[22px]'}`}>
                {pickHeadline(ctx, (<>Scan.<br /><span className="opacity-75">See it all.</span></>))}
              </div>
            </div>

            <div className="absolute right-[7%] top-[36%] w-[52%] aspect-square bg-white rounded-sm p-1.5 shadow-md flex items-center justify-center z-10">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={bandBg} />
            </div>

            <div className="h-[42%] w-full p-2.5 flex flex-col justify-between">
              {blocks.showContacts && (
                <div className={`space-y-0.5 font-semibold opacity-80 mt-1 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                  <div>• Stamp card</div>
                  <div>• Google reviews</div>
                  <div>• Instagram</div>
                  <div>• Directions</div>
                </div>
              )}
              <div>
                <div className={`opacity-65 break-words ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>
                  {pickSubtext(ctx, 'Our page, no app needed')}
                </div>
                {ctx.hasCustomFooter && (
                  <div className={`opacity-55 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.footer}</div>
                )}
                <MicroFooter compact={compact} />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 10. App Icons
    case 'smart-app-icons': {
      const bg = tBg(ctx, '#EBF0FF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#1E3A8A');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-bold opacity-60 truncate ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              )}
              <div className={`font-extrabold leading-[1.08] mt-0.5 break-words ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    Find us everywhere,
                    <br />
                    <span style={{ color: accent }}>with one scan</span>
                  </>
                ))}
              </div>
            </div>

            {blocks.showContacts && (
              <div className="grid grid-cols-4 gap-1 w-full px-0.5">
                {[
                  { icon: <GoogleG size={compact ? 11 : 17} />, label: 'Reviews' },
                  { icon: <InstagramLogo size={compact ? 11 : 17} />, label: 'Instagram' },
                  { icon: <WhatsAppLogo size={compact ? 11 : 17} />, label: 'WhatsApp' },
                  { icon: <MapPinIcon size={compact ? 11 : 17} />, label: 'Directions' },
                ].map((tile) => (
                  <div key={tile.label} className="flex flex-col items-center gap-0.5">
                    <div className="w-full aspect-square rounded-lg bg-white shadow-2xs flex items-center justify-center">
                      {tile.icon}
                    </div>
                    <span style={{ fontSize: compact ? '3px' : '5.2px' }} className="font-semibold opacity-75 truncate w-full">
                      {tile.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="w-[58%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent={ink} ink={accent} />
            </div>

            <div className="max-w-full">
              <div className={`font-semibold opacity-80 break-words ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`} style={{ color: accent }}>
                {pickFooter(ctx, 'Plus a stamp card for our regulars')}
              </div>
              {ctx.hasCustomSubtext && (
                <div className={`opacity-65 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.subtext}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 11. Brand Orbit
    case 'smart-brand-orbit': {
      const bg = tBg(ctx, '#FDF0F5');
      const ink = tInk(ctx, '#24111D');
      const accent = tAccent(ctx, '#C9366E');
      const ring = tSurface(ctx, '#FCE6EF');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[78%] aspect-square rounded-full border opacity-80" style={{ backgroundColor: ring, borderColor: `${accent}44` }} />
          </div>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className={`leading-[1.06] break-words max-w-full ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
              {pickHeadline(ctx, (
                <>
                  <strong className="font-extrabold">Scan once,</strong>
                  <br />
                  <span className="italic font-serif font-bold" style={{ fontFamily: 'var(--font-serif)', color: accent }}>find us everywhere</span>
                </>
              ))}
            </div>

            <div className="relative w-full flex-1 flex items-center justify-center my-0.5">
              {blocks.showContacts && (
                <>
                  <div className="absolute top-0 left-0 flex flex-col items-center">
                    <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                      <GoogleG size={compact ? 11 : 17} />
                    </span>
                    <span className="font-bold" style={{ color: accent, fontSize: compact ? '3px' : '5px' }}>Rate</span>
                  </div>
                  <div className="absolute top-0 right-0 flex flex-col items-center">
                    <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                      <InstagramLogo size={compact ? 11 : 17} />
                    </span>
                    <span className="font-bold" style={{ color: accent, fontSize: compact ? '3px' : '5px' }}>Follow</span>
                  </div>
                  <div className="absolute bottom-0 left-0 flex flex-col items-center">
                    <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                      <WhatsAppLogo size={compact ? 11 : 17} />
                    </span>
                    <span className="font-bold" style={{ color: accent, fontSize: compact ? '3px' : '5px' }}>Chat</span>
                  </div>
                  <div className="absolute bottom-0 right-0 flex flex-col items-center">
                    <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                      <MapPinIcon size={compact ? 11 : 17} />
                    </span>
                    <span className="font-bold" style={{ color: accent, fontSize: compact ? '3px' : '5px' }}>Visit</span>
                  </div>
                </>
              )}

              <div className="w-[56%] aspect-square bg-white rounded-md p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink={accent} />
              </div>
            </div>

            <div className="max-w-full">
              {blocks.showBrand && (
                <div className={`font-extrabold truncate ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              )}
              <div className={`opacity-60 break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                {pickSubtext(ctx, 'Our page: stamps, reviews, chat and directions')}
              </div>
              {ctx.hasCustomFooter && (
                <div className={`opacity-60 truncate ${compact ? 'text-[2.8px]' : 'text-[5px]'}`}>{ctx.footer}</div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 12. Privilege Card (exact match to user's screenshot & fully reactive!)
    case 'smart-privilege-card': {
      const bg = tBg(ctx, '#F7F9F8');
      const cardBg = ctx.isDefaultTheme ? '#0B3A32' : theme.isDark ? theme.bg : theme.accent;
      const ink = tInk(ctx, '#0B3A32');
      const cardInk = '#FFFFFF';
      const defaultSub = ctx.hasCustomSubtext ? ctx.subtext : 'Every visit earns a stamp';
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div className={`uppercase tracking-[0.18em] opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                FOR OUR REGULARS
              </div>
              <div
                className={`font-serif font-semibold leading-tight mt-0.5 break-words ${compact ? 'text-[10px]' : 'text-[17px]'}`}
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {pickHeadline(ctx, 'Become a regular')}
              </div>
            </div>

            <div
              className="w-full rounded-xl p-2 shadow-md flex flex-col gap-1.5 text-left"
              style={{ backgroundColor: cardBg, color: cardInk }}
            >
              <div className="flex items-center justify-between gap-1">
                {blocks.showBrand ? (
                  <span className={`font-serif font-semibold truncate flex items-center gap-1 ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                    {ctx.brand.logoDataUrl && (
                      <img src={ctx.brand.logoDataUrl} alt="" className={compact ? 'h-2.5 w-2.5 object-contain rounded-sm' : 'h-3.5 w-3.5 object-contain rounded-sm'} />
                    )}
                    <span className="truncate">{ctx.businessName}</span>
                  </span>
                ) : <span />}
                <span className="uppercase tracking-[0.12em] opacity-70 shrink-0" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>
                  {ctx.hasCustomLabel ? ctx.labelText : 'PRIVILEGE CARD'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <EmvChip width={compact ? 14 : 22} />
                {blocks.showRating && (
                  <div className="grid grid-cols-5 gap-1 flex-1">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={i}
                        className="aspect-square rounded-full flex items-center justify-center border"
                        style={
                          i < 3
                            ? { backgroundColor: '#FFFFFF', borderColor: '#FFFFFF', color: cardBg }
                            : { borderColor: 'rgba(255,255,255,0.4)' }
                        }
                      >
                        {i < 3 && <Star size={compact ? 3.5 : 5.5} fill={cardBg} color={cardBg} />}
                        {i === 9 && <Heart size={compact ? 3.5 : 5.5} className="text-white/80" />}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="italic opacity-75 break-words" style={{ fontFamily: 'var(--font-serif)', fontSize: compact ? '3px' : '5.2px' }}>
                {defaultSub}
              </div>
            </div>

            <div
              className="w-[54%] aspect-square bg-white rounded-md border p-1 flex items-center justify-center"
              style={{ borderColor: cardBg }}
            >
              <QrBox ctx={ctx} widthPct={100} frame="none" ink={cardBg} />
            </div>

            <div className="w-full">
              {blocks.showShortLink && (
                <div className={`italic font-serif opacity-75 break-words ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {pickFooter(ctx, 'Scan at the counter on every visit')}
                </div>
              )}
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 13. Big Buttons
    case 'smart-big-buttons': {
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#0F172A');
      const accent = tAccent(ctx, '#007A68');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-[1.06] break-words ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                {pickHeadline(ctx, (
                  <>
                    Reviews, reels,
                    <br />
                    <span style={{ color: accent }}>routes &amp; more</span>
                  </>
                ))}
              </div>
              <div className={`opacity-55 mt-0.5 break-words ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                {pickSubtext(ctx, 'Everything on one page, one scan away')}
              </div>
            </div>

            <div className={`grid ${blocks.showContacts ? 'grid-cols-[1.15fr_0.85fr]' : 'grid-cols-1 justify-items-center'} gap-1.5 items-center my-auto`}>
              {blocks.showContacts && (
                <div className="flex flex-col gap-1">
                  {[
                    { title: 'Reviews', desc: 'Rate us on Google', icon: <GoogleG size={compact ? 8 : 13} />, bg: '#EFFAF6' },
                    { title: 'Instagram', desc: 'Watch & follow', icon: <InstagramLogo size={compact ? 8 : 13} />, bg: '#FDF2F8' },
                    { title: 'WhatsApp', desc: 'Chat with us', icon: <WhatsAppLogo size={compact ? 8 : 13} />, bg: '#F0FDF4' },
                    { title: 'Directions', desc: 'Find your way here', icon: <MapPinIcon size={compact ? 8 : 13} />, bg: '#EFFAF6' },
                  ].map((btn) => (
                    <div key={btn.title} className="flex items-center gap-1 rounded-full px-1.5 py-1 text-[#0F172A]" style={{ backgroundColor: btn.bg }}>
                      <span className="rounded-full bg-white p-[2px] flex items-center justify-center shrink-0 shadow-2xs">{btn.icon}</span>
                      <div className="min-w-0 leading-none">
                        <div className="font-bold truncate" style={{ fontSize: compact ? '3.7px' : '6.4px' }}>{btn.title}</div>
                        <div className="opacity-55 truncate mt-[1px]" style={{ fontSize: compact ? '2.6px' : '4.6px' }}>{btn.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className={`flex flex-col items-center gap-0.5 ${blocks.showContacts ? '' : 'w-[62%]'}`}>
                <span className={`font-extrabold truncate max-w-full ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                  {pickLabel(ctx, 'Scan me')}
                </span>
                <div className="w-full aspect-square bg-white flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent={ink} ink={accent} />
                </div>
                <span className={`text-center opacity-55 leading-tight break-words ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>
                  {pickFooter(ctx, (<>Opens our page<br />no app needed</>))}
                </span>
              </div>
            </div>

            <div className="text-center">
              <BrandText ctx={ctx} color={ink} className={`font-extrabold ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );
    }

    // 14. Shop Bill
    case 'smart-shop-bill': {
      const outer = tAccent(ctx, '#D97706');
      return (
        <div className={base} style={{ backgroundColor: outer, color: '#1C1917' }}>
          <div className="p-2 flex-1 flex flex-col">
            <div
              className="bg-white flex-1 px-2 py-2.5 flex flex-col justify-between font-mono shadow-sm"
              style={{
                clipPath:
                  'polygon(0% 2%, 4% 0%, 8% 2%, 12% 0%, 16% 2%, 20% 0%, 24% 2%, 28% 0%, 32% 2%, 36% 0%, 40% 2%, 44% 0%, 48% 2%, 52% 0%, 56% 2%, 60% 0%, 64% 2%, 68% 0%, 72% 2%, 76% 0%, 80% 2%, 84% 0%, 88% 2%, 92% 0%, 96% 2%, 100% 0%, 100% 98%, 96% 100%, 92% 98%, 88% 100%, 84% 98%, 80% 100%, 76% 98%, 72% 100%, 68% 98%, 64% 100%, 60% 98%, 56% 100%, 52% 98%, 48% 100%, 44% 98%, 40% 100%, 36% 98%, 32% 100%, 28% 98%, 24% 100%, 20% 98%, 16% 100%, 12% 98%, 8% 100%, 4% 98%, 0% 100%)',
              }}
            >
              <div>
                {blocks.showBrand && (
                  <div className={`text-center font-extrabold uppercase tracking-tight truncate ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                    {ctx.businessName}
                  </div>
                )}
                <div className={`text-center opacity-55 break-words ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                  {pickSubtext(ctx, 'Your neighbourhood store')}
                </div>
                <div className="border-b border-dashed border-[#A8A29E] my-1" />
                {blocks.showContacts && (
                  <>
                    <div className="flex justify-between opacity-55 font-bold mb-0.5" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                      <span>ITEM</span><span>QTY</span>
                    </div>
                    <div className={`space-y-1 font-bold ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                      <div className="flex items-center justify-between"><span className="flex items-center gap-1"><StarCircleBadge size={compact ? 6.5 : 10} bg="#EA580C" />STAMP CARD</span><span>1</span></div>
                      <div className="flex items-center justify-between"><span className="flex items-center gap-1"><GoogleG size={compact ? 6.5 : 10} />GOOGLE REVIEW</span><span>1</span></div>
                      <div className="flex items-center justify-between"><span className="flex items-center gap-1"><InstagramLogo size={compact ? 6.5 : 10} />INSTAGRAM</span><span>1</span></div>
                      <div className="flex items-center justify-between"><span className="flex items-center gap-1"><MapPinIcon size={compact ? 6.5 : 10} />DIRECTIONS</span><span>1</span></div>
                    </div>
                    <div className="border-b border-dashed border-[#A8A29E] my-1" />
                  </>
                )}
                <div className={`flex justify-between font-extrabold ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                  {ctx.hasCustomHeadline ? (
                    <span className="w-full text-center break-words" style={{ color: outer }}>{ctx.headline}</span>
                  ) : (
                    <><span>TOTAL</span><span style={{ color: outer }}>1 SCAN</span></>
                  )}
                </div>
              </div>

              <div className="w-[56%] mx-auto aspect-square flex items-center justify-center my-0.5">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1C1917" />
              </div>

              <div className={`text-center opacity-70 font-bold break-words ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                {pickFooter(ctx, 'THANK YOU, VISIT AGAIN')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 15. Signal Arrow
    case 'smart-signal-arrow': {
      const bar = ctx.isDefaultTheme ? '#FDE028' : theme.accent;
      const barInk = ctx.isDefaultTheme ? '#111816' : tBandText(ctx, '#FFFFFF');
      const bg = tBg(ctx, '#FFFFFF');
      const ink = tInk(ctx, '#111816');
      return (
        <div className={base} style={{ backgroundColor: bg, color: ink }}>
          <div className="flex-1 p-2 pb-1 flex flex-col justify-between relative">
            <div className="absolute top-0 right-2 w-[16%] h-[32%] flex items-end justify-center pb-1.5" style={{ backgroundColor: bar, color: barInk }}>
              <ArrowDownLeft size={compact ? 11 : 18} strokeWidth={2.6} />
            </div>

            <div className="pr-[20%]">
              {blocks.showBrand && (
                <div className={`uppercase font-bold opacity-60 truncate ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              )}
              <div className={`font-extrabold uppercase leading-[1.0] mt-1 break-words ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                {pickHeadline(ctx, (<>SCAN FOR<br />OUR SHOP PAGE</>))}
              </div>
            </div>

            <div className={`grid ${blocks.showContacts ? 'grid-cols-[1.3fr_0.5fr]' : 'grid-cols-1'} gap-1 items-center my-auto`}>
              <div className={`flex flex-col items-start gap-0.5 ${blocks.showContacts ? '' : 'w-[70%] mx-auto items-center'}`}>
                <div className="w-full aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink={ink} />
                </div>
                <span className={`font-extrabold uppercase tracking-wider truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                  {pickLabel(ctx, 'SCAN HERE')}
                </span>
              </div>
              {blocks.showContacts && (
                <div className="flex flex-col items-center gap-1">
                  <GoogleG size={compact ? 9 : 14} />
                  <InstagramLogo size={compact ? 9 : 14} />
                  <WhatsAppLogo size={compact ? 9 : 14} />
                  <MapPinIcon size={compact ? 9 : 14} />
                </div>
              )}
            </div>
          </div>

          <div className="px-2 py-2 flex items-center justify-between gap-1 shrink-0" style={{ backgroundColor: bar, color: barInk }}>
            <div className="min-w-0">
              <div className={`font-extrabold leading-tight break-words ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                {pickSubtext(ctx, 'Stamp card, reviews & more')}
              </div>
              <div className={`opacity-80 leading-tight mt-0.5 break-words ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>
                {pickFooter(ctx, 'Collect stamps, rate us, follow us and find your way here.')}
              </div>
            </div>
            <ArrowUpLeft size={compact ? 18 : 30} strokeWidth={2.8} className="shrink-0" />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
