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

  const ctx: RendererCtx = {
    template,
    theme,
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
    qrPattern,
    qrCenter,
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

  return (
    <div className="w-full h-full overflow-hidden box-border relative">
      {rendered}
    </div>
  );
};
