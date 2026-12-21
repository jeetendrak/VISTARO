export type AppMode = 'counter' | 'parcel' | 'library';

export type CounterStepId = 'design' | 'brand' | 'details' | 'look' | 'words' | 'print';
export type ParcelStepId = 'size' | 'design' | 'text' | 'offer' | 'print';

export type DestinationType =
  | 'smart'
  | 'upi'
  | 'review'
  | 'instagram'
  | 'maps'
  | 'whatsapp'
  | 'wifi'
  | 'website';

export type ShopCategoryId =
  | 'all'
  | 'cafe'
  | 'restaurant'
  | 'bakery'
  | 'salon'
  | 'nail'
  | 'clinic'
  | 'gym'
  | 'boutique'
  | 'jeweller'
  | 'kirana'
  | 'hotel'
  | 'interior'
  | 'repairs'
  | 'kids';

export type StyleFamily = 'all' | 'cute' | 'premium' | 'modern' | 'minimal' | 'bold';

export type QrPattern = 'square' | 'rounded' | 'dots';
export type QrCenterMode = 'none' | 'logo' | 'icon';
export type QrInkMode = 'auto' | 'black' | 'theme';
export type QrFrameMode = 'auto' | 'none' | 'border' | 'corners' | 'tag';

export type TemplateArchetype =
  | 'plain-wifi'
  | 'guest-access-pass'
  | 'matte-charcoal'
  | 'classic-corners'
  | 'bold-band'
  | 'wifi-waves'
  | 'cafe-cup'
  | 'hotel-lobby'
  | 'big-wifi-type'
  | 'bistro-table'
  | 'counter-card'
  | 'connect-with-us'
  | 'floral-band'
  | 'social-card'
  | 'minimal-follow'
  | 'stamp-card'
  | 'phone-preview'
  | 'shopping-list'
  | 'bento-board'
  | 'shop-front'
  | 'editorial'
  | 'velvet-night'
  | 'clean-white'
  | 'colour-split'
  | 'app-icons'
  | 'brand-orbit'
  | 'privilege-card'
  | 'big-buttons'
  | 'shop-bill'
  | 'signal-arrow'
  | 'upi-classic'
  | 'upi-dark'
  | 'review-stars'
  | 'insta-gradient'
  | 'maps-pin'
  | 'whatsapp-bubble';

export interface StandTheme {
  id: string;
  name: string;
  bg: string;
  surface: string;
  accent: string;
  accentSoft: string;
  ink: string;
  muted: string;
  qrInk: string;
  isDark?: boolean;
}

export interface StandTemplate {
  id: string;
  name: string;
  description: string;
  bestForText: string;
  style: Exclude<StyleFamily, 'all'>;
  primaryDestination: DestinationType;
  destinations: DestinationType[];
  madeForPrimary: boolean;
  categories: Exclude<ShopCategoryId, 'all'>[];
  archetype: TemplateArchetype;
  defaultThemeId: string;
  defaultHeadline: string;
  defaultSubtext: string;
  defaultFooter: string;
  defaultLabel: string;
  supports: {
    brand: boolean;
    rating: boolean;
    shortLink: boolean;
    contacts: boolean;
    nfc: boolean;
    footer: boolean;
  };
}

export interface BrandDetails {
  businessName: string;
  tagline: string;
  logoDataUrl: string | null;
  instagram: string;
  phone: string;
  website: string;
  email: string;
  facebook: string;
  address: string;
}

export interface DestinationDetails {
  // UPI
  upiId: string;
  upiPayeeName: string;
  upiAmount: string;
  upiNote: string;
  // Review
  reviewUrl: string;
  // Instagram
  instagramHandle: string;
  // Maps
  mapsUrl: string;
  // WhatsApp
  whatsappPhone: string;
  whatsappMessage: string;
  // WiFi
  wifiSsid: string;
  wifiPassword: string;
  wifiSecurity: 'WPA' | 'WPA3' | 'WEP' | 'nopass';
  wifiHidden: boolean;
  // Website
  websiteUrl: string;
  // Smart QR Hub
  smartStampEnabled: boolean;
  smartStampGoal: number;
  smartStampReward: string;
}

export interface CounterBlocksState {
  showBrand: boolean;
  showRating: boolean;
  showShortLink: boolean;
  showContacts: boolean;
  showNfc: boolean;
}

export type StandElementId =
  | 'brand'
  | 'headline'
  | 'subtext'
  | 'qr'
  | 'details'
  | 'label'
  | 'footer'
  | 'nfc';

export interface ElementOffset {
  x: number;
  y: number;
}

export type StandLayoutOffsets = Partial<Record<StandElementId, ElementOffset>>;

export interface CounterStandState {
  destination: DestinationType;
  category: ShopCategoryId;
  styleFilter: StyleFamily;
  templateId: string;
  themeId: string;
  qrPattern: QrPattern;
  qrCenter: QrCenterMode;
  qrInkMode: QrInkMode;
  qrFrame: QrFrameMode;
  brand: BrandDetails;
  destDetails: DestinationDetails;
  blocks: CounterBlocksState;
  headline: string;
  subtext: string;
  footer: string;
  labelText: string;
  printUnit: 'in' | 'mm' | 'cm' | 'px';
  elementOffsets?: StandLayoutOffsets;
}

export type ParcelSizeId = '10_per_sheet' | '21_per_sheet' | 'a6_card' | 'thermal_4x6' | 'thermal_4x2' | 'custom';
export type ParcelColorMode = 'bw' | 'color';
export type ParcelLayoutMode = 'qr_only' | 'short' | 'full';

export interface ParcelSizeSpec {
  id: ParcelSizeId;
  title: string;
  subtitle: string;
  widthMm: number;
  heightMm: number;
  cols: number;
  rows: number;
  perSheet: number;
  sheetWidthMm: number;
  sheetHeightMm: number;
  printerBadge?: string;
  printerInfo: string;
  paperInfo: string;
  perPageInfo: string;
}

export interface ParcelState {
  sizeId: ParcelSizeId;
  customWidthMm: number;
  customHeightMm: number;
  thermalDpi: 203 | 300;
  colorMode: ParcelColorMode;
  colorId: string;
  layoutMode: ParcelLayoutMode;
  showLogo: boolean;
  showShopName: boolean;
  showCodeUnderQr: boolean;
  showLabelNumber: boolean;
  roundedQr: boolean;
  showThankYou: boolean;
  thankYouText: string;
  showOfferLine: boolean;
  offerLinePreset: string;
  customOfferLine: string;
  giveCoupon: boolean;
  couponPreset: string;
  couponText: string;
  validDays: number;
  giveStamp: boolean;
  whatsappReorder: string;
  previewMode: 'one' | 'sheet';
  batchQuantity: number;
}

export interface GeneratedLabelItem {
  labelNumber: number;
  rawToken: string;
  tokenHash: string;
  displayCode: string;
  redeemUrl: string;
}

export interface LabelBatchRecord {
  batchId: string;
  shopId: string;
  sizeId: ParcelSizeId;
  quantity: number;
  offerTitle: string;
  giveCoupon: boolean;
  giveStamp: boolean;
  validDays: number;
  createdAtIso: string;
  labels: GeneratedLabelItem[];
}

export interface PublicRedemptionDoc {
  ownerId: string;
  shopId: string;
  batchId: string;
  tokenHash: string;
  displayCode: string;
  labelNumber?: number;
  businessName: string;
  themeHex?: string;
  offerTitle: string;
  giveCoupon: boolean;
  giveStamp: boolean;
  validDays: number;
  whatsappReorder?: string;
  expiresAtMs: number;
}

export interface PublicShopDoc {
  ownerId: string;
  shopId: string;
  businessName: string;
  tagline?: string;
  themeHex?: string;
  instagram?: string;
  whatsapp?: string;
  phone?: string;
  email?: string;
  facebook?: string;
  address?: string;
  website?: string;
  googleReviewUrl?: string;
  googleMapsUrl?: string;
  stampEnabled?: boolean;
  stampGoal?: number;
  stampRewardText?: string;
}

export interface SavedQrRecord {
  id: string;
  title: string;
  destination: DestinationType;
  templateId: string;
  themeId: string;
  shopId?: string;
  publicUrl?: string;
  source: 'cloud' | 'local';
  updatedAtMs: number;
  state: CounterStandState;
}
