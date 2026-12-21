import { DestinationType, ParcelSizeSpec, ShopCategoryId, StyleFamily } from '../types/vistaro';

export interface DestinationMeta {
  id: DestinationType;
  label: string;
  shortLabel: string;
  badge?: string;
  defaultLabelText: string;
  description: string;
}

export const DESTINATIONS: DestinationMeta[] = [
  { id: 'smart', label: 'Smart QR', shortLabel: 'Smart QR', badge: 'Free sign-in', defaultLabelText: 'Scan us', description: 'One QR for stamp card, reviews, chat & links' },
  { id: 'upi', label: 'UPI payment', shortLabel: 'UPI', defaultLabelText: 'Pay via UPI', description: 'GPay, PhonePe, Paytm instant checkout' },
  { id: 'review', label: 'Google review', shortLabel: 'Google review', defaultLabelText: 'Rate us', description: 'Open your Google Business review box' },
  { id: 'instagram', label: 'Instagram follow', shortLabel: 'Instagram', defaultLabelText: 'Follow us', description: 'Send shoppers straight to your profile' },
  { id: 'maps', label: 'Google Maps location', shortLabel: 'Maps', defaultLabelText: 'Find us', description: 'One-tap directions to your door' },
  { id: 'whatsapp', label: 'WhatsApp chat', shortLabel: 'WhatsApp', defaultLabelText: 'Chat with us', description: 'Open WhatsApp with a prefilled greeting' },
  { id: 'wifi', label: 'Guest WiFi', shortLabel: 'Guest WiFi', defaultLabelText: 'Free WiFi', description: 'Join guest network without typing' },
  { id: 'website', label: 'Website or any link', shortLabel: 'Website', defaultLabelText: 'Visit link', description: 'Open your menu, store, or booking URL' },
];

export const SHOP_CATEGORIES: { id: ShopCategoryId; label: string }[] = [
  { id: 'all', label: 'All shops' },
  { id: 'cafe', label: 'Café' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'bakery', label: 'Bakery & sweets' },
  { id: 'salon', label: 'Salon & spa' },
  { id: 'nail', label: 'Nail studio' },
  { id: 'clinic', label: 'Clinic & pharmacy' },
  { id: 'gym', label: 'Gym & yoga' },
  { id: 'boutique', label: 'Boutique & fashion' },
  { id: 'jeweller', label: 'Jeweller' },
  { id: 'kirana', label: 'Kirana & grocery' },
  { id: 'hotel', label: 'Hotel & stay' },
  { id: 'interior', label: 'Interior & studio' },
  { id: 'repairs', label: 'Repair & services' },
  { id: 'kids', label: 'Kids & gifts' },
];

export const STYLE_FILTERS: { id: StyleFamily; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cute', label: 'Cute' },
  { id: 'premium', label: 'Premium' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'bold', label: 'Bold' },
];

export const PARCEL_SIZES: ParcelSizeSpec[] = [
  {
    id: '10_per_sheet',
    title: '10 per sheet',
    subtitle: '99 × 57 mm · A4 sticker sheet',
    widthMm: 99.1,
    heightMm: 57,
    cols: 2,
    rows: 5,
    perSheet: 10,
    sheetWidthMm: 210,
    sheetHeightMm: 297,
    printerInfo: 'Any inkjet or laser printer, the one you have at home or in the shop.',
    paperInfo: 'A4 sticker sheets, 10 labels of 99.1 × 57 mm (search "A4 label sheet 10 per sheet 99.1 x 57")',
    perPageInfo: '10 labels per A4 sheet. Print 1 page on plain paper first to check.',
  },
  {
    id: '21_per_sheet',
    title: '21 per sheet',
    subtitle: '63.5 × 38 mm · A4 sticker sheet',
    widthMm: 63.5,
    heightMm: 38.1,
    cols: 3,
    rows: 7,
    perSheet: 21,
    sheetWidthMm: 210,
    sheetHeightMm: 297,
    printerInfo: 'Any inkjet or laser printer, the one you have at home or in the shop.',
    paperInfo: 'A4 sticker sheets, 21 labels of 63.5 × 38.1 mm (standard L7160 layout).',
    perPageInfo: '21 labels per A4 sheet. Print 1 page on plain paper first to check.',
  },
  {
    id: 'a6_card',
    title: 'A6 thank-you card',
    subtitle: '105 × 148 mm · 4 per A4, plain paper',
    widthMm: 105,
    heightMm: 148.5,
    cols: 2,
    rows: 2,
    perSheet: 4,
    sheetWidthMm: 210,
    sheetHeightMm: 297,
    printerInfo: 'Any inkjet or laser printer. Print shop can cut them for you.',
    paperInfo: 'Plain A4 cardstock (200–300 gsm). Cut marks are included on every sheet.',
    perPageInfo: '4 A6 cards per A4 sheet. Cut along the faint corner marks.',
  },
  {
    id: 'thermal_4x6',
    title: '4 × 6 in',
    subtitle: '100 × 150 mm · thermal roll',
    widthMm: 100,
    heightMm: 150,
    cols: 1,
    rows: 1,
    perSheet: 1,
    sheetWidthMm: 100,
    sheetHeightMm: 150,
    printerBadge: 'THERMAL',
    printerInfo: 'Direct thermal shipping label printer, the kind used for courier labels. Black only.',
    paperInfo: '4 × 6 in thermal label roll (search "100x150 thermal label roll").',
    perPageInfo: 'One label per page of the PDF, so the printer feeds one label at a time.',
  },
  {
    id: 'thermal_4x2',
    title: '4 × 2 in',
    subtitle: '100 × 50 mm · thermal roll',
    widthMm: 100,
    heightMm: 50,
    cols: 1,
    rows: 1,
    perSheet: 1,
    sheetWidthMm: 100,
    sheetHeightMm: 50,
    printerBadge: 'THERMAL',
    printerInfo: 'Direct thermal label printer, compact sticker format. Black only.',
    paperInfo: '4 × 2 in thermal label roll (search "100x50 thermal label roll").',
    perPageInfo: 'One label per page of the PDF, so the printer feeds one label at a time.',
  },
  {
    id: 'custom',
    title: 'Custom size',
    subtitle: 'Any W × H, one label per page',
    widthMm: 80,
    heightMm: 50,
    cols: 1,
    rows: 1,
    perSheet: 1,
    sheetWidthMm: 80,
    sheetHeightMm: 50,
    printerInfo: 'Any printer that takes the paper size you set.',
    paperInfo: 'Labels or paper of the exact size you set.',
    perPageInfo: 'One label per page of the PDF, so the printer feeds one label at a time.',
  },
];

export const THANK_YOU_PRESETS = [
  'Thank you for ordering!',
  'Thanks for shopping with us.',
  'Packed with love for you.',
  'Your order is here!',
];

export const OFFER_LINE_PRESETS = [
  'From my coupon',
  'Scan to save on your next order',
  'Scan for a surprise on your next order',
  'Scan to collect a stamp',
];

export const COUPON_PRESETS = [
  '10% off your next order',
  '₹50 off your next order',
  'Free gift with your next order',
  'Free delivery on your next order',
];
