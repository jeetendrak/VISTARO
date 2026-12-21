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
  StandElementId,
  StandLayoutOffsets,
  StandTemplate,
  StandTheme,
} from '../../types/vistaro';
import { resolveQrInk } from '../../data/themes';
import { getContactItems, RendererCtx, wrapMovable } from './shared';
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
  elementOffsets?: StandLayoutOffsets;
  isMoveMode?: boolean;
  selectedElement?: StandElementId | null;
  onSelectElement?: (id: StandElementId) => void;
}

const DEFAULT_WA_MSG = 'Hi! I scanned your QR code.';
const DEFAULT_SMART_REWARD = 'Free coffee on your 6th visit!';

function formatShortUrl(raw: string): string {
  return raw.trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '').slice(0, 34);
}

function buildRequiredFieldChips(
  template: StandTemplate,
  destination: DestinationType,
  brand: BrandDetails,
  destDetails: DestinationDetails,
  blocks: CounterBlocksState,
): string[] {
  const chips: string[] = [];
  const isUniversal = template.primaryDestination === 'smart' && template.id.startsWith('uni-');

  if (blocks.showBrand && brand.tagline.trim()) {
    chips.push(brand.tagline.trim());
  }

  switch (destination) {
    case 'upi': {
      if (isUniversal && destDetails.upiId.trim()) {
        chips.push(`UPI: ${destDetails.upiId.trim()}`);
      }
      const payee = destDetails.upiPayeeName.trim();
      if (payee && payee.toLowerCase() !== brand.businessName.trim().toLowerCase()) {
        chips.push(`To: ${payee}`);
      }
      const amt = destDetails.upiAmount.trim();
      if (amt && !isNaN(Number(amt)) && Number(amt) > 0) {
        chips.push(`₹${Number(amt).toLocaleString('en-IN')}`);
      }
      if (destDetails.upiNote.trim()) {
        chips.push(destDetails.upiNote.trim());
      }
      break;
    }

    case 'wifi': {
      if (isUniversal && destDetails.wifiSsid.trim()) {
        chips.push(`WiFi: ${destDetails.wifiSsid.trim()}`);
      }
      if (isUniversal && destDetails.wifiSecurity !== 'nopass' && destDetails.wifiPassword) {
        chips.push(`Pass: ${destDetails.wifiPassword}`);
      }
      if (destDetails.wifiSecurity === 'nopass') {
        chips.push('Open network');
      } else if (destDetails.wifiSecurity !== 'WPA') {
        chips.push(destDetails.wifiSecurity);
      }
      if (destDetails.wifiHidden) {
        chips.push('Hidden network');
      }
      break;
    }

    case 'whatsapp': {
      if (isUniversal && destDetails.whatsappPhone.trim()) {
        chips.push(`WA: ${destDetails.whatsappPhone.trim()}`);
      }
      const msg = destDetails.whatsappMessage.trim();
      if (msg && msg !== DEFAULT_WA_MSG) {
        chips.push(`“${msg.slice(0, 32)}${msg.length > 32 ? '…' : ''}”`);
      }
      break;
    }

    case 'instagram': {
      if (isUniversal && destDetails.instagramHandle.trim()) {
        const clean = destDetails.instagramHandle.trim().replace(/^@/, '');
        chips.push(`@${clean}`);
      }
      break;
    }

    case 'maps': {
      if (isUniversal && destDetails.mapsUrl.trim()) {
        chips.push(brand.address.trim() || formatShortUrl(destDetails.mapsUrl));
      }
      break;
    }

    case 'review': {
      if (isUniversal && destDetails.reviewUrl.trim() && blocks.showShortLink) {
        chips.push(formatShortUrl(destDetails.reviewUrl));
      }
      break;
    }

    case 'website': {
      if (isUniversal && destDetails.websiteUrl.trim()) {
        chips.push(formatShortUrl(destDetails.websiteUrl));
      }
      break;
    }

    case 'smart': {
      const reward = destDetails.smartStampReward.trim();
      if (destDetails.smartStampEnabled && reward && reward !== DEFAULT_SMART_REWARD) {
        chips.push(`${destDetails.smartStampGoal || 6} stamps · ${reward}`);
      }
      break;
    }
  }

  return chips.slice(0, 6);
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
  elementOffsets = {},
  isMoveMode = false,
  selectedElement = null,
  onSelectElement,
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

  let didRenderLabel = false;
  const onMarkRendered = (kind: 'label') => {
    if (kind === 'label') didRenderLabel = true;
  };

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
    elementOffsets,
    isMoveMode,
    selectedElement,
    onSelectElement,
    onMarkRendered,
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

  const extraChips = !compact
    ? buildRequiredFieldChips(template, destination, brand, destDetails, blocks)
    : [];

  // Guarantee custom Label text is always visible on the card even for templates without a built-in label slot
  const showFallbackLabel =
    !compact &&
    hasCustomLabel &&
    labelText.trim().length > 0 &&
    !didRenderLabel &&
    qrFrame !== 'tag';

  // Ensure Facebook contact is surfaced if user entered it in Brand step and template hides contacts
  const showBrandFacebookNote =
    !compact &&
    blocks.showContacts &&
    brand.facebook.trim().length > 0 &&
    !template.supports.contacts;

  const allOverlayChips = showBrandFacebookNote
    ? [...extraChips, brand.facebook.trim().replace(/^https?:\/\/(www\.)?/i, '')].slice(0, 6)
    : extraChips;

  const pillSurfaceStyle: React.CSSProperties = {
    backgroundColor: theme.isDark ? 'rgba(20,27,41,0.88)' : 'rgba(255,255,255,0.94)',
    borderColor: theme.isDark ? 'rgba(255,255,255,0.22)' : 'rgba(16,24,21,0.14)',
    color: theme.isDark ? '#F8F4E8' : '#101815',
  };

  return (
    <div className="w-full h-full overflow-hidden box-border relative">
      {rendered}

      {showFallbackLabel && (
        <div className="absolute top-2 left-2 z-20 max-w-[72%]">
          {wrapMovable(
            ctx,
            'label',
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-[6.5px] font-bold uppercase tracking-wider border shadow-2xs truncate max-w-full"
              style={{
                backgroundColor: theme.accent,
                borderColor: 'rgba(255,255,255,0.35)',
                color: theme.isDark ? '#111816' : '#FFFFFF',
              }}
            >
              {labelText}
            </span>,
          )}
        </div>
      )}

      {allOverlayChips.length > 0 && (
        <div className="absolute inset-x-2 bottom-2 z-20 flex flex-wrap items-center justify-center gap-1 pointer-events-auto">
          {wrapMovable(
            ctx,
            'details',
            <div className="flex flex-wrap items-center justify-center gap-1 max-w-full">
              {allOverlayChips.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[6px] font-semibold border shadow-2xs max-w-full truncate leading-tight"
                  style={pillSurfaceStyle}
                  title={chip}
                >
                  {chip}
                </span>
              ))}
            </div>,
          )}
        </div>
      )}

      {showFloatingNfc && (
        <div className="absolute top-2 right-2 z-30">
          {wrapMovable(
            ctx,
            'nfc',
            <div
              className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 border shadow-2xs"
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
            </div>,
          )}
        </div>
      )}
    </div>
  );
};
