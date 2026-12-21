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
} from 'lucide-react';
import {
  BrandDetails,
  CounterBlocksState,
  DestinationDetails,
  DestinationType,
  QrCenterMode,
  QrFrameMode,
  QrPattern,
  StandTemplate,
  StandTheme,
} from '../../types/vistaro';
import { StyledQrCode } from '../qr/StyledQrCode';

export interface RendererCtx {
  template: StandTemplate;
  theme: StandTheme;
  destination: DestinationType;
  qrPayload: string;
  isSample: boolean;
  brand: BrandDetails;
  destDetails: DestinationDetails;
  blocks: CounterBlocksState;
  headline: string;
  subtext: string;
  footer: string;
  labelText: string;
  qrPattern: QrPattern;
  qrCenter: QrCenterMode;
  qrInk: string;
  effectiveFrame: QrFrameMode;
  compact: boolean;
  businessName: string;
  wifiSsid: string;
  wifiPass: string;
  upiId: string;
  igHandle: string;
  waPhone: string;
  websiteText: string;
  contacts: Array<{ icon: React.ReactNode; text: string }>;
  samplePill: string | null;
}

export function getDestIcon(dest: DestinationType, size = 14) {
  switch (dest) {
    case 'wifi': return <Wifi size={size} />;
    case 'upi': return <IndianRupee size={size} />;
    case 'review': return <Star size={size} />;
    case 'instagram': return <Instagram size={size} />;
    case 'maps': return <MapPin size={size} />;
    case 'whatsapp': return <MessageCircle size={size} />;
    case 'website': return <Globe size={size} />;
    default: return <Sparkles size={size} />;
  }
}

export function getContactItems(brand: BrandDetails, compact: boolean) {
  return [
    brand.instagram && {
      icon: <Instagram size={compact ? 6 : 9} />,
      text: brand.instagram.startsWith('@') ? brand.instagram : `@${brand.instagram}`,
    },
    brand.phone && { icon: <Phone size={compact ? 6 : 9} />, text: brand.phone },
    brand.website && {
      icon: <Globe size={compact ? 6 : 9} />,
      text: brand.website.replace(/^https?:\/\//, ''),
    },
    brand.email && { icon: <Mail size={compact ? 6 : 9} />, text: brand.email },
    brand.address && { icon: <MapPin size={compact ? 6 : 9} />, text: brand.address },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; text: string }>;
}

/** Strict Google G multi-color mark */
export const GoogleG: React.FC<{ size?: number; className?: string }> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
  </svg>
);

export const UpiAppChips: React.FC<{ compact: boolean; dark?: boolean }> = ({ compact, dark = false }) => (
  <div
    className={`flex items-center justify-center flex-wrap ${compact ? 'gap-1 text-[4.5px]' : 'gap-2 text-[7.5px]'} font-bold`}
    style={{ color: dark ? '#E5E7EB' : '#1F2937' }}
  >
    <span className="flex items-center gap-0.5">
      <GoogleG size={compact ? 5.5 : 8.5} />
      <span>Pay</span>
    </span>
    <span className="flex items-center gap-0.5">
      <span
        className={`rounded-full inline-flex items-center justify-center text-white font-bold ${compact ? 'w-2 h-2 text-[3.5px]' : 'w-3 h-3 text-[5.5px]'}`}
        style={{ backgroundColor: '#5F259F' }}
      >
        पे
      </span>
      <span>PhonePe</span>
    </span>
    <span style={{ color: dark ? '#7DD3FC' : '#002E6E' }}>
      Pay<span style={{ color: '#00BAF2' }}>tm</span>
    </span>
  </div>
);

export const StarRow: React.FC<{ size: number; color?: string; count?: number }> = ({
  size,
  color = '#F5B301',
  count = 5,
}) => (
  <div className="flex items-center justify-center gap-[2px]">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={size} fill={color} color={color} strokeWidth={1.5} />
    ))}
  </div>
);

/**
 * Guaranteed-contained QR box wrapper. Always stays strictly inside borders and never overflows.
 */
export const QrBox: React.FC<{
  ctx: RendererCtx;
  widthPct?: number;
  frame?: QrFrameMode;
  ink?: string;
  accent?: string;
  bg?: string;
  pattern?: QrPattern;
  className?: string;
  tagText?: string;
  rounded?: string;
}> = ({
  ctx,
  widthPct = 60,
  frame,
  ink,
  accent,
  bg = '#FFFFFF',
  pattern,
  className = '',
  tagText,
  rounded = 'rounded-[4px]',
}) => (
  <div
    className={`aspect-square shrink-0 mx-auto box-border overflow-hidden flex items-center justify-center ${rounded} ${className}`}
    style={{ width: `${widthPct}%`, maxWidth: '100%' }}
  >
    <StyledQrCode
      value={ctx.qrPayload}
      size={ctx.compact ? 84 : 140}
      inkColor={ink ?? ctx.qrInk}
      bgColor={bg}
      pattern={pattern ?? ctx.qrPattern}
      centerMode={ctx.qrCenter}
      logoDataUrl={ctx.brand.logoDataUrl}
      centerGlyph={getDestIcon(ctx.destination, ctx.compact ? 9 : 14)}
      frame={frame ?? ctx.effectiveFrame}
      frameAccent={accent ?? ctx.theme.accent}
      frameTagText={tagText ?? (ctx.labelText || 'SCAN ME')}
      sampleLabel={ctx.samplePill}
    />
  </div>
);

export const BrandText: React.FC<{
  ctx: RendererCtx;
  color?: string;
  className?: string;
  logoHeight?: string;
}> = ({ ctx, color, className = '', logoHeight }) => {
  if (!ctx.blocks.showBrand) return null;
  if (ctx.brand.logoDataUrl) {
    return (
      <img
        src={ctx.brand.logoDataUrl}
        alt={ctx.businessName}
        className={`${logoHeight || (ctx.compact ? 'h-3 max-w-[44px]' : 'h-6 max-w-[92px]')} object-contain mx-auto`}
      />
    );
  }
  return (
    <span
      className={`font-semibold truncate block ${className || (ctx.compact ? 'text-[5.5px]' : 'text-[9.5px]')}`}
      style={{ color: color || ctx.theme.ink }}
    >
      {ctx.businessName}
    </span>
  );
};

export const MicroFooter: React.FC<{ compact: boolean; color?: string }> = ({ compact, color = '#94A3B8' }) => (
  <div
    className={`w-full text-center tracking-wide truncate ${compact ? 'text-[3.5px] mt-0.5' : 'text-[5.5px] mt-1'}`}
    style={{ color, opacity: 0.75 }}
  >
    Made free with VISTARO · vistaro.app
  </div>
);

export const NfcBadge: React.FC<{ compact: boolean; color: string }> = ({ compact, color }) => (
  <div className="flex flex-col items-center shrink-0">
    <Radio size={compact ? 11 : 20} style={{ color }} />
    <span
      className={`font-bold uppercase tracking-wider leading-none mt-0.5 ${compact ? 'text-[3.5px]' : 'text-[6px]'}`}
      style={{ color }}
    >
      TAP
    </span>
  </div>
);

/** Crisp vector street map SVG matching the Google Maps reference cards */
export const MiniCityMapSvg: React.FC<{ theme?: 'light' | 'pastel'; className?: string }> = ({
  theme = 'light',
  className = '',
}) => {
  const park = theme === 'pastel' ? '#CDEAC0' : '#CBEAC8';
  const water = theme === 'pastel' ? '#B9E2FA' : '#A9D3FA';
  const bg = theme === 'pastel' ? '#FDF5EC' : '#EEF1EE';
  const road = '#FFFFFF';
  return (
    <svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" className={`block w-full h-full ${className}`}>
      <rect width="200" height="110" fill={bg} />
      <rect x="8" y="8" width="58" height="36" rx="6" fill={park} />
      <rect x="132" y="56" width="58" height="44" rx="6" fill={park} />
      <path d="M 0 72 Q 55 58 100 76 T 200 60 L 200 80 Q 150 96 100 94 T 0 92 Z" fill={water} />
      <path d="M -5 45 L 205 26" stroke={road} strokeWidth="6" />
      <path d="M 48 -5 L 72 115" stroke={road} strokeWidth="5.5" />
      <path d="M 122 -5 L 146 115" stroke={road} strokeWidth="5" />
      <path d="M -5 95 L 205 90" stroke={road} strokeWidth="4" />
      {theme === 'pastel' && (
        <>
          <rect x="78" y="12" width="14" height="10" rx="2" fill="#F9B5AC" />
          <rect x="150" y="16" width="16" height="11" rx="2" fill="#FDE4A3" />
          <circle cx="24" cy="24" r="6" fill="#9BD18B" />
          <circle cx="38" cy="28" r="5" fill="#8CC47B" />
          <circle cx="152" cy="76" r="7" fill="#9BD18B" />
        </>
      )}
    </svg>
  );
};

export const MapPinIcon: React.FC<{ size?: number; color?: string; heart?: boolean }> = ({
  size = 24,
  color = '#EA4335',
  heart = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="drop-shadow-xs shrink-0">
    <path
      fill={color}
      d="M12 2C7.8 2 4.4 5.4 4.4 9.6c0 5.3 7.6 12.4 7.6 12.4s7.6-7.1 7.6-12.4C19.6 5.4 16.2 2 12 2Z"
    />
    {heart ? (
      <path fill="#FFFFFF" d="M12 12.8s-3-1.9-3-3.7c0-.9.7-1.6 1.6-1.6.6 0 1.1.3 1.4.8.3-.5.8-.8 1.4-.8.9 0 1.6.7 1.6 1.6 0 1.8-3 3.7-3 3.7Z" />
    ) : (
      <circle cx="12" cy="9.5" r="3" fill="#FFFFFF" />
    )}
  </svg>
);

export const WifiArcIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = '#1A56DB' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" className="shrink-0">
    <path d="M2 8.5a15.5 15.5 0 0 1 20 0" />
    <path d="M5.5 12.5a10.5 10.5 0 0 1 13 0" />
    <path d="M9 16.5a5.5 5.5 0 0 1 6 0" />
    <circle cx="12" cy="20" r="1.2" fill={color} stroke="none" />
  </svg>
);
