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
  MapPinIcon,
  MicroFooter,
  QrBox,
  RendererCtx,
  SparkleBadge,
  StarCircleBadge,
  StarRow,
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
      return <SparkleBadge size={size} bg="#111816" fg="#FFFFFF" />;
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
          style={{ width: size, height: size, backgroundColor: '#111816' }}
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
  const { template, theme, compact, labelText, blocks } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';
  const uni = getUniversalCopy(ctx);

  switch (template.id) {
    case 'uni-classic-corners':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center pt-0.5">
              {renderUniBrandBadge(ctx, compact ? 18 : 28)}
              {blocks.showRating && <div className="mt-1"><StarRow size={compact ? 5.2 : 8.5} /></div>}
              <div className={`font-extrabold leading-[1.08] mt-1 ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>
                {uni.top}
                <br />
                {uni.accent}
              </div>
            </div>

            <QrBox ctx={ctx} widthPct={60} frame="corners" accent="#111816" ink="#111816" />

            <div className="w-full flex flex-col items-center gap-0.5">
              <div className={`font-mono opacity-60 truncate max-w-full ${compact ? 'text-[3.5px]' : 'text-[6.5px]'}`}>
                {uni.valueText}
              </div>
              {blocks.showBrand && <BrandText ctx={ctx} className={`font-bold ${compact ? 'text-[5px]' : 'text-[8.8px]'}`} />}
              <div className={`opacity-55 leading-tight max-w-[92%] ${compact ? 'text-[3.3px]' : 'text-[6px]'}`}>
                {uni.sub}
              </div>
              <div className="flex flex-col items-center mt-0.5 opacity-60">
                <QrCode size={compact ? 6 : 10} />
                <span className={compact ? 'text-[3px]' : 'text-[5.2px]'}>Scan the QR code using your smartphone camera</span>
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'uni-counter-card':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full flex flex-col items-center pt-0.5">
              <div className={`uppercase tracking-[0.16em] opacity-55 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>{ctx.businessName}</div>
              <div className="mt-1">{renderUniBrandBadge(ctx, compact ? 18 : 28)}</div>
              <div className={`font-extrabold leading-[1.08] mt-1 ${compact ? 'text-[8.8px]' : 'text-[15px]'}`}>
                {uni.top}
                <br />
                {uni.accent}
              </div>
              {blocks.showRating && <div className="mt-1"><StarRow size={compact ? 5.2 : 8.5} /></div>}
              <div className={`opacity-60 mt-1 max-w-[88%] leading-snug ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                {uni.sub}
              </div>
            </div>

            <div className="w-[54%] aspect-square flex items-center justify-center my-auto">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
            </div>

            <div className="w-full flex flex-col items-center gap-0.5">
              <div className={`font-mono opacity-65 truncate max-w-full ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                {uni.valueText}
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'uni-connect-with-us':
      return (
        <div className={base} style={{ background: 'linear-gradient(180deg, #FDF4F7 0%, #FFFFFF 45%, #FCEBF1 100%)', color: '#2F1922' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <span className="absolute top-3 left-2.5 text-[#2F1922] pointer-events-none" style={{ fontSize: compact ? '6px' : '11px' }}>✦</span>
            <span className="absolute top-4 right-2.5 text-[#2F1922] pointer-events-none" style={{ fontSize: compact ? '7px' : '12px' }}>✦</span>

            <div className="text-center pt-0.5">
              <div className={`uppercase tracking-[0.14em] opacity-60 font-semibold ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-serif font-bold leading-[0.98] mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Connect
                <br />
                <span className="italic font-bold text-[#D94D7B]" style={{ fontFamily: 'var(--font-script)' }}>with us!</span>
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_1fr] gap-1.5 items-center my-auto">
              <div className="bg-[#F9D0DF] rounded-t-full rounded-b-xl px-1.5 pt-2 pb-1.5 flex flex-col items-center gap-0.5">
                <span className="px-1.5 py-[1px] rounded-full bg-white text-[#9D2D57] font-bold truncate max-w-full" style={{ fontSize: compact ? '2.9px' : '5.2px' }}>
                  {uni.badgeLabel}
                </span>
                <span className="font-extrabold uppercase tracking-wider text-[#2F1922]" style={{ fontSize: compact ? '3.1px' : '5.6px' }}>
                  {uni.archCaps}
                </span>
                <div className="w-[88%] aspect-square bg-white rounded-md p-[3px] flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#2F1922" ink="#2F1922" />
                </div>
                <span className="font-extrabold uppercase tracking-wider text-[#2F1922]" style={{ fontSize: compact ? '3.1px' : '5.6px' }}>
                  SCAN ME
                </span>
                <StarRow size={compact ? 4 : 6.5} />
              </div>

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
            </div>

            <div className="flex items-end justify-between gap-1 pt-0.5">
              <div className="min-w-0">
                <div className={`font-bold text-[#D94D7B] leading-none ${compact ? 'text-[10px]' : 'text-[17px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                  Thank You!
                </div>
                <div className="opacity-65 truncate mt-0.5" style={{ fontSize: compact ? '2.8px' : '5px' }}>
                  Thanks for supporting our small business!
                </div>
              </div>
              <span className="px-2 py-1.5 rounded-md bg-[#F9D0DF]/70 border border-[#F2AEC7] font-semibold text-[#6D2844] shrink-0" style={{ fontSize: compact ? '4px' : '7px' }}>
                {ctx.brand.logoDataUrl ? (
                  <img src={ctx.brand.logoDataUrl} alt="" className={compact ? 'h-3 max-w-[20px] object-contain' : 'h-4 max-w-[32px] object-contain'} />
                ) : ctx.brand.businessName ? ctx.brand.businessName.slice(0, 6) : 'Logo'}
              </span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'uni-floral-band':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#4A1F31' }}>
          <div className="w-full h-[40%] bg-[#F7CDD9] flex items-center justify-center relative overflow-hidden p-2 border-b-[2px] border-[#CE4D78]">
            <FloralBotanicalBand />
            <div className="w-[50%] max-w-[116px] aspect-square bg-white p-1.5 rounded-md shadow-xs border border-[#F2B5CA] relative z-10 flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#C4456E" />
            </div>
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between`}>
            <div className="text-center">
              <div className={`uppercase tracking-[0.14em] font-extrabold text-[#B83B66] ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                SCAN ME &amp; STAY CONNECTED
              </div>
              <div className={`font-bold leading-tight mt-0.5 text-[#3B1826] ${compact ? 'text-[13px]' : 'text-[25px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {ctx.businessName}
              </div>
            </div>
            <div className={`flex flex-col gap-1 px-1 ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full border border-[#CE4D78] p-[2px] inline-flex text-[#CE4D78] shrink-0">
                  <InstagramLogo size={compact ? 6.5 : 10} />
                </span>
                <span className="font-semibold truncate">@{ctx.igHandle}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full border border-[#CE4D78] p-[2px] inline-flex text-[#CE4D78] shrink-0">
                  <Phone size={compact ? 6 : 9} />
                </span>
                <span className="font-semibold truncate">{ctx.waPhone}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full border border-[#CE4D78] p-[2px] inline-flex text-[#CE4D78] shrink-0">
                  <Globe size={compact ? 6 : 9} />
                </span>
                <span className="font-semibold truncate">{ctx.websiteText}</span>
              </div>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    case 'uni-social-card':
      return (
        <div className={base} style={{ backgroundColor: '#F7F3EC', color: '#2B2118' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="bg-white rounded-md p-2 border border-[#ECE4D6] shadow-2xs flex items-center justify-center w-full aspect-square max-h-[58%] mx-auto">
              <QrBox ctx={ctx} widthPct={94} frame="none" ink="#9A8468" />
            </div>
            <div className="px-0.5 my-auto">
              <div className={`font-extrabold flex items-center gap-1.5 truncate ${compact ? 'text-[5px]' : 'text-[8.8px]'}`}>
                {renderUniSmallIcon(ctx, compact ? 10 : 15, '#7A6142')}
                <span className="truncate">{uni.valueText}</span>
              </div>
              <div className={`mt-1.5 font-extrabold ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`}>Contact:</div>
              <div className={`space-y-0.5 opacity-80 mt-0.5 ${compact ? 'text-[3.7px]' : 'text-[6.5px]'}`}>
                <div className="flex items-center gap-1 truncate"><InstagramLogo size={compact ? 5.5 : 8.5} />@{ctx.igHandle}</div>
                <div className="flex items-center gap-1 truncate"><Phone size={compact ? 5.5 : 8.5} />{ctx.waPhone}</div>
                <div className="flex items-center gap-1 truncate"><Globe size={compact ? 5.5 : 8.5} />{ctx.websiteText}</div>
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
            <div className="flex flex-col items-center">
              <span
                className={`rounded-full bg-[#EFE5D4] text-[#6B5741] font-semibold inline-flex items-center justify-center overflow-hidden ${compact ? 'w-5.5 h-5.5 text-[3.8px]' : 'w-9 h-9 text-[6.5px]'}`}
              >
                {ctx.brand.logoDataUrl ? (
                  <img src={ctx.brand.logoDataUrl} alt="" className="w-full h-full object-contain p-0.5" />
                ) : (
                  'Logo'
                )}
              </span>
              <div className={`font-bold leading-tight mt-0.5 ${compact ? 'text-[11px]' : 'text-[21px]'}`} style={{ fontFamily: 'var(--font-script)' }}>
                {ctx.businessName}
              </div>
              <div className={`uppercase tracking-[0.14em] opacity-65 mt-0.5 leading-tight ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                {uni.minimalSub}
              </div>
            </div>

            <div className="w-full flex flex-col items-center gap-1 my-auto">
              <div className="p-1.5 bg-white rounded-md border border-[#E5DAC8] w-[58%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#8A7255" />
              </div>
              <div className={`uppercase tracking-[0.14em] font-semibold text-[#8A7255] ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                {uni.minimalCta}
              </div>
            </div>

            <div className={`w-full border-t border-[#DFD2BE] pt-0.5 space-y-0.5 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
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
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    case 'uni-bold-band': {
      const bandColor = theme.isDark ? '#00685A' : theme.accent;
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#101815' }}>
          <div className={`${compact ? 'px-2 py-2' : 'px-4 py-4'} text-center text-white`} style={{ backgroundColor: bandColor }}>
            <div className={`opacity-85 truncate ${compact ? 'text-[4.2px]' : 'text-[7.8px]'}`}>{ctx.businessName}</div>
            <div className={`font-extrabold leading-[1.1] mt-0.5 ${compact ? 'text-[8.2px]' : 'text-[14.5px]'}`}>
              {uni.top}
              <br />
              {uni.accent}
            </div>
            <div className={`opacity-80 mt-0.5 leading-tight ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>{uni.boldSub}</div>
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
                className={`px-2 py-[2px] rounded-full font-bold uppercase tracking-wider text-white ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`}
                style={{ backgroundColor: bandColor }}
              >
                {labelText || 'SCAN ME'}
              </span>
              <span className={`font-semibold opacity-75 truncate max-w-full inline-flex items-center justify-center gap-1 ${compact ? 'text-[3.5px]' : 'text-[6.4px]'}`}>
                {renderUniSmallIcon(ctx, compact ? 6.5 : 10, bandColor)}
                <span className="truncate">{uni.valueText}</span>
              </span>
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
  const { template, compact } = ctx;
  const pad = compact ? 'p-2' : 'p-4';
  const base = 'relative w-full h-full overflow-hidden flex flex-col justify-between select-none box-border';

  switch (template.id) {
    // 1. Stamp Card — exact match to 1_59f79d62.png
    case 'smart-stamp-card':
      return (
        <div className={base} style={{ backgroundColor: '#D8F3EB', color: '#0E241E' }}>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#E9FAF5] pointer-events-none" />
          <div className={`${pad} flex flex-col justify-between h-full text-center relative z-10`}>
            <div>
              <div className={`font-bold opacity-75 ${compact ? 'text-[4px]' : 'text-[7.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-[1.06] mt-0.5 text-[#0F2420] ${compact ? 'text-[9.5px]' : 'text-[17.5px]'}`}>
                Collect stamps,
                <br />
                <span className="italic font-serif font-semibold text-[#007A68]" style={{ fontFamily: 'var(--font-serif)' }}>get rewarded</span>
              </div>
            </div>

            {/* White loyalty ticket card with side notches & 2×5 = 10 stamps */}
            <div className="relative bg-white rounded-xl border border-[#CBE6DC] px-2 py-1.5 shadow-2xs my-0.5">
              <div className="flex items-center justify-between font-bold mb-1" style={{ fontSize: compact ? '3px' : '5.5px' }}>
                <span className="uppercase tracking-wider text-[#007A68]">STAMP CARD</span>
                <span className="opacity-55">Every visit counts</span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-full aspect-square flex items-center justify-center border ${
                      i < 3
                        ? 'bg-[#009980] border-[#009980] text-white'
                        : i === 9
                          ? 'bg-[#FFF7E6] border-[#F59E0B] text-[#D97706]'
                          : 'bg-white border-[#CBE6DC]'
                    }`}
                  >
                    {i < 3 && <Star size={compact ? 4.5 : 8} fill="#FFFFFF" color="#FFFFFF" />}
                    {i === 9 && <Heart size={compact ? 4.5 : 8} />}
                  </div>
                ))}
              </div>
              <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#D8F3EB]" />
              <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#D8F3EB]" />
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white rounded-xl p-1 border border-[#CBE6DC] shadow-2xs w-[54%] aspect-square flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#007A68" ink="#007A68" />
              </div>
              <span className={`-mt-1.5 px-2.5 py-[2px] rounded-full bg-[#007A68] text-white font-extrabold uppercase tracking-wider z-10 shadow-2xs ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                SCAN ME
              </span>
            </div>

            <div>
              <div className={`font-semibold text-[#2C4A43] ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
                Plus our reviews, Instagram and more
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 2. Phone Preview — exact match to 1_59f79d62.png
    case 'smart-phone-preview':
      return (
        <div className={base} style={{ backgroundColor: '#FAF8F4', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-[1.05] ${compact ? 'text-[9.2px]' : 'text-[16.5px]'}`}>
                Everything about us,
                <br />
                <span className="text-[#1A56DB]">in one scan</span>
              </div>
              <div className={`opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Stamp card, reviews, chat and directions on one page
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_0.92fr] gap-1.5 items-center my-auto">
              {/* Black-bezel smartphone mockup */}
              <div className="rounded-[12px] border-[2px] border-[#111816] bg-white p-1 flex flex-col gap-0.5 shadow-xs">
                <div className="w-5 h-[2px] rounded-full bg-[#CBD5E1] mx-auto mb-0.5" />
                <div className="flex flex-col items-center">
                  <span className="rounded-full bg-[#1A56DB] text-white font-bold px-1.5 py-[2px]" style={{ fontSize: compact ? '3px' : '5px' }}>Logo</span>
                  <span className="font-bold opacity-80 truncate max-w-full mt-0.5" style={{ fontSize: compact ? '2.8px' : '5px' }}>{ctx.businessName}</span>
                </div>
                <div className="rounded-md bg-[#1A56DB] p-1 flex items-center justify-between gap-0.5">
                  {[0, 1, 2, 3, 4].map((d) => (
                    <span key={d} className={`flex-1 aspect-square rounded-full border border-white/70 ${d < 2 ? 'bg-white' : ''}`} />
                  ))}
                </div>
                {[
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
                <div className={`font-extrabold text-center leading-tight ${compact ? 'text-[4.6px]' : 'text-[8px]'}`}>
                  Scan to open
                  <br />
                  our page
                </div>
                <div className="w-[96%] aspect-square bg-white rounded-lg p-0.5 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#111816" ink="#1A56DB" />
                </div>
                <span className={`font-medium opacity-60 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>No app needed</span>
              </div>
            </div>

            <div className="text-center">
              <BrandText ctx={ctx} className={`font-extrabold ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 3. Shopping List — exact match to 1_59f79d62.png
    case 'smart-shopping-list':
      return (
        <div className={base} style={{ backgroundColor: '#1A4D2E', color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`font-extrabold uppercase tracking-wide leading-none ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                {ctx.businessName}
              </div>
              <div className={`opacity-80 mt-0.5 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Your neighbourhood store</div>
            </div>

            {/* White spiral notepad with golden yellow top strip & lined rules */}
            <div className="bg-white text-[#1C1917] rounded-md overflow-hidden shadow-md flex-1 my-1.5 flex flex-col relative">
              <div className={`bg-[#F4B41A] w-full flex items-center justify-around px-1 shrink-0 ${compact ? 'h-2.5' : 'h-4'}`}>
                {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                  <span key={d} className={`rounded-full bg-[#1A4D2E] ${compact ? 'w-1 h-1' : 'w-1.5 h-1.5'}`} />
                ))}
              </div>
              <div className="relative flex-1 p-1.5 flex flex-col justify-between" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 10px, #E5E7EB 11px)' }}>
                {/* Vertical margin line */}
                <span className="absolute top-0 bottom-0 left-3 w-px bg-[#F8B4B4]/80 pointer-events-none" />
                <div className="relative z-10 pl-2">
                  <div className={`font-extrabold text-[#1A4D2E] leading-tight ${compact ? 'text-[7.2px]' : 'text-[12.5px]'}`}>
                    Our shop,
                    <br />
                    on your phone
                  </div>
                  <div className={`space-y-0.5 mt-1 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>
                    <div className="flex items-center gap-1 font-semibold"><WhatsAppLogo size={compact ? 5.5 : 8.5} /><span>Order on WhatsApp</span></div>
                    <div className="flex items-center gap-1 font-semibold"><span className="rounded-full bg-[#0F766E] text-white inline-flex items-center justify-center font-bold shrink-0" style={{ width: compact ? 5.5 : 8.5, height: compact ? 5.5 : 8.5, fontSize: compact ? '3.5px' : '5.5px' }}>₹</span><span>Pay with any UPI app</span></div>
                    <div className="flex items-center gap-1 font-semibold"><StarCircleBadge size={compact ? 5.5 : 8.5} bg="#F59E0B" /><span>Collect stamps every visit</span></div>
                    <div className="flex items-center gap-1 font-semibold"><MapPinIcon size={compact ? 5.5 : 8.5} /><span>Find us on Google Maps</span></div>
                  </div>
                </div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-[58%] aspect-square bg-white flex items-center justify-center">
                    <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#1A4D2E" ink="#1A4D2E" />
                  </div>
                  <span className={`font-extrabold uppercase tracking-wider text-[#1A4D2E] ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                    SCAN ME
                  </span>
                </div>
              </div>
            </div>
            <MicroFooter compact={compact} color="#A7F3D0" />
          </div>
        </div>
      );

    // 4. Bento Board — exact match to 1_59f79d62.png
    case 'smart-bento-board':
      return (
        <div className={base} style={{ backgroundColor: '#F5F3FF', color: '#1E1B4B' }}>
          <div className={`${pad} flex flex-col gap-1 h-full`}>
            {/* Top spanning purple header tile */}
            <div className="bg-[#6D47D9] text-white rounded-xl px-2 py-1.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <div className={`font-extrabold leading-[1.02] ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                  All of us,
                  <br />
                  one scan
                </div>
                <div className={`opacity-80 uppercase tracking-wider mt-0.5 truncate ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>{ctx.businessName}</div>
              </div>
              <span className={`rounded-full border border-white/60 bg-white/15 font-bold flex items-center justify-center shrink-0 ${compact ? 'w-6 h-6 text-[4px]' : 'w-9 h-9 text-[6.5px]'}`}>
                Logo
              </span>
            </div>

            {/* Middle bento row */}
            <div className="grid grid-cols-[1.35fr_1fr] gap-1 flex-1 min-h-0">
              <div className="bg-white rounded-xl border border-[#EDE9FE] p-1.5 flex flex-col items-center justify-between">
                <div className="w-[90%] aspect-square flex items-center justify-center my-auto">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#6D47D9" />
                </div>
                <span className={`font-extrabold text-[#1E1B4B] ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>Scan me</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex-1 bg-white rounded-xl border border-[#EDE9FE] p-1 flex flex-col items-center justify-center gap-0.5">
                  <GoogleG size={compact ? 11 : 18} />
                  <StarRow size={compact ? 3.8 : 6} />
                  <span className="font-bold opacity-75" style={{ fontSize: compact ? '3.4px' : '5.8px' }}>Reviews</span>
                </div>
                <div className="flex-1 bg-[#EDE9FE] rounded-xl p-1 flex flex-col items-center justify-center gap-0.5">
                  <InstagramLogo size={compact ? 12 : 19} />
                  <span className="font-bold text-[#4C1D95]" style={{ fontSize: compact ? '3.4px' : '5.8px' }}>Follow</span>
                </div>
              </div>
            </div>

            {/* Bottom bento row */}
            <div className="grid grid-cols-[1.35fr_1fr] gap-1 shrink-0">
              <div className="bg-[#DDD6FE] rounded-xl px-1.5 py-1.5 flex flex-col justify-between">
                <span className="font-extrabold text-[#3B0764]" style={{ fontSize: compact ? '3.6px' : '6.2px' }}>Stamp card</span>
                <div className="flex items-center gap-0.5 my-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className={`flex-1 aspect-square rounded-full flex items-center justify-center border ${
                        i < 3 ? 'bg-[#6D47D9] border-[#6D47D9] text-white' : 'border-[#6D47D9]/45 bg-transparent'
                      }`}
                    >
                      {i < 3 && <Star size={compact ? 3.5 : 6} fill="#FFFFFF" color="#FFFFFF" />}
                    </span>
                  ))}
                </div>
                <span className="opacity-65" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>Every visit counts</span>
              </div>
              <div className="bg-white rounded-xl border border-[#EDE9FE] p-1 flex flex-col items-center justify-center gap-0.5">
                <div className="flex items-center justify-center gap-1">
                  <WhatsAppLogo size={compact ? 10 : 16} />
                  <MapPinIcon size={compact ? 10 : 16} />
                </div>
                <span className="font-bold opacity-75 text-center leading-none" style={{ fontSize: compact ? '3px' : '5.2px' }}>Chat &amp; directions</span>
              </div>
            </div>
          </div>
        </div>
      );

    // 5. Shop Front — exact match to 2_7b5e1ac1.png
    case 'smart-shop-front':
      return (
        <div className={base} style={{ backgroundColor: '#FCEEE7', color: '#181818' }}>
          {/* Terracotta & white scalloped awning */}
          <div className={`grid grid-cols-7 w-full shrink-0 ${compact ? 'h-4.5' : 'h-8'}`}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-full rounded-b-full" style={{ backgroundColor: i % 2 === 0 ? '#D94B24' : '#FFFFFF' }} />
            ))}
          </div>
          <div className={`${pad} pt-1 flex-1 flex flex-col items-center justify-between text-center`}>
            {/* Hanging black signboard */}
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

            {/* White storefront window frame */}
            <div className="bg-white rounded-xl border-[1.75px] border-[#181818] p-2 w-full flex-1 my-1.5 flex flex-col items-center justify-between">
              <div className={`font-extrabold leading-tight ${compact ? 'text-[6px]' : 'text-[10.5px]'}`}>
                Our whole shop,
                <br />
                <span className="text-[#D94B24]">in one scan</span>
              </div>
              <QrBox ctx={ctx} widthPct={64} frame="none" ink="#181818" />
              <FiveBrandRow size={compact ? 9 : 15} />
            </div>

            <div className={`font-medium opacity-75 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`}>
              Stamp card, reviews, chat and directions
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    // 6. Editorial — exact match to 2_7b5e1ac1.png
    case 'smart-editorial':
      return (
        <div className={base} style={{ backgroundColor: '#F6F1E7', color: '#181818' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between pb-1 border-b border-[#D8CEBC]">
                <span className={`font-semibold ${compact ? 'text-[4px]' : 'text-[7px]'}`}>{ctx.businessName}</span>
                <span className={`uppercase tracking-[0.14em] opacity-55 ${compact ? 'text-[3.2px]' : 'text-[5.5px]'}`}>OUR SHOP PAGE</span>
              </div>
              <div className={`font-serif leading-[0.92] mt-1.5 ${compact ? 'text-[16px]' : 'text-[30px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                One
                <br />
                <span className="italic text-[#D4623B]">scan.</span>
              </div>
              <div className={`italic opacity-65 mt-1 ${compact ? 'text-[4px]' : 'text-[7px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Everything we offer, on one page
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_0.92fr] gap-2 items-center my-auto">
              <div className={`font-medium ${compact ? 'text-[3.7px]' : 'text-[6.6px]'}`}>
                {[
                  ['01', 'Stamp card'],
                  ['02', 'Google reviews'],
                  ['03', 'Instagram'],
                  ['04', 'Directions'],
                ].map(([num, label], i) => (
                  <div key={num} className={`flex items-center gap-1 py-1 ${i < 3 ? 'border-b border-[#E2D8C7]' : ''}`}>
                    <span className="font-mono text-[#D4623B] font-bold">{num}</span>
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-full aspect-square bg-white border border-[#181818] p-1 flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#181818" />
                </div>
                <span className={`opacity-55 ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>Scan with your camera</span>
              </div>
            </div>

            <div className="border-t border-[#D8CEBC] pt-1 flex items-center justify-between">
              <span className={`italic font-serif ${compact ? 'text-[4.2px]' : 'text-[7.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>{ctx.businessName}</span>
            </div>
            <MicroFooter compact={compact} />
          </div>
        </div>
      );

    // 7. Velvet Night — exact match to 2_7b5e1ac1.png
    case 'smart-velvet-night':
      return (
        <div className={base} style={{ backgroundColor: '#13203B', color: '#F8F4E8' }}>
          {/* Concentric rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[75%] aspect-square rounded-full border border-white/10" />
            <div className="absolute w-[110%] aspect-square rounded-full border border-white/7" />
          </div>
          <div className={`m-2 flex-1 border border-white/15 rounded-sm flex flex-col items-center justify-between text-center relative z-10 ${compact ? 'p-2' : 'p-3.5'}`}>
            <div>
              <div className={`uppercase tracking-[0.2em] text-[#9EB0CC] ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>WELCOME TO</div>
              <div className={`font-serif font-bold mt-0.5 truncate ${compact ? 'text-[6.2px]' : 'text-[10.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>{ctx.businessName}</div>
              <div className={`font-serif italic text-[#DCE5F5] leading-tight mt-1 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Scan to be
                <br />
                one of our regulars
              </div>
            </div>

            <div className="bg-white rounded-md p-1.5 w-[64%] aspect-square flex items-center justify-center shadow-md">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#13203B" />
            </div>

            <div className="flex flex-col items-center gap-1">
              <FiveBrandRow size={compact ? 10 : 16} darkBg />
              <div className={`italic font-serif opacity-70 ${compact ? 'text-[3.5px]' : 'text-[6.2px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Stamp card, reviews, chat and directions
              </div>
            </div>
            <MicroFooter compact={compact} color="#9EB0CC" />
          </div>
        </div>
      );

    // 8. Clean White — exact match to 2_7b5e1ac1.png
    case 'smart-clean-white':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`uppercase tracking-[0.18em] opacity-55 pt-0.5 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>
              {ctx.businessName}
            </div>
            <div className="w-[74%] aspect-square flex items-center justify-center my-auto">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#111816" ink="#111816" />
            </div>
            <div className="w-full flex flex-col items-center gap-1.5">
              <div className={`leading-tight ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                <strong className="font-extrabold">One scan,</strong>
                <br />
                <span className="font-light text-[#475569]">everything about us</span>
              </div>
              <div className="w-full h-px bg-[#E2E8F0]" />
              <FiveBrandRow size={compact ? 9 : 14} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 9. Colour Split — exact match to 3_a78d5c52.png
    case 'smart-colour-split':
      return (
        <div className={base} style={{ backgroundColor: '#F6F2EB', color: '#181818' }}>
          <div className="relative h-full w-full flex flex-col">
            {/* Top sage half */}
            <div className="h-[58%] w-full bg-[#5B736E] text-white p-2.5 flex flex-col justify-start">
              <div className={`uppercase tracking-[0.14em] opacity-80 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-[0.98] mt-1.5 ${compact ? 'text-[12px]' : 'text-[22px]'}`}>
                Scan.
                <br />
                <span className="text-[#C8DBD7]">See it all.</span>
              </div>
            </div>

            {/* Straddling QR card on right */}
            <div className="absolute right-[7%] top-[36%] w-[52%] aspect-square bg-white rounded-sm p-1.5 shadow-md flex items-center justify-center z-10">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#5B736E" />
            </div>

            {/* Bottom ivory half */}
            <div className="h-[42%] w-full p-2.5 flex flex-col justify-between">
              <div className={`space-y-0.5 font-semibold text-[#33413E] mt-1 ${compact ? 'text-[3.6px]' : 'text-[6.5px]'}`}>
                <div>• Stamp card</div>
                <div>• Google reviews</div>
                <div>• Instagram</div>
                <div>• Directions</div>
              </div>
              <div>
                <div className={`opacity-65 ${compact ? 'text-[3.4px]' : 'text-[6px]'}`}>Our page, no app needed</div>
                <MicroFooter compact={compact} />
              </div>
            </div>
          </div>
        </div>
      );

    // 10. App Icons — exact match to 3_a78d5c52.png
    case 'smart-app-icons':
      return (
        <div className={base} style={{ backgroundColor: '#EBF0FF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`font-bold opacity-60 ${compact ? 'text-[3.8px]' : 'text-[6.5px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold leading-[1.08] mt-0.5 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                Find us everywhere,
                <br />
                <span className="text-[#1E3A8A]">with one scan</span>
              </div>
            </div>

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

            <div className="w-[58%] aspect-square bg-white rounded-lg p-1 flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#0F172A" ink="#1E3A8A" />
            </div>

            <div>
              <div className={`font-semibold text-[#1E3A8A] opacity-80 ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>
                Plus a stamp card for our regulars
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 11. Brand Orbit — exact match to 3_a78d5c52.png
    case 'smart-brand-orbit':
      return (
        <div className={base} style={{ backgroundColor: '#FDF0F5', color: '#24111D' }}>
          {/* Concentric pale ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[78%] aspect-square rounded-full border border-[#F7C9DA]/80 bg-[#FCE6EF]/50" />
          </div>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center relative z-10`}>
            <div className={`leading-[1.06] ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
              <strong className="font-extrabold">Scan once,</strong>
              <br />
              <span className="italic font-serif font-bold text-[#C9366E]" style={{ fontFamily: 'var(--font-serif)' }}>find us everywhere</span>
            </div>

            {/* QR orbited by 4 labelled circular brand marks */}
            <div className="relative w-full flex-1 flex items-center justify-center my-0.5">
              <div className="absolute top-0 left-0 flex flex-col items-center">
                <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                  <GoogleG size={compact ? 11 : 17} />
                </span>
                <span className="font-bold text-[#C9366E]" style={{ fontSize: compact ? '3px' : '5px' }}>Rate</span>
              </div>
              <div className="absolute top-0 right-0 flex flex-col items-center">
                <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                  <InstagramLogo size={compact ? 11 : 17} />
                </span>
                <span className="font-bold text-[#C9366E]" style={{ fontSize: compact ? '3px' : '5px' }}>Follow</span>
              </div>
              <div className="absolute bottom-0 left-0 flex flex-col items-center">
                <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                  <WhatsAppLogo size={compact ? 11 : 17} />
                </span>
                <span className="font-bold text-[#C9366E]" style={{ fontSize: compact ? '3px' : '5px' }}>Chat</span>
              </div>
              <div className="absolute bottom-0 right-0 flex flex-col items-center">
                <span className={`rounded-full bg-white shadow-xs flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-9 h-9'}`}>
                  <MapPinIcon size={compact ? 11 : 17} />
                </span>
                <span className="font-bold text-[#C9366E]" style={{ fontSize: compact ? '3px' : '5px' }}>Visit</span>
              </div>

              <div className="w-[56%] aspect-square bg-white rounded-md p-1 shadow-xs flex items-center justify-center">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#C9366E" />
              </div>
            </div>

            <div>
              <div className={`font-extrabold ${compact ? 'text-[5.2px]' : 'text-[9px]'}`}>{ctx.businessName}</div>
              <div className={`opacity-60 ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>Our page: stamps, reviews, chat and directions</div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 12. Privilege Card — exact match to 3_a78d5c52.png
    case 'smart-privilege-card':
      return (
        <div className={base} style={{ backgroundColor: '#F7F9F8', color: '#0B3A32' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`uppercase tracking-[0.18em] opacity-55 ${compact ? 'text-[3.3px]' : 'text-[5.8px]'}`}>FOR OUR REGULARS</div>
              <div className={`font-serif font-semibold leading-tight mt-0.5 ${compact ? 'text-[10px]' : 'text-[18px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Become a regular
              </div>
            </div>

            {/* Dark-forest horizontal members card */}
            <div className="w-full rounded-xl bg-[#0B3A32] text-white p-2 shadow-md flex flex-col gap-1.5 text-left">
              <div className="flex items-center justify-between">
                <span className={`font-serif font-semibold truncate ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {ctx.businessName}
                </span>
                <span className="uppercase tracking-[0.12em] opacity-70 shrink-0" style={{ fontSize: compact ? '2.8px' : '4.8px' }}>PRIVILEGE CARD</span>
              </div>
              <div className="flex items-center gap-2">
                <EmvChip width={compact ? 14 : 22} />
                <div className="grid grid-cols-5 gap-1 flex-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      className={`aspect-square rounded-full flex items-center justify-center border ${
                        i < 3 ? 'bg-white border-white text-[#0B3A32]' : 'border-white/40'
                      }`}
                    >
                      {i < 3 && <Star size={compact ? 3.5 : 5.5} fill="#0B3A32" color="#0B3A32" />}
                      {i === 9 && <Heart size={compact ? 3.5 : 5.5} className="text-white/80" />}
                    </span>
                  ))}
                </div>
              </div>
              <div className="italic opacity-70" style={{ fontFamily: 'var(--font-serif)', fontSize: compact ? '3px' : '5.2px' }}>
                Every visit earns a stamp
              </div>
            </div>

            <div className="w-[54%] aspect-square bg-white rounded-md border border-[#0B3A32] p-1 flex items-center justify-center">
              <QrBox ctx={ctx} widthPct={100} frame="none" ink="#0B3A32" />
            </div>

            <div>
              <div className={`italic font-serif opacity-75 ${compact ? 'text-[3.8px]' : 'text-[6.8px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                Scan at the counter on every visit
              </div>
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 13. Big Buttons — exact match to 4_e9dd7ea6.png
    case 'smart-big-buttons':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className={`font-extrabold leading-[1.06] ${compact ? 'text-[9.5px]' : 'text-[17px]'}`}>
                Reviews, reels,
                <br />
                <span className="text-[#007A68]">routes &amp; more</span>
              </div>
              <div className={`opacity-55 mt-0.5 ${compact ? 'text-[3.2px]' : 'text-[5.8px]'}`}>
                Everything on one page, one scan away
              </div>
            </div>

            <div className="grid grid-cols-[1.15fr_0.85fr] gap-1.5 items-center my-auto">
              <div className="flex flex-col gap-1">
                {[
                  { title: 'Reviews', desc: 'Rate us on Google', icon: <GoogleG size={compact ? 8 : 13} />, bg: '#EFFAF6' },
                  { title: 'Instagram', desc: 'Watch & follow', icon: <InstagramLogo size={compact ? 8 : 13} />, bg: '#FDF2F8' },
                  { title: 'WhatsApp', desc: 'Chat with us', icon: <WhatsAppLogo size={compact ? 8 : 13} />, bg: '#F0FDF4' },
                  { title: 'Directions', desc: 'Find your way here', icon: <MapPinIcon size={compact ? 8 : 13} />, bg: '#EFFAF6' },
                ].map((btn) => (
                  <div key={btn.title} className="flex items-center gap-1 rounded-full px-1.5 py-1" style={{ backgroundColor: btn.bg }}>
                    <span className="rounded-full bg-white p-[2px] flex items-center justify-center shrink-0 shadow-2xs">{btn.icon}</span>
                    <div className="min-w-0 leading-none">
                      <div className="font-bold truncate" style={{ fontSize: compact ? '3.7px' : '6.4px' }}>{btn.title}</div>
                      <div className="opacity-55 truncate mt-[1px]" style={{ fontSize: compact ? '2.6px' : '4.6px' }}>{btn.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <span className={`font-extrabold ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>Scan me</span>
                <div className="w-full aspect-square bg-white flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="corners" accent="#0F172A" ink="#007A68" />
                </div>
                <span className={`text-center opacity-55 leading-tight ${compact ? 'text-[3px]' : 'text-[5.2px]'}`}>Opens our page<br />no app needed</span>
              </div>
            </div>

            <div className="text-center">
              <BrandText ctx={ctx} className={`font-extrabold ${compact ? 'text-[5px]' : 'text-[8.5px]'}`} />
              <MicroFooter compact={compact} />
            </div>
          </div>
        </div>
      );

    // 14. Shop Bill — exact match to 4_e9dd7ea6.png
    case 'smart-shop-bill':
      return (
        <div className={base} style={{ backgroundColor: '#D97706', color: '#1C1917' }}>
          <div className="p-2 flex-1 flex flex-col">
            <div
              className="bg-white flex-1 px-2 py-2.5 flex flex-col justify-between font-mono shadow-sm"
              style={{
                clipPath:
                  'polygon(0% 2%, 4% 0%, 8% 2%, 12% 0%, 16% 2%, 20% 0%, 24% 2%, 28% 0%, 32% 2%, 36% 0%, 40% 2%, 44% 0%, 48% 2%, 52% 0%, 56% 2%, 60% 0%, 64% 2%, 68% 0%, 72% 2%, 76% 0%, 80% 2%, 84% 0%, 88% 2%, 92% 0%, 96% 2%, 100% 0%, 100% 98%, 96% 100%, 92% 98%, 88% 100%, 84% 98%, 80% 100%, 76% 98%, 72% 100%, 68% 98%, 64% 100%, 60% 98%, 56% 100%, 52% 98%, 48% 100%, 44% 98%, 40% 100%, 36% 98%, 32% 100%, 28% 98%, 24% 100%, 20% 98%, 16% 100%, 12% 98%, 8% 100%, 4% 98%, 0% 100%)',
              }}
            >
              <div>
                <div className={`text-center font-extrabold uppercase tracking-tight ${compact ? 'text-[8.5px]' : 'text-[14.5px]'}`}>{ctx.businessName}</div>
                <div className={`text-center opacity-55 ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>Your neighbourhood store</div>
                <div className="border-b border-dashed border-[#A8A29E] my-1" />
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
                <div className={`flex justify-between font-extrabold ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                  <span>TOTAL</span><span className="text-[#D97706]">1 SCAN</span>
                </div>
              </div>

              <div className="w-[56%] mx-auto aspect-square flex items-center justify-center my-0.5">
                <QrBox ctx={ctx} widthPct={100} frame="none" ink="#1C1917" />
              </div>

              <div className={`text-center opacity-70 font-bold ${compact ? 'text-[3.1px]' : 'text-[5.5px]'}`}>
                THANK YOU, VISIT AGAIN
              </div>
            </div>
          </div>
        </div>
      );

    // 15. Signal Arrow — exact match to 4_e9dd7ea6.png
    case 'smart-signal-arrow':
      return (
        <div className={base} style={{ backgroundColor: '#FFFFFF', color: '#111816' }}>
          <div className="flex-1 p-2 pb-1 flex flex-col justify-between relative">
            {/* Top-right vertical yellow block with diagonal arrow */}
            <div className="absolute top-0 right-2 w-[16%] h-[32%] bg-[#FDE028] flex items-end justify-center pb-1.5">
              <ArrowDownLeft size={compact ? 11 : 18} strokeWidth={2.6} />
            </div>

            <div className="pr-[20%]">
              <div className={`uppercase font-bold opacity-60 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}>{ctx.businessName}</div>
              <div className={`font-extrabold uppercase leading-[1.0] mt-1 ${compact ? 'text-[8.5px]' : 'text-[15px]'}`}>
                SCAN FOR
                <br />
                OUR SHOP PAGE
              </div>
            </div>

            <div className="grid grid-cols-[1.3fr_0.5fr] gap-1 items-center my-auto">
              <div className="flex flex-col items-start gap-0.5">
                <div className="w-full aspect-square flex items-center justify-center">
                  <QrBox ctx={ctx} widthPct={100} frame="none" ink="#111816" />
                </div>
                <span className={`font-extrabold uppercase tracking-wider ${compact ? 'text-[3.6px]' : 'text-[6.2px]'}`}>SCAN HERE</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <GoogleG size={compact ? 9 : 14} />
                <InstagramLogo size={compact ? 9 : 14} />
                <WhatsAppLogo size={compact ? 9 : 14} />
                <MapPinIcon size={compact ? 9 : 14} />
              </div>
            </div>
          </div>

          {/* Bottom full-width yellow signal bar */}
          <div className="bg-[#FDE028] px-2 py-2 flex items-center justify-between gap-1 shrink-0">
            <div className="min-w-0">
              <div className={`font-extrabold leading-tight ${compact ? 'text-[4.8px]' : 'text-[8.5px]'}`}>
                Stamp card, reviews &amp; more
              </div>
              <div className={`opacity-80 leading-tight mt-0.5 ${compact ? 'text-[2.9px]' : 'text-[5px]'}`}>
                Collect stamps, rate us, follow us and find your way here.
              </div>
            </div>
            <ArrowUpLeft size={compact ? 18 : 30} strokeWidth={2.8} className="shrink-0" />
          </div>
        </div>
      );

    default:
      return null;
  }
}
