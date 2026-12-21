import React from 'react';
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
import { getContactItems, RendererCtx } from './shared';
import { renderSmartTemplate, renderUniversalTemplate } from './renderers/UniversalAndSmart';
import { renderPaymentsAndReviews } from './renderers/PaymentsAndReviews';
import { renderSocialAndMaps } from './renderers/SocialAndMaps';
import { renderChatWifiWeb } from './renderers/ChatWifiWeb';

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
  const effectiveFrame: QrFrameMode =
    qrFrame === 'auto'
      ? template.id === 'uni-classic-corners' || template.id === 'wifi-guest-access-pass'
        ? 'corners'
        : template.id === 'uni-bold-band' || template.id === 'wifi-big-type'
          ? 'border'
          : 'none'
      : qrFrame;

  const isDefaultTheme = theme.id === template.defaultThemeId;
  const hasCustomHeadline = headline !== template.defaultHeadline;
  const hasCustomSubtext = subtext !== template.defaultSubtext;
  const hasCustomFooter = footer !== template.defaultFooter;
  const hasCustomLabel = labelText !== template.defaultLabel;

  const ctx: RendererCtx = {
    template,
    theme,
    isDefaultTheme,
    destination,
    qrPayload,
    isSample,
    brand,
    destDetails,
    blocks,
    headline,
    subtext,
    footer,
    labelText,
    hasCustomHeadline,
    hasCustomSubtext,
    hasCustomFooter,
    hasCustomLabel,
    qrPattern,
    qrCenter,
    qrInkMode,
    qrFrame,
    qrInk: resolveQrInk(theme, qrInkMode),
    effectiveFrame,
    compact,
    businessName: brand.businessName.trim() || 'Your Business',
    wifiSsid: destDetails.wifiSsid.trim() || 'Shop_Guest',
    wifiPass: destDetails.wifiPassword || 'samplepass',
    upiId: destDetails.upiId.trim() || 'yourshop@okicici',
    igHandle: (destDetails.instagramHandle || brand.instagram || 'yourshop').replace(/^@/, ''),
    waPhone: destDetails.whatsappPhone || brand.phone || '+91 98765 43210',
    websiteText: (destDetails.websiteUrl || brand.website || 'example.com').replace(/^https?:\/\//, ''),
    contacts: getContactItems(brand, compact),
    samplePill: isSample && compact ? 'Sample QR' : null,
  };

  const rendered =
    renderSmartTemplate(ctx) ||
    renderPaymentsAndReviews(ctx) ||
    renderSocialAndMaps(ctx) ||
    renderChatWifiWeb(ctx) ||
    renderUniversalTemplate(ctx);

  const showFloatingNfc =
    !compact &&
    template.supports.nfc &&
    blocks.showNfc &&
    template.id !== 'uni-counter-card';

  return (
    <div className="w-full h-full overflow-hidden box-border relative">
      {rendered}
      {showFloatingNfc && (
        <div
          className="absolute top-2 right-2 z-30 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 border shadow-2xs pointer-events-none"
          style={{
            backgroundColor: theme.isDark ? 'rgba(20,27,41,0.82)' : 'rgba(255,255,255,0.9)',
            borderColor: theme.isDark ? 'rgba(255,255,255,0.22)' : 'rgba(16,24,21,0.12)',
            color: theme.isDark ? '#F8F4E8' : '#101815',
          }}
          title="NFC tap mark enabled"
        >
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M8.5 14.5A5 5 0 0 1 8.5 9.5" />
            <path d="M12 17a9 9 0 0 1 0-10" />
            <path d="M15.5 19.5a13 13 0 0 1 0-15" />
          </svg>
          <span className="text-[6.5px] font-bold tracking-wider uppercase leading-none">NFC</span>
        </div>
      )}
    </div>
  );
};
