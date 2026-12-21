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
  QrInkMode,
  QrPattern,
  StandElementId,
  StandLayoutOffsets,
  StandTemplate,
  StandTheme,
} from '../../types/vistaro';
import { StyledQrCode } from '../qr/StyledQrCode';

export interface RendererCtx {
  template: StandTemplate;
  theme: StandTheme;
  isDefaultTheme: boolean;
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
  hasCustomHeadline: boolean;
  hasCustomSubtext: boolean;
  hasCustomFooter: boolean;
  hasCustomLabel: boolean;
  qrPattern: QrPattern;
  qrCenter: QrCenterMode;
  qrInkMode: QrInkMode;
  qrFrame: QrFrameMode;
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
  elementOffsets: StandLayoutOffsets;
  isMoveMode: boolean;
  selectedElement: StandElementId | null;
  onSelectElement?: (id: StandElementId) => void;
  onMarkRendered?: (kind: 'label') => void;
}

/** Pick theme accent override only when user explicitly changed Stand colours from template default */
export function tAccent(ctx: RendererCtx, defaultColor: string): string {
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.accent;
}

export function tBg(ctx: RendererCtx, defaultColor: string): string {
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.bg;
}

export function tSurface(ctx: RendererCtx, defaultColor: string): string {
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.surface;
}

export function tSoft(ctx: RendererCtx, defaultColor: string): string {
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.accentSoft;
}

export function tInk(ctx: RendererCtx, defaultColor: string): string {
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.ink;
}

export function tQrInk(ctx: RendererCtx, defaultColor: string): string {
  if (ctx.qrInkMode !== 'auto') return ctx.qrInk;
  return ctx.isDefaultTheme ? defaultColor : ctx.theme.qrInk;
}

export function tBandText(ctx: RendererCtx, defaultColor = '#FFFFFF'): string {
  if (ctx.isDefaultTheme) return defaultColor;
  return ctx.theme.isDark ? '#111816' : '#FFFFFF';
}

export function wrapMovable(
  ctx: RendererCtx,
  id: StandElementId,
  node: React.ReactNode,
  inline = true,
): React.ReactNode {
  if (node == null || node === false) return node;
  if (ctx.compact) return node;
  const off = ctx.elementOffsets?.[id];
  const dx = off?.x || 0;
  const dy = off?.y || 0;
  const active = ctx.isMoveMode;
  const isSelected = active && ctx.selectedElement === id;

  if (!active && dx === 0 && dy === 0) {
    return node;
  }

  return (
    <span
      data-move-id={id}
      onPointerDown={
        active && ctx.onSelectElement
          ? (e) => {
              e.stopPropagation();
              ctx.onSelectElement?.(id);
            }
          : undefined
      }
      className={`${inline ? 'inline-block' : 'block'} transition-shadow ${
        active
          ? isSelected
            ? 'cursor-grab active:cursor-grabbing ring-[1.5px] ring-[#00685A] ring-offset-1 rounded-[4px] bg-[#00685A]/[0.06] relative z-20'
            : 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-dashed hover:ring-[#00685A]/70 rounded-[4px] relative z-10'
          : ''
      }`}
      style={{
        transform: dx !== 0 || dy !== 0 ? `translate(${dx}px, ${dy}px)` : undefined,
        touchAction: active ? 'none' : undefined,
        maxWidth: '100%',
      }}
    >
      {node}
    </span>
  );
}

export function pickHeadline(ctx: RendererCtx, defaultNode: React.ReactNode): React.ReactNode {
  return wrapMovable(ctx, 'headline', ctx.hasCustomHeadline ? ctx.headline : defaultNode);
}

export function pickSubtext(ctx: RendererCtx, defaultNode: React.ReactNode): React.ReactNode {
  return wrapMovable(ctx, 'subtext', ctx.hasCustomSubtext ? ctx.subtext : defaultNode);
}

export function pickFooter(ctx: RendererCtx, defaultNode: React.ReactNode): React.ReactNode {
  return wrapMovable(ctx, 'footer', ctx.hasCustomFooter ? ctx.footer : defaultNode);
}

export function pickLabel(ctx: RendererCtx, defaultLabel: string): string {
  ctx.onMarkRendered?.('label');
  return ctx.hasCustomLabel ? ctx.labelText : defaultLabel;
}

/** Inline logo image when uploaded, falling back to a short badge label */
export const LogoOrText: React.FC<{
  ctx: RendererCtx;
  fallback?: string;
  imgClassName?: string;
  fallbackClassName?: string;
}> = ({
  ctx,
  fallback = 'Logo',
  imgClassName = 'w-full h-full object-contain p-0.5',
  fallbackClassName = '',
}) => {
  if (ctx.brand.logoDataUrl) {
    return <img src={ctx.brand.logoDataUrl} alt={ctx.businessName} className={imgClassName} />;
  }
  return <span className={fallbackClassName}>{fallback}</span>;
};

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
    brand.facebook && {
      icon: <Globe size={compact ? 6 : 9} />,
      text: brand.facebook.replace(/^https?:\/\/(www\.)?/i, ''),
    },
    brand.address && { icon: <MapPin size={compact ? 6 : 9} />, text: brand.address },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; text: string }>;
}

/** Authentic 4-colour Google G mark */
export const GoogleG: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
  </svg>
);

/** Authentic Instagram rounded-square gradient logo */
export const InstagramLogo: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
    <defs>
      <linearGradient id="vistaro-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FEDA75" />
        <stop offset="28%" stopColor="#FA7E1E" />
        <stop offset="56%" stopColor="#D62976" />
        <stop offset="82%" stopColor="#962FBF" />
        <stop offset="100%" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6.2" fill="url(#vistaro-ig-grad)" />
    <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.4" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
    <circle cx="12" cy="12" r="3.5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
    <circle cx="16.4" cy="7.6" r="1.15" fill="#FFFFFF" />
  </svg>
);

/** Authentic WhatsApp green circle logo */
export const WhatsAppLogo: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#25D366" />
    <path
      fill="#FFFFFF"
      d="M17.5 14.3c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
    />
  </svg>
);

/** Authentic Google Maps teardrop pin */
export const MapPinIcon: React.FC<{ size?: number; color?: string; heart?: boolean }> = ({
  size = 18,
  color = '#EA4335',
  heart = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0">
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

/** Dark circular 4-point sparkle badge matching Classic Corners, Counter Card, Velvet Night, Clean White */
export const SparkleBadge: React.FC<{ size?: number; bg?: string; fg?: string }> = ({
  size = 16,
  bg = '#111816',
  fg = '#FFFFFF',
}) => (
  <span
    className="rounded-full inline-flex items-center justify-center shrink-0"
    style={{ width: size, height: size, backgroundColor: bg }}
  >
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill={fg}>
      <path d="M12 1c0 6.5-4.5 11-11 11 6.5 0 11 4.5 11 11 0-6.5 4.5-11 11-11-6.5 0-11-4.5-11-11Z" />
    </svg>
  </span>
);

/** Orange/amber circular star badge matching Shop Front, Shop Bill, Clean White */
export const StarCircleBadge: React.FC<{ size?: number; bg?: string }> = ({ size = 14, bg = '#EA580C' }) => (
  <span
    className="rounded-full inline-flex items-center justify-center shrink-0"
    style={{ width: size, height: size, backgroundColor: bg }}
  >
    <Star size={size * 0.58} fill="#FFFFFF" color="#FFFFFF" />
  </span>
);

/** Standard 5-brand circular row shown on Shop Front, Velvet Night, Clean White */
export const FiveBrandRow: React.FC<{ size?: number; darkBg?: boolean }> = ({ size = 12, darkBg = false }) => (
  <div className="flex items-center justify-center gap-1.5">
    <span className={`rounded-full inline-flex items-center justify-center ${darkBg ? 'bg-white' : ''}`} style={{ width: size, height: size }}>
      <StarCircleBadge size={darkBg ? size * 0.85 : size} bg={darkBg ? '#111816' : '#EA580C'} />
    </span>
    <span className={`rounded-full inline-flex items-center justify-center ${darkBg ? 'bg-white p-[1px]' : ''}`} style={{ width: size, height: size }}>
      <GoogleG size={darkBg ? size * 0.72 : size * 0.9} />
    </span>
    <span className={`rounded-full inline-flex items-center justify-center ${darkBg ? 'bg-white p-[1px]' : ''}`} style={{ width: size, height: size }}>
      <InstagramLogo size={darkBg ? size * 0.72 : size * 0.9} />
    </span>
    <span className={`rounded-full inline-flex items-center justify-center ${darkBg ? 'bg-white p-[1px]' : ''}`} style={{ width: size, height: size }}>
      <WhatsAppLogo size={darkBg ? size * 0.72 : size * 0.9} />
    </span>
    <span className={`rounded-full inline-flex items-center justify-center ${darkBg ? 'bg-white p-[1px]' : ''}`} style={{ width: size, height: size }}>
      <MapPinIcon size={darkBg ? size * 0.75 : size * 0.92} />
    </span>
  </div>
);

/** Metallic EMV chip SVG for Privilege Card */
export const EmvChip: React.FC<{ width?: number }> = ({ width = 18 }) => (
  <svg width={width} height={width * 0.75} viewBox="0 0 28 21" className="shrink-0">
    <rect x="0.5" y="0.5" width="27" height="20" rx="3.5" fill="#475569" fillOpacity="0.65" stroke="#94A3B8" strokeOpacity="0.7" />
    <path d="M9 1v19M19 1v19M1 7h8M19 7h8M1 14h8M19 14h8M9 10.5h10" stroke="#CBD5E1" strokeOpacity="0.55" strokeWidth="1" />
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
  className = '',
  tagText,
  rounded = 'rounded-[4px]',
}) => {
  const resolvedFrame: QrFrameMode =
    ctx.qrFrame !== 'auto' ? ctx.qrFrame : (frame ?? ctx.effectiveFrame);
  const resolvedInk =
    ctx.qrInkMode !== 'auto'
      ? ctx.qrInk
      : ctx.isDefaultTheme
        ? (ink ?? ctx.qrInk)
        : ctx.qrInk;
  const resolvedAccent = ctx.isDefaultTheme
    ? (accent ?? ctx.theme.accent)
    : ctx.theme.accent;
  const resolvedTagText = ctx.hasCustomLabel
    ? (ctx.labelText || 'SCAN ME')
    : (tagText ?? (ctx.labelText || 'SCAN ME'));

  const qrOff = !ctx.compact ? ctx.elementOffsets?.qr : undefined;
  const qrDx = qrOff?.x || 0;
  const qrDy = qrOff?.y || 0;
  const qrMoveSelected = ctx.isMoveMode && ctx.selectedElement === 'qr';

  return (
    <div
      data-move-id={!ctx.compact ? 'qr' : undefined}
      onPointerDown={
        !ctx.compact && ctx.isMoveMode && ctx.onSelectElement
          ? (e) => {
              e.stopPropagation();
              ctx.onSelectElement?.('qr');
            }
          : undefined
      }
      className={`aspect-square shrink-0 mx-auto box-border overflow-hidden flex items-center justify-center ${rounded} ${className} ${
        !ctx.compact && ctx.isMoveMode
          ? qrMoveSelected
            ? 'cursor-grab active:cursor-grabbing ring-2 ring-[#00685A] ring-offset-1 relative z-20'
            : 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-dashed hover:ring-[#00685A]/70 relative z-10'
          : ''
      }`}
      style={{
        width: `${widthPct}%`,
        maxWidth: '100%',
        transform: !ctx.compact && (qrDx !== 0 || qrDy !== 0) ? `translate(${qrDx}px, ${qrDy}px)` : undefined,
        touchAction: !ctx.compact && ctx.isMoveMode ? 'none' : undefined,
      }}
    >
      <StyledQrCode
        value={ctx.qrPayload}
        size={ctx.compact ? 84 : 140}
        inkColor={resolvedInk}
        bgColor={bg}
        pattern={ctx.qrPattern}
        centerMode={ctx.qrCenter}
        logoDataUrl={ctx.brand.logoDataUrl}
        centerGlyph={getDestIcon(ctx.destination, ctx.compact ? 9 : 14)}
        frame={resolvedFrame}
        frameAccent={resolvedAccent}
        frameTagText={resolvedTagText}
        sampleLabel={ctx.samplePill}
      />
    </div>
  );
};

export const BrandText: React.FC<{
  ctx: RendererCtx;
  color?: string;
  className?: string;
  logoHeight?: string;
}> = ({ ctx, color, className = '', logoHeight }) => {
  if (!ctx.blocks.showBrand) return null;
  const node = ctx.brand.logoDataUrl ? (
    <img
      src={ctx.brand.logoDataUrl}
      alt={ctx.businessName}
      className={`${logoHeight || (ctx.compact ? 'h-3 max-w-[44px]' : 'h-6 max-w-[92px]')} object-contain mx-auto`}
    />
  ) : (
    <span
      className={`font-semibold truncate block ${className || (ctx.compact ? 'text-[5.5px]' : 'text-[9.5px]')}`}
      style={{ color: color || ctx.theme.ink }}
    >
      {ctx.businessName}
    </span>
  );
  return <>{wrapMovable(ctx, 'brand', node)}</>;
};

export const MicroFooter: React.FC<{ compact: boolean; color?: string }> = ({ compact, color = '#94A3B8' }) => (
  <div
    className={`w-full text-center tracking-wide truncate ${compact ? 'text-[3.1px] mt-0.5' : 'text-[5px] mt-1'}`}
    style={{ color, opacity: 0.72 }}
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

export const WifiArcIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = '#1A56DB' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" className="shrink-0">
    <path d="M2 8.5a15.5 15.5 0 0 1 20 0" />
    <path d="M5.5 12.5a10.5 10.5 0 0 1 13 0" />
    <path d="M9 16.5a5.5 5.5 0 0 1 6 0" />
    <circle cx="12" cy="20" r="1.2" fill={color} stroke="none" />
  </svg>
);

export const FloralBotanicalBand: React.FC = () => (
  <svg viewBox="0 0 200 72" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
    {/* Left botanical stems */}
    <path d="M-2 68 Q18 46 28 18" fill="none" stroke="#CC5C82" strokeWidth="1.2" opacity="0.6" />
    <path d="M12 52 Q2 44 4 36" fill="none" stroke="#CC5C82" strokeWidth="1" opacity="0.55" />
    <path d="M20 36 Q32 34 36 26" fill="none" stroke="#CC5C82" strokeWidth="1" opacity="0.55" />
    <ellipse cx="7" cy="34" rx="4" ry="2.2" transform="rotate(-35 7 34)" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.6" />
    <ellipse cx="38" cy="24" rx="4.5" ry="2.3" transform="rotate(20 38 24)" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.6" />
    <circle cx="29" cy="14" r="3" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.65" />
    {/* Right botanical stems */}
    <path d="M202 68 Q180 44 172 16" fill="none" stroke="#CC5C82" strokeWidth="1.2" opacity="0.6" />
    <path d="M188 50 Q198 42 195 32" fill="none" stroke="#CC5C82" strokeWidth="1" opacity="0.55" />
    <path d="M178 36 Q166 34 162 24" fill="none" stroke="#CC5C82" strokeWidth="1" opacity="0.55" />
    <ellipse cx="192" cy="30" rx="4" ry="2.2" transform="rotate(35 192 30)" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.6" />
    <ellipse cx="160" cy="22" rx="4.5" ry="2.3" transform="rotate(-22 160 22)" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.6" />
    <circle cx="171" cy="12" r="3" fill="none" stroke="#CC5C82" strokeWidth="0.9" opacity="0.65" />
  </svg>
);
