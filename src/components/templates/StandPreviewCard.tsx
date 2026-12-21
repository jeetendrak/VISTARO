import React from 'react';
import {
  Wifi,
  Star,
  Instagram,
  Phone,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  IndianRupee,
  Radio,
  Coffee,
  Gift,
  Check,
  Navigation,
  ArrowDown,
} from 'lucide-react';
import {
  BrandDetails,
  CounterBlocksState,
  DestinationDetails,
  DestinationType,
  QrCenterMode,
  QrFrameMode,
  QrInkMode,
  QrPattern,
  StandTemplate,
  StandTheme,
} from '../../types/vistaro';
import { resolveQrInk } from '../../data/themes';
import { StyledQrCode } from '../qr/StyledQrCode';

interface StandPreviewCardProps {
  template: StandTemplate;
  theme: StandTheme;
  destination: DestinationType;
  qrPayload: string;
  isSample?: boolean;
  brand: BrandDetails;
  destDetails: DestinationDetails;
  blocks: CounterBlocksState;
  headline: string;
  subtext: string;
  footer: string;
  labelText: string;
  qrPattern: QrPattern;
  qrCenter: QrCenterMode;
  qrInkMode: QrInkMode;
  qrFrame: QrFrameMode;
  compact?: boolean;
}

function getDestinationIcon(dest: DestinationType, size = 14) {
  switch (dest) {
    case 'wifi':
      return <Wifi size={size} />;
    case 'upi':
      return <IndianRupee size={size} />;
    case 'review':
      return <Star size={size} />;
    case 'instagram':
      return <Instagram size={size} />;
    case 'maps':
      return <MapPin size={size} />;
    case 'whatsapp':
      return <MessageCircle size={size} />;
    case 'website':
      return <Globe size={size} />;
    default:
      return <Sparkles size={size} />;
  }
}

export const StandPreviewCard: React.FC<StandPreviewCardProps> = ({
  template,
  theme,
  destination,
  qrPayload,
  isSample = false,
  brand,
  destDetails,
  blocks,
  headline,
  subtext,
  footer,
  labelText,
  qrPattern,
  qrCenter,
  qrInkMode,
  qrFrame,
  compact = false,
}) => {
  const businessName = brand.businessName.trim() || 'Your Business';
  const qrInk = resolveQrInk(theme, qrInkMode);
  const effectiveFrame: QrFrameMode =
    qrFrame === 'auto'
      ? template.archetype === 'classic-corners' || template.archetype === 'guest-access-pass'
        ? 'corners'
        : template.archetype === 'bold-band' || template.archetype === 'big-wifi-type'
          ? 'border'
          : 'none'
      : qrFrame;

  const wifiSsid = destDetails.wifiSsid.trim() || 'Shop_Guest';
  const wifiPass = destDetails.wifiPassword || 'samplepass';
  const contactItems = [
    brand.instagram && { icon: <Instagram size={compact ? 6 : 10} />, text: brand.instagram.startsWith('@') ? brand.instagram : `@${brand.instagram}` },
    brand.phone && { icon: <Phone size={compact ? 6 : 10} />, text: brand.phone },
    brand.website && { icon: <Globe size={compact ? 6 : 10} />, text: brand.website.replace(/^https?:\/\//, '') },
    brand.email && { icon: <Mail size={compact ? 6 : 10} />, text: brand.email },
    brand.address && { icon: <MapPin size={compact ? 6 : 10} />, text: brand.address },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; text: string }>;

  const qrSizePx = compact ? 74 : 132;
  const samplePill = isSample && compact ? 'Sample QR' : null;
  const qrNode = (customSize?: number, customFrame?: QrFrameMode) => (
    <div style={{ width: customSize ?? qrSizePx, height: customSize ?? qrSizePx }} className="mx-auto shrink-0">
      <StyledQrCode
        value={qrPayload}
        size={customSize ?? qrSizePx}
        inkColor={qrInk}
        bgColor="#FFFFFF"
        pattern={qrPattern}
        centerMode={qrCenter}
        logoDataUrl={brand.logoDataUrl}
        centerGlyph={getDestinationIcon(destination, compact ? 10 : 16)}
        frame={customFrame ?? effectiveFrame}
        frameAccent={theme.isDark ? theme.accent : theme.accent}
        frameTagText={labelText || 'SCAN ME'}
        sampleLabel={samplePill}
      />
    </div>
  );

  const brandMark = (textColor?: string, sizeClass?: string) => {
    if (!blocks.showBrand) return null;
    if (brand.logoDataUrl) {
      return (
        <img
          src={brand.logoDataUrl}
          alt={businessName}
          className={`${compact ? 'h-4 max-w-[60px]' : 'h-7 max-w-[110px]'} object-contain mx-auto`}
        />
      );
    }
    return (
      <span
        className={`font-semibold tracking-wide truncate block ${sizeClass || (compact ? 'text-[7px]' : 'text-[11px]')}`}
        style={{ color: textColor || theme.ink }}
      >
        {businessName}
      </span>
    );
  };

  // Scale wrapper for crisp 2:3 vertical aspect ratio
  const pad = compact ? 'p-2.5' : 'p-5';
  const baseCard = `relative w-full h-full overflow-hidden flex flex-col justify-between select-none ${compact ? 'rounded-md' : 'rounded-none'}`;

  switch (template.archetype) {
    case 'plain-wifi':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              <div
                className={`uppercase tracking-[0.22em] font-semibold ${compact ? 'text-[5px]' : 'text-[9px]'}`}
                style={{ color: theme.muted }}
              >
                GUEST NETWORK
              </div>
              <div
                className={`font-extrabold tracking-tight leading-none mt-1 ${compact ? 'text-[22px]' : 'text-[44px]'}`}
                style={{ color: theme.ink, fontFamily: 'var(--font-display)' }}
              >
                {headline || 'WiFi'}
              </div>
              <div className={`w-full h-px ${compact ? 'my-1.5' : 'my-3'}`} style={{ backgroundColor: `${theme.ink}40` }} />
              <div className={`font-mono ${compact ? 'text-[6px]' : 'text-[10.5px]'}`} style={{ color: theme.ink }}>
                Network: {wifiSsid}
              </div>
            </div>

            <div className="my-auto">{qrNode(compact ? 68 : 138, effectiveFrame === 'none' ? 'corners' : effectiveFrame)}</div>

            <div className="w-full">
              <div className={`${compact ? 'text-[5.5px]' : 'text-[10px]'}`} style={{ color: theme.muted }}>
                {subtext || 'Point your camera at the code'}
              </div>
              {blocks.showBrand && (
                <div className={`${compact ? 'text-[6px] mt-1' : 'text-[10px] mt-2'} uppercase tracking-[0.14em] font-semibold`}>
                  {brandMark()}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'guest-access-pass':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between">
                <div className={`uppercase font-bold tracking-wider ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{brandMark()}</div>
                <span className={`font-bold px-1.5 py-0.5 rounded ${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
                  {labelText || 'FREE'}
                </span>
              </div>
              <div className={`font-extrabold leading-[0.95] mt-1.5 ${compact ? 'text-[13px]' : 'text-[26px]'}`} style={{ color: theme.accent }}>
                {headline || 'GUEST WIFI'}
              </div>
              <div className={`${compact ? 'text-[5px] mt-0.5' : 'text-[9.5px] mt-1'}`} style={{ color: theme.muted }}>
                {subtext}
              </div>
            </div>

            <div className="my-auto">{qrNode(compact ? 66 : 128, 'corners')}</div>

            <div className={`grid grid-cols-2 gap-1.5 border-t pt-2 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ borderColor: `${theme.accent}30` }}>
              <div>
                <div className="uppercase tracking-wider opacity-60">Network</div>
                <div className="font-mono font-semibold truncate">{wifiSsid}</div>
              </div>
              <div>
                <div className="uppercase tracking-wider opacity-60">Password</div>
                <div className="font-mono font-semibold truncate">{wifiPass}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'matte-charcoal':
    case 'upi-dark':
    case 'velvet-night':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.isDark ? theme.bg : '#151C1B', color: '#F7FAF9' }}>
          <div className={`${pad} flex flex-col justify-between items-center h-full text-center`}>
            <div className="w-full flex items-center justify-between">
              <div className={`uppercase tracking-widest opacity-80 ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                {brandMark('#F7FAF9')}
              </div>
              <span
                className={`px-1.5 py-0.5 rounded font-semibold ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}
                style={{ backgroundColor: `${theme.isDark ? theme.accent : '#36C29B'}25`, color: theme.isDark ? theme.accent : '#5CE1BA' }}
              >
                {labelText || 'SCAN'}
              </span>
            </div>

            <div className="w-full">
              <div
                className={`mx-auto rounded-full flex items-center justify-center mb-1.5 ${compact ? 'w-5 h-5' : 'w-9 h-9'}`}
                style={{ backgroundColor: `${theme.isDark ? theme.accent : '#36C29B'}20`, color: theme.isDark ? theme.accent : '#5CE1BA' }}
              >
                {getDestinationIcon(destination, compact ? 10 : 18)}
              </div>
              <div
                className={`font-bold leading-tight ${compact ? 'text-[10px]' : 'text-[19px]'}`}
                style={{ fontFamily: template.archetype === 'velvet-night' ? 'var(--font-serif)' : 'var(--font-display)' }}
              >
                {headline}
              </div>
              <div className={`opacity-70 mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`}>{subtext}</div>
            </div>

            <div className="p-2 rounded-xl bg-white shadow-sm">{qrNode(compact ? 58 : 114, 'none')}</div>

            <div className="w-full">
              {destination === 'wifi' && (
                <div className={`grid grid-cols-2 gap-1 mb-1.5 text-left ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>
                  <div className="rounded px-1.5 py-1 bg-white/10">
                    <div className="opacity-60 uppercase">Network</div>
                    <div className="font-mono truncate">{wifiSsid}</div>
                  </div>
                  <div className="rounded px-1.5 py-1 bg-white/10">
                    <div className="opacity-60 uppercase">Password</div>
                    <div className="font-mono truncate">{wifiPass}</div>
                  </div>
                </div>
              )}
              <div className={`opacity-70 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>{footer}</div>
            </div>
          </div>
        </div>
      );

    case 'bold-band':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${compact ? 'px-2.5 pt-2.5 pb-2' : 'px-5 pt-5 pb-4'} text-center`} style={{ backgroundColor: theme.accent, color: theme.isDark ? '#111816' : '#FFFFFF' }}>
            <div className={`opacity-90 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>{brandMark(theme.isDark ? '#111816' : '#FFFFFF')}</div>
            <div className={`font-extrabold leading-tight mt-1 ${compact ? 'text-[10px]' : 'text-[20px]'}`}>{headline}</div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9.5px]'}`}>{subtext}</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="my-auto">{qrNode(compact ? 66 : 128, 'corners')}</div>
            <div className="flex flex-col items-center gap-1">
              <span
                className={`px-2 py-0.5 rounded font-bold tracking-wider uppercase ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}
                style={{ backgroundColor: theme.accent, color: theme.isDark ? '#111816' : '#FFFFFF' }}
              >
                {labelText || 'SCAN ME'}
              </span>
              {blocks.showShortLink && (
                <div className={`font-mono opacity-70 truncate max-w-full ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>
                  {destination === 'wifi' ? `Network: ${wifiSsid}` : brand.website || businessName}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'stamp-card':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.accentSoft, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between h-full text-center`}>
            <div>
              {brandMark(theme.accent)}
              <div className={`font-extrabold leading-tight mt-1 ${compact ? 'text-[10px]' : 'text-[19px]'}`} style={{ color: theme.accent }}>
                {headline || 'Collect stamps, get rewarded'}
              </div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>

            <div className="flex items-center justify-center gap-1 my-1.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded-full flex items-center justify-center font-bold border ${compact ? 'w-3 h-3 text-[5px]' : 'w-5 h-5 text-[9px]'}`}
                  style={{
                    backgroundColor: i === 0 ? '#FEF0A4' : '#FFFFFF',
                    borderColor: i === 0 ? '#D4A81E' : `${theme.accent}40`,
                    color: '#5C4300',
                  }}
                >
                  {i === 0 ? '★' : ''}
                </span>
              ))}
            </div>

            <div className="bg-white rounded-xl p-2 shadow-xs border border-dashed mx-auto" style={{ borderColor: `${theme.accent}45` }}>
              {qrNode(compact ? 58 : 114, 'none')}
            </div>

            <div className={`font-medium ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{footer}</div>
          </div>
        </div>
      );

    case 'phone-preview':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.surface, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`font-extrabold leading-tight ${compact ? 'text-[9.5px]' : 'text-[18px]'}`}>{headline}</div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>

            <div className="grid grid-cols-2 gap-2 items-center my-auto">
              <div className="rounded-xl border-2 bg-white p-1.5 flex flex-col gap-1 shadow-xs" style={{ borderColor: theme.ink }}>
                <div className="h-1.5 w-6 rounded-full mx-auto opacity-30" style={{ backgroundColor: theme.ink }} />
                <div className="rounded-md p-1 text-center font-bold text-white" style={{ backgroundColor: theme.accent, fontSize: compact ? '4px' : '7px' }}>
                  Stamp card 1/6
                </div>
                {['Reviews', 'Instagram', 'WhatsApp'].map((item) => (
                  <div key={item} className="rounded px-1 py-0.5 bg-[#F3F6F5] text-center font-medium" style={{ fontSize: compact ? '4px' : '7px' }}>
                    {item}
                  </div>
                ))}
              </div>
              <div className="text-center">
                <div className={`font-semibold mb-1 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>
                  {labelText || 'Scan to open'}
                </div>
                <div className="bg-white rounded-lg p-1 shadow-xs inline-block">{qrNode(compact ? 48 : 96, 'corners')}</div>
              </div>
            </div>

            <div className="text-center">{brandMark()}</div>
          </div>
        </div>
      );

    case 'shopping-list':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.accent, color: '#FFFFFF' }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="text-center">
              <div className={`opacity-90 ${compact ? 'text-[5px]' : 'text-[9px]'}`}>{brandMark('#FFFFFF')}</div>
              <div className={`font-extrabold leading-tight mt-0.5 ${compact ? 'text-[10px]' : 'text-[18px]'}`}>{headline}</div>
            </div>
            <div className="bg-white text-[#101815] rounded-xl p-2.5 flex flex-col items-center gap-1.5 shadow-sm my-auto">
              <div className="w-full space-y-1 border-b border-dashed border-gray-200 pb-1.5">
                {['Digital stamp card', 'Reviews & directions', 'Chat on WhatsApp'].map((row) => (
                  <div key={row} className={`flex items-center gap-1 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>
                    <Check size={compact ? 6 : 10} style={{ color: theme.accent }} />
                    <span>{row}</span>
                  </div>
                ))}
              </div>
              {qrNode(compact ? 52 : 102, 'none')}
            </div>
            <div className={`text-center opacity-85 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>{footer}</div>
          </div>
        </div>
      );

    case 'shop-front':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`grid grid-cols-6 ${compact ? 'h-3' : 'h-6'} w-full`}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ backgroundColor: i % 2 === 0 ? theme.accent : '#FFFFFF' }} className="h-full rounded-b-md" />
            ))}
          </div>
          <div className={`${pad} flex-1 flex flex-col justify-between items-center text-center`}>
            <div>
              <div className={`font-extrabold uppercase tracking-wide ${compact ? 'text-[9px]' : 'text-[17px]'}`} style={{ color: theme.accent }}>
                {businessName}
              </div>
              <div className={`${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{headline}</div>
            </div>
            <div className="p-2 rounded-xl border-2 bg-white shadow-xs" style={{ borderColor: theme.accent }}>
              {qrNode(compact ? 60 : 118, 'none')}
            </div>
            <div className={`font-medium ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{subtext}</div>
          </div>
        </div>
      );

    case 'editorial':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="flex items-start justify-between">
              <div className={`font-serif font-bold leading-[0.95] ${compact ? 'text-[14px]' : 'text-[30px]'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                {headline}
              </div>
              <span className={`font-mono uppercase ${compact ? 'text-[4px]' : 'text-[8px]'}`} style={{ color: theme.muted }}>
                {labelText}
              </span>
            </div>
            <div className="w-full h-px" style={{ backgroundColor: `${theme.ink}25` }} />
            <div className="my-auto mx-auto">{qrNode(compact ? 62 : 124, effectiveFrame)}</div>
            <div className="border-t pt-2 flex items-center justify-between" style={{ borderColor: `${theme.ink}25` }}>
              <div className={`truncate max-w-[65%] ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>
                {subtext}
              </div>
              <div>{brandMark(theme.ink, compact ? 'text-[5px]' : 'text-[9px]')}</div>
            </div>
          </div>
        </div>
      );

    case 'colour-split':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className="flex-[0.42] flex flex-col justify-center px-3 text-center" style={{ backgroundColor: theme.accent, color: theme.isDark ? '#111816' : '#FFFFFF' }}>
            <div className={`font-extrabold leading-tight ${compact ? 'text-[11px]' : 'text-[24px]'}`}>{headline}</div>
            <div className={`opacity-85 mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`}>{subtext}</div>
          </div>
          <div className="flex-[0.58] flex flex-col items-center justify-between p-3 bg-white">
            <div className="my-auto">{qrNode(compact ? 60 : 122, 'none')}</div>
            <div className="text-center">{brandMark('#111816')}</div>
          </div>
        </div>
      );

    case 'cafe-cup':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="flex flex-col items-center">
              <Coffee size={compact ? 18 : 34} style={{ color: theme.accent }} />
              <div className={`font-bold mt-1 ${compact ? 'text-[12px]' : 'text-[26px]'}`} style={{ fontFamily: 'var(--font-script)', color: theme.ink }}>
                {headline}
              </div>
              <div className={`${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            <div className="p-1.5 rounded-xl bg-white shadow-xs">{qrNode(compact ? 60 : 118, 'corners')}</div>
            <div className="w-full">
              {destination === 'wifi' && (
                <div className={`font-mono ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>Network: {wifiSsid}</div>
              )}
              <div className="mt-0.5">{brandMark()}</div>
            </div>
          </div>
        </div>
      );

    case 'hotel-lobby':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className={`uppercase tracking-[0.2em] ${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ color: theme.muted }}>
              {businessName}
            </div>
            <div>
              <div className={`mx-auto rounded-full flex items-center justify-center mb-1 ${compact ? 'w-6 h-6' : 'w-11 h-11'}`} style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
                {getDestinationIcon(destination, compact ? 11 : 20)}
              </div>
              <div className={`font-serif font-semibold leading-tight ${compact ? 'text-[10px]' : 'text-[20px]'}`} style={{ fontFamily: 'var(--font-serif)', color: theme.accent }}>
                {headline}
              </div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            {qrNode(compact ? 58 : 112, 'border')}
            {destination === 'wifi' ? (
              <div className={`grid grid-cols-2 gap-2 w-full border-t pt-1.5 ${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ borderColor: `${theme.accent}30` }}>
                <div>
                  <div className="opacity-60">NETWORK</div>
                  <div className="font-mono font-semibold truncate">{wifiSsid}</div>
                </div>
                <div>
                  <div className="opacity-60">PASSWORD</div>
                  <div className="font-mono font-semibold truncate">{wifiPass}</div>
                </div>
              </div>
            ) : (
              <div className={`${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{footer}</div>
            )}
          </div>
        </div>
      );

    case 'big-wifi-type':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`h-1.5 w-full`} style={{ backgroundColor: theme.accent }} />
          <div className={`${pad} flex flex-col justify-between h-full`}>
            <div className="flex items-start justify-between">
              <div className={`font-extrabold leading-none ${compact ? 'text-[16px]' : 'text-[34px]'}`}>{headline || 'WIFI'}</div>
              <span className={`font-bold px-1.5 py-0.5 rounded text-white ${compact ? 'text-[4px]' : 'text-[8px]'}`} style={{ backgroundColor: theme.accent }}>
                {labelText || 'FREE'}
              </span>
            </div>
            <div className="bg-white rounded-xl p-2 shadow-xs border self-end" style={{ borderColor: `${theme.accent}40` }}>
              {qrNode(compact ? 58 : 116, 'none')}
            </div>
            <div className={`border-t pt-1.5 flex items-center justify-between ${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ borderColor: `${theme.ink}20` }}>
              <span className="font-mono truncate">{destination === 'wifi' ? `NET: ${wifiSsid}` : businessName}</span>
              <span className="font-bold uppercase" style={{ color: theme.accent }}>{subtext.slice(0, 14)}</span>
            </div>
          </div>
        </div>
      );

    case 'bistro-table':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className="m-2 flex-1 border rounded-sm flex flex-col items-center justify-between p-2.5 text-center" style={{ borderColor: `${theme.accent}50` }}>
            <div className={`uppercase tracking-widest ${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ color: theme.muted }}>
              {businessName}
            </div>
            <div className={`font-serif italic font-semibold leading-tight ${compact ? 'text-[11px]' : 'text-[22px]'}`} style={{ fontFamily: 'var(--font-serif)', color: theme.accent }}>
              {headline}
            </div>
            <div className="p-1 bg-white rounded-md">{qrNode(compact ? 56 : 110, 'none')}</div>
            <div className={`${compact ? 'text-[4.5px]' : 'text-[8px]'}`} style={{ color: theme.muted }}>{footer}</div>
          </div>
        </div>
      );

    case 'connect-with-us':
    case 'floral-band':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.surface, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between items-center h-full text-center`}>
            <div>
              <div className={`font-bold leading-none ${compact ? 'text-[12px]' : 'text-[26px]'}`} style={{ fontFamily: 'var(--font-script)', color: theme.accent }}>
                {headline}
              </div>
              <div className={`${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            <div className="flex items-center justify-center gap-2 w-full my-auto">
              <div className="p-1.5 rounded-t-full bg-white shadow-xs border" style={{ borderColor: `${theme.accent}35` }}>
                {qrNode(compact ? 52 : 104, 'none')}
              </div>
              {blocks.showContacts && contactItems.length > 0 && (
                <div className={`text-left space-y-1 max-w-[45%] ${compact ? 'text-[4px]' : 'text-[8px]'}`}>
                  {contactItems.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1 truncate">
                      <span style={{ color: theme.accent }}>{item.icon}</span>
                      <span className="truncate">{item.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="w-full">{brandMark(theme.accent)}</div>
          </div>
        </div>
      );

    case 'upi-classic':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${compact ? 'p-2' : 'p-3.5'} text-center text-white`} style={{ backgroundColor: theme.accent }}>
            <div className={`font-bold ${compact ? 'text-[9px]' : 'text-[16px]'}`}>{headline}</div>
            <div className={`opacity-85 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>{businessName}</div>
          </div>
          <div className={`${pad} flex-1 flex flex-col items-center justify-between text-center`}>
            <div className="my-auto">{qrNode(compact ? 64 : 126, 'corners')}</div>
            <div className="w-full">
              <div className={`font-mono font-semibold truncate ${compact ? 'text-[5px]' : 'text-[9.5px]'}`} style={{ color: theme.accent }}>
                {destDetails.upiId || 'sample@okaxis'}
              </div>
              <div className={`flex items-center justify-center gap-1.5 mt-1 font-bold opacity-70 ${compact ? 'text-[4.5px]' : 'text-[8px]'}`}>
                <span>GPay</span>
                <span>·</span>
                <span>PhonePe</span>
                <span>·</span>
                <span>Paytm</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'review-stars':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              {brandMark()}
              <div className="flex items-center justify-center gap-0.5 mt-1.5 text-[#F5A623]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={compact ? 9 : 16} fill="#F5A623" />
                ))}
              </div>
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[10px]' : 'text-[19px]'}`}>{headline}</div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            <div className="my-auto">{qrNode(compact ? 62 : 122, 'corners')}</div>
            <div className={`font-semibold ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.accent }}>{footer}</div>
          </div>
        </div>
      );

    case 'insta-gradient':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`h-1.5 w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045]`} />
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`mx-auto rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-10 h-10'}`}>
                <Instagram size={compact ? 12 : 20} />
              </div>
              <div className={`font-extrabold mt-1.5 leading-tight ${compact ? 'text-[9.5px]' : 'text-[18px]'}`}>{headline}</div>
              <div className={`font-mono font-semibold mt-0.5 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`} style={{ color: theme.accent }}>
                @{destDetails.instagramHandle.replace(/^@/, '') || brand.instagram.replace(/^@/, '') || 'yourshop'}
              </div>
            </div>
            <div className="my-auto">{qrNode(compact ? 60 : 118, 'corners')}</div>
            <div className={`${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>{subtext}</div>
          </div>
        </div>
      );

    case 'maps-pin':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`mx-auto rounded-full flex items-center justify-center ${compact ? 'w-6 h-6' : 'w-11 h-11'}`} style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
                <Navigation size={compact ? 11 : 20} />
              </div>
              <div className={`font-extrabold mt-1.5 leading-tight ${compact ? 'text-[9.5px]' : 'text-[18px]'}`}>{headline}</div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            <div className="my-auto">{qrNode(compact ? 62 : 122, 'corners')}</div>
            <div className="w-full">
              {brand.address && <div className={`truncate mb-0.5 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`}>{brand.address}</div>}
              {brandMark(theme.accent)}
            </div>
          </div>
        </div>
      );

    case 'whatsapp-bubble':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.surface, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div>
              <div className={`mx-auto rounded-full flex items-center justify-center text-white ${compact ? 'w-6 h-6' : 'w-11 h-11'}`} style={{ backgroundColor: '#128C4A' }}>
                <MessageCircle size={compact ? 12 : 20} />
              </div>
              <div className={`font-extrabold mt-1.5 leading-tight ${compact ? 'text-[9.5px]' : 'text-[18px]'}`}>{headline}</div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>{subtext}</div>
            </div>
            <div className="p-2 rounded-2xl bg-white shadow-xs">{qrNode(compact ? 60 : 118, 'corners')}</div>
            <div className={`font-mono font-semibold ${compact ? 'text-[5px]' : 'text-[9.5px]'}`} style={{ color: '#0D6E39' }}>
              {destDetails.whatsappPhone || brand.phone || '+91 98765 43210'}
            </div>
          </div>
        </div>
      );

    case 'signal-arrow':
      return (
        <div className={baseCard} style={{ backgroundColor: '#FFF394', color: '#141414' }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="font-extrabold uppercase tracking-tight leading-none" style={{ fontSize: compact ? '10px' : '20px' }}>
              {headline}
            </div>
            <ArrowDown size={compact ? 12 : 22} strokeWidth={2.8} />
            <div className="p-1.5 bg-white border-2 border-[#141414]">{qrNode(compact ? 60 : 118, 'none')}</div>
            <div className="px-2 py-0.5 bg-[#141414] text-[#FFF394] font-bold uppercase" style={{ fontSize: compact ? '5px' : '9px' }}>
              {labelText || 'SCAN HERE'}
            </div>
          </div>
        </div>
      );

    case 'bento-board':
    case 'app-icons':
    case 'brand-orbit':
    case 'privilege-card':
    case 'big-buttons':
    case 'shop-bill':
      return (
        <div className={baseCard} style={{ backgroundColor: theme.surface, color: theme.ink }}>
          <div className={`${pad} flex flex-col justify-between items-center h-full text-center`}>
            <div>
              {brandMark(theme.accent)}
              <div className={`font-extrabold mt-1 leading-tight ${compact ? 'text-[9.5px]' : 'text-[18px]'}`}>{headline}</div>
            </div>
            <div className="grid grid-cols-4 gap-1 w-full max-w-[90%] my-1">
              {[
                { icon: <Gift size={compact ? 7 : 12} />, bg: '#E3F4EE', color: '#00685A' },
                { icon: <Star size={compact ? 7 : 12} />, bg: '#FEF0A4', color: '#8A6300' },
                { icon: <Instagram size={compact ? 7 : 12} />, bg: '#FCE2EE', color: '#C13584' },
                { icon: <MessageCircle size={compact ? 7 : 12} />, bg: '#DCF4E5', color: '#128C4A' },
              ].map((b, i) => (
                <div key={i} className="rounded-lg flex items-center justify-center aspect-square" style={{ backgroundColor: b.bg, color: b.color }}>
                  {b.icon}
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl p-1.5 shadow-xs border" style={{ borderColor: `${theme.accent}30` }}>
              {qrNode(compact ? 56 : 112, effectiveFrame)}
            </div>
            <div className={`w-full flex items-center justify-center gap-1.5 ${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>
              {blocks.showNfc && <Radio size={compact ? 7 : 12} style={{ color: theme.accent }} />}
              <span className="truncate">{footer || subtext}</span>
            </div>
          </div>
        </div>
      );

    case 'wifi-waves':
    case 'counter-card':
    case 'social-card':
    case 'minimal-follow':
    case 'clean-white':
    case 'classic-corners':
    default:
      return (
        <div className={baseCard} style={{ backgroundColor: theme.bg, color: theme.ink }}>
          <div className={`${pad} flex flex-col items-center justify-between h-full text-center`}>
            <div className="w-full">
              {template.archetype === 'wifi-waves' && (
                <div className={`mx-auto rounded-full flex items-center justify-center mb-1 ${compact ? 'w-6 h-6' : 'w-11 h-11'}`} style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
                  <Wifi size={compact ? 12 : 20} />
                </div>
              )}
              {template.archetype === 'classic-corners' && (
                <div className="flex flex-col items-center mb-1">
                  <div className={`rounded-full flex items-center justify-center ${compact ? 'w-5 h-5' : 'w-8 h-8'}`} style={{ backgroundColor: theme.ink, color: '#FFFFFF' }}>
                    {getDestinationIcon(destination, compact ? 9 : 14)}
                  </div>
                  {blocks.showRating && (
                    <div className="flex items-center gap-0.5 mt-1 text-[#F5A623]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={compact ? 5 : 9} fill="#F5A623" />
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div
                className={`font-bold leading-tight ${compact ? 'text-[10px]' : 'text-[19px]'}`}
                style={{
                  fontFamily:
                    template.archetype === 'minimal-follow' ? 'var(--font-script)' : 'var(--font-display)',
                  color: theme.ink,
                }}
              >
                {headline}
              </div>
              <div className={`mt-0.5 ${compact ? 'text-[4.5px]' : 'text-[9px]'}`} style={{ color: theme.muted }}>
                {subtext}
              </div>
            </div>

            <div className="my-auto flex items-center justify-center gap-2">
              {qrNode(compact ? 64 : 124, effectiveFrame)}
              {blocks.showNfc && template.archetype === 'counter-card' && (
                <div className="flex flex-col items-center opacity-70">
                  <Radio size={compact ? 12 : 22} style={{ color: theme.accent }} />
                  <span className={`${compact ? 'text-[4px]' : 'text-[7.5px]'} font-semibold mt-0.5`}>TAP</span>
                </div>
              )}
            </div>

            <div className="w-full">
              {blocks.showBrand && <div className="mb-0.5">{brandMark()}</div>}
              {blocks.showContacts && contactItems.length > 0 && (
                <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 ${compact ? 'text-[4px]' : 'text-[8px]'}`} style={{ color: theme.muted }}>
                  {contactItems.slice(0, 3).map((c, i) => (
                    <span key={i} className="truncate max-w-[90px]">{c.text}</span>
                  ))}
                </div>
              )}
              {template.supports.footer && !contactItems.length && (
                <div className={`${compact ? 'text-[4.5px]' : 'text-[8.5px]'}`} style={{ color: theme.muted }}>
                  {footer}
                </div>
              )}
            </div>
          </div>
        </div>
      );
  }
};
