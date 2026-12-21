import { DestinationType, ShopCategoryId, StandTemplate, StyleFamily } from '../types/vistaro';

const ALL_CATS: Exclude<ShopCategoryId, 'all'>[] = [
  'cafe',
  'restaurant',
  'bakery',
  'salon',
  'nail',
  'clinic',
  'gym',
  'boutique',
  'jeweller',
  'kirana',
  'hotel',
  'interior',
  'repairs',
  'kids',
];

const ALL_DESTS: DestinationType[] = [
  'smart',
  'upi',
  'review',
  'instagram',
  'maps',
  'whatsapp',
  'wifi',
  'website',
];

/**
 * Exact 79-design template registry matching every reference screenshot:
 * - 7 Universal templates (shown on every QR destination)
 * - 15 Smart QR templates (+ 7 universal = 22)
 * - 8 UPI payment templates (+ 7 universal = 15)
 * - 8 Google review templates (+ 7 universal = 15)
 * - 9 Instagram follow templates (+ 7 universal = 16)
 * - 8 Google Maps location templates (+ 7 universal = 15)
 * - 8 WhatsApp chat templates (+ 7 universal = 15)
 * - 8 Guest WiFi templates (+ 7 universal = 15)
 * - 8 Website or any link templates (+ 7 universal = 15)
 * Total unique = 7 + 15 + 8 + 8 + 9 + 8 + 8 + 8 + 8 = 79 designs in all.
 */

const UNIVERSAL_TEMPLATES: StandTemplate[] = [
  {
    id: 'uni-classic-corners',
    name: 'Classic Corners',
    description: 'Brand mark, stars, scanner corners',
    bestForText: 'Any shop',
    style: 'modern',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ALL_CATS,
    archetype: 'classic-corners',
    defaultThemeId: 'clean-white',
    defaultHeadline: 'Scan to connect',
    defaultSubtext: 'Point your phone camera at the code',
    defaultFooter: 'Scan the QR code with your phone camera',
    defaultLabel: 'SCAN ME',
    supports: { brand: true, rating: true, shortLink: true, contacts: true, nfc: true, footer: true },
  },
  {
    id: 'uni-counter-card',
    name: 'Counter Card',
    description: 'Big headline, QR beside a tap mark',
    bestForText: 'Hotels · Clinics · Showrooms',
    style: 'minimal',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ['hotel', 'clinic', 'interior', 'gym', 'repairs', 'restaurant'],
    archetype: 'counter-card',
    defaultThemeId: 'clean-white',
    defaultHeadline: 'Scan at the counter',
    defaultSubtext: 'Quick, easy, no typing needed.',
    defaultFooter: 'Scan the QR code with your phone camera',
    defaultLabel: 'Scan me',
    supports: { brand: true, rating: true, shortLink: false, contacts: false, nfc: true, footer: true },
  },
  {
    id: 'uni-connect-with-us',
    name: 'Connect With Us',
    description: 'Arch QR, social list, thank-you note',
    bestForText: 'Boutiques · Salons · Home brands',
    style: 'cute',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ['boutique', 'salon', 'nail', 'bakery', 'kids', 'cafe'],
    archetype: 'connect-with-us',
    defaultThemeId: 'blush-pink',
    defaultHeadline: 'Connect with us!',
    defaultSubtext: 'Thanks for supporting our small business!',
    defaultFooter: 'Thank You!',
    defaultLabel: 'SCAN ME',
    supports: { brand: true, rating: true, shortLink: false, contacts: true, nfc: false, footer: true },
  },
  {
    id: 'uni-floral-band',
    name: 'Floral Band',
    description: 'Line-art band, script name, contacts',
    bestForText: 'Florists · Boutiques · Bridal',
    style: 'cute',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ['boutique', 'salon', 'nail', 'bakery', 'jeweller', 'kids'],
    archetype: 'floral-band',
    defaultThemeId: 'blush-pink',
    defaultHeadline: 'Your Business',
    defaultSubtext: 'SCAN ME & STAY CONNECTED',
    defaultFooter: 'Thank you for visiting',
    defaultLabel: 'SCAN ME',
    supports: { brand: true, rating: false, shortLink: true, contacts: true, nfc: false, footer: true },
  },
  {
    id: 'uni-social-card',
    name: 'Social Card',
    description: 'Large QR with logo, handle, contacts',
    bestForText: 'Studios · Creators · Interiors',
    style: 'modern',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ['interior', 'boutique', 'salon', 'cafe', 'gym', 'repairs'],
    archetype: 'social-card',
    defaultThemeId: 'ivory',
    defaultHeadline: 'Contact:',
    defaultSubtext: 'Scan to connect instantly',
    defaultFooter: 'Scan with your camera',
    defaultLabel: 'SCAN',
    supports: { brand: true, rating: false, shortLink: true, contacts: true, nfc: false, footer: true },
  },
  {
    id: 'uni-minimal-follow',
    name: 'Minimal Follow',
    description: 'Script name, fine lines, quiet luxury',
    bestForText: 'Creators · Designers · Spas',
    style: 'premium',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ['interior', 'salon', 'jeweller', 'boutique', 'hotel'],
    archetype: 'minimal-follow',
    defaultThemeId: 'linen',
    defaultHeadline: 'Your Business',
    defaultSubtext: 'SCAN TO CONNECT',
    defaultFooter: 'Quiet luxury',
    defaultLabel: 'SCAN',
    supports: { brand: true, rating: false, shortLink: true, contacts: true, nfc: false, footer: true },
  },
  {
    id: 'uni-bold-band',
    name: 'Bold Band',
    description: 'Colour block top, SCAN ME tag',
    bestForText: 'Any shop',
    style: 'bold',
    primaryDestination: 'smart',
    destinations: ALL_DESTS,
    madeForPrimary: false,
    categories: ALL_CATS,
    archetype: 'bold-band',
    defaultThemeId: 'teal',
    defaultHeadline: 'Scan with your camera',
    defaultSubtext: 'Quick, easy, no typing needed.',
    defaultFooter: 'Scan the QR code with your phone camera',
    defaultLabel: 'SCAN ME',
    supports: { brand: true, rating: false, shortLink: true, contacts: false, nfc: false, footer: true },
  },
];

interface RawTemplate {
  id: string;
  name: string;
  desc: string;
  bestFor: string;
  style: Exclude<StyleFamily, 'all'>;
  cats: Exclude<ShopCategoryId, 'all'>[];
  themeId: string;
  headline: string;
  subtext: string;
  footer: string;
  label: string;
}

function makeTemplates(dest: DestinationType, items: RawTemplate[]): StandTemplate[] {
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.desc,
    bestForText: item.bestFor,
    style: item.style,
    primaryDestination: dest,
    destinations: [dest],
    madeForPrimary: true,
    categories: item.cats,
    archetype: 'classic-corners',
    defaultThemeId: item.themeId,
    defaultHeadline: item.headline,
    defaultSubtext: item.subtext,
    defaultFooter: item.footer,
    defaultLabel: item.label,
    supports: {
      brand: true,
      rating: true,
      shortLink: true,
      contacts: true,
      nfc: true,
      footer: true,
    },
  }));
}

// 15 Smart QR Templates (Cute 2+2=4, Premium 3+1=4, Modern 4+2=6, Minimal 2+1=3, Bold 4+1=5 -> total 22 with 7 universal)
const SMART_TEMPLATES = makeTemplates('smart', [
  { id: 'smart-stamp-card', name: 'Stamp Card', desc: 'A white loyalty card with ticket notches and stamps', bestFor: 'Cafés · Bakeries · Salons · Juice bars', style: 'cute', cats: ['cafe', 'bakery', 'salon', 'nail', 'kids'], themeId: 'teal', headline: 'Collect stamps, get rewarded', subtext: 'Every visit counts', footer: 'Plus our reviews, Instagram and more', label: 'STAMP CARD' },
  { id: 'smart-phone-preview', name: 'Phone Preview', desc: 'A phone shows the shop page next to the QR', bestFor: 'Boutiques · Studios · Clinics · Gyms', style: 'modern', cats: ['boutique', 'interior', 'clinic', 'gym', 'salon'], themeId: 'google-blue', headline: 'Everything about us, in one scan', subtext: 'Stamp card, reviews, chat and directions on one page', footer: 'No app needed', label: 'Scan to open our page' },
  { id: 'smart-shopping-list', name: 'Shopping List', desc: 'A spiral notepad with a checklist of what the page does', bestFor: 'Kirana · Grocery · Chemists · Hardware', style: 'bold', cats: ['kirana', 'clinic', 'repairs', 'bakery'], themeId: 'forest', headline: 'Our shop, on your phone', subtext: 'One scan opens it all', footer: 'No app needed', label: 'SCAN ME' },
  { id: 'smart-bento-board', name: 'Bento Board', desc: 'Tiles: big QR, reviews, Instagram, stamps, chat', bestFor: 'Studios · Cafés · Boutiques · Gyms', style: 'modern', cats: ['interior', 'cafe', 'boutique', 'gym'], themeId: 'lavender', headline: 'All of us, one scan', subtext: 'Stamp card · Reviews · Chat', footer: 'Chat & directions', label: 'SCAN' },
  { id: 'smart-shop-front', name: 'Shop Front', desc: 'Striped awning, signboard name, QR in the window', bestFor: 'Kirana · Bakeries · Chemists · Any local shop', style: 'bold', cats: ['kirana', 'bakery', 'cafe', 'kids'], themeId: 'coral', headline: 'Our whole shop, in one scan', subtext: 'Stamp card, reviews, chat and directions', footer: 'Welcome in!', label: 'OPEN' },
  { id: 'smart-editorial', name: 'Editorial', desc: 'Huge serif type, numbered list, fine rules', bestFor: 'Boutiques · Fine dining · Salons · Jewellers', style: 'premium', cats: ['boutique', 'restaurant', 'salon', 'jeweller'], themeId: 'ivory', headline: 'One scan.', subtext: 'Everything we offer, on one page', footer: 'OUR SHOP PAGE', label: '01—04' },
  { id: 'smart-velvet-night', name: 'Velvet Night', desc: 'Deep navy, soft rings, serif italic, fine frame', bestFor: 'Salons · Spas · Lounges · Hotels', style: 'premium', cats: ['salon', 'hotel', 'restaurant', 'jeweller'], themeId: 'night-gold', headline: 'Scan to be one of our regulars', subtext: 'WELCOME TO', footer: 'Stamp card, reviews, chat and directions', label: 'VIP' },
  { id: 'smart-clean-white', name: 'Clean White', desc: 'Big QR, one line, a quiet row of marks', bestFor: 'Any shop · Clinics · Offices · Studios', style: 'minimal', cats: ALL_CATS, themeId: 'clean-white', headline: 'One scan, everything about us', subtext: 'Stamps · Reviews · Social · Maps', footer: 'No app needed', label: 'SCAN' },
  { id: 'smart-colour-split', name: 'Colour Split', desc: 'One colour block, QR across the edge, a short list', bestFor: 'Cafés · Studios · Boutiques · Any shop', style: 'minimal', cats: ['cafe', 'interior', 'boutique', 'salon'], themeId: 'sea-green', headline: 'Scan. See it all.', subtext: 'Our page, no app needed', footer: 'Stamp card · Reviews · Maps', label: 'SCAN' },
  { id: 'smart-app-icons', name: 'App Icons', desc: 'Four big app tiles in a row, a large QR below', bestFor: 'Cafés · Restaurants · Salons · Any shop', style: 'modern', cats: ['cafe', 'restaurant', 'salon', 'boutique'], themeId: 'royal-blue', headline: 'Find us everywhere, with one scan', subtext: 'Reviews · Instagram · WhatsApp · Directions', footer: 'Plus a stamp card for our regulars', label: 'SCAN' },
  { id: 'smart-brand-orbit', name: 'Brand Orbit', desc: 'QR in the middle, four big brand marks around it', bestFor: 'Cafés · Bakeries · Salons · Gift shops', style: 'cute', cats: ['cafe', 'bakery', 'salon', 'kids', 'boutique'], themeId: 'insta-pink', headline: 'Scan once, find us everywhere', subtext: 'Stamps · Reviews · Social · Chat', footer: 'One page, no app', label: 'SCAN' },
  { id: 'smart-privilege-card', name: 'Privilege Card', desc: 'A members’ card with a chip and ten stamps, serif type', bestFor: 'Salons · Spas · Fine dining · Boutiques', style: 'premium', cats: ['salon', 'restaurant', 'boutique', 'jeweller', 'hotel'], themeId: 'emerald', headline: 'Become a regular', subtext: 'PRIVILEGE CARD · Every visit earns a stamp', footer: 'Scan at the counter on every visit', label: 'VIP CARD' },
  { id: 'smart-big-buttons', name: 'Big Buttons', desc: 'Four large pill buttons with brand marks, QR beside', bestFor: 'Restaurants · Gyms · Clinics · Any shop', style: 'modern', cats: ['restaurant', 'gym', 'clinic', 'repairs'], themeId: 'clean-white', headline: 'Reviews, reels, routes & more', subtext: 'Everything on one page, one scan away', footer: 'No app needed', label: 'Scan me' },
  { id: 'smart-shop-bill', name: 'Shop Bill', desc: 'A till bill listing what one scan gets you', bestFor: 'Kirana · Cafés · Sweet shops · Bakeries', style: 'bold', cats: ['kirana', 'cafe', 'bakery', 'restaurant'], themeId: 'amber', headline: 'TOTAL: 1 SCAN', subtext: 'Every item on our shop page', footer: 'Keep this receipt', label: 'BILL' },
  { id: 'smart-signal-arrow', name: 'Signal Arrow', desc: 'White card, yellow blocks, a big arrow to the QR', bestFor: 'Any shop · Studios · Offices · Retail', style: 'bold', cats: ALL_CATS, themeId: 'signal-yellow', headline: 'SCAN FOR OUR SHOP PAGE', subtext: 'Stamp card, reviews & more', footer: 'SCAN HERE', label: 'SCAN HERE' },
]);

// 8 UPI Payment Templates (+ 7 universal = 15)
const UPI_TEMPLATES = makeTemplates('upi', [
  { id: 'upi-scan-and-pay', name: 'Scan & Pay', desc: 'Classic counter standee with app names', bestFor: 'Every shop · Kirana · Cafés', style: 'modern', cats: ALL_CATS, themeId: 'royal-blue', headline: 'SCAN & PAY', subtext: 'with any UPI app', footer: 'Money goes straight to our bank', label: 'GPay · PhonePe · Paytm · BHIM' },
  { id: 'upi-gold-pay', name: 'Gold Pay', desc: 'Black and gold, refined serif', bestFor: 'Jewellers · Fine dining · Boutiques', style: 'premium', cats: ['jeweller', 'restaurant', 'boutique', 'hotel'], themeId: 'night-gold', headline: 'Pay with UPI', subtext: 'GPAY · PHONEPE · PAYTM · BHIM', footer: 'Instant bank transfer', label: 'GOLD PAY' },
  { id: 'upi-happy-coins', name: 'Happy Coins', desc: 'Bouncy coins, soft blob, rounded type', bestFor: 'Kids stores · Bakeries · Street food', style: 'cute', cats: ['kids', 'bakery', 'cafe', 'kirana'], themeId: 'mint', headline: 'Scan & pay', subtext: 'Any UPI app works!', footer: 'Instant & secure', label: '₹' },
  { id: 'upi-counter-scan-me', name: 'Counter Scan Me', desc: 'Monogram, rounded QR card with SCAN ME tag, app chips', bestFor: 'Supermarkets · Pharmacies · Any counter', style: 'modern', cats: ['kirana', 'clinic', 'repairs', 'cafe'], themeId: 'teal', headline: 'Scan & Pay', subtext: 'Pay securely using any UPI app', footer: 'GPay · PhonePe · Paytm', label: 'SCAN ME' },
  { id: 'upi-navy-scan-pay', name: 'Navy Scan & Pay', desc: 'Navy header, huge condensed caps, merchant ID box, app chips', bestFor: 'Cafés · Restaurants · Retail', style: 'bold', cats: ['cafe', 'restaurant', 'kirana', 'repairs'], themeId: 'navy', headline: 'SCAN & PAY', subtext: 'ALL UPI APPS ACCEPTED', footer: 'GPay · PhonePe · Paytm', label: 'INSTANT UPI' },
  { id: 'upi-acrylic-minimal', name: 'Acrylic Minimal', desc: 'Thin black frame, UPI ID chip, real app logos', bestFor: 'Studios · Boutiques · Any counter', style: 'minimal', cats: ['interior', 'boutique', 'salon', 'clinic'], themeId: 'clean-white', headline: 'Scan using any app to pay', subtext: 'ACCEPTED ON ALL UPI APPS', footer: 'GPay · PhonePe · Paytm', label: 'UPI' },
  { id: 'upi-scan-settle', name: 'Scan & Settle', desc: 'Elegant serif, blush arch, rupee mark', bestFor: 'Salons · Spas · Boutiques', style: 'premium', cats: ['salon', 'nail', 'boutique', 'jeweller'], themeId: 'blush-pink', headline: 'Scan & settle', subtext: 'Instant checkout with any UPI app', footer: 'INSTANT UPI', label: '₹' },
  { id: 'upi-quick-upi-pay', name: 'Quick UPI Pay', desc: 'Serif with italic, soft hill, UPI ID pill', bestFor: 'Bakeries · Cafés · Delis', style: 'modern', cats: ['bakery', 'cafe', 'restaurant', 'kirana'], themeId: 'olive-sage', headline: 'Quick & easy UPI pay', subtext: 'Scan with any UPI app to pay your bill', footer: 'ALL UPI APPS', label: 'UPI ACCEPTED' },
]);

// 8 Google Review Templates (+ 7 universal = 15)
const REVIEW_TEMPLATES = makeTemplates('review', [
  { id: 'rev-five-star-bubble', name: 'Five Star Bubble', desc: 'Speech bubble, big stars, soft blobs', bestFor: 'Cafés · Salons · Bakeries', style: 'cute', cats: ['cafe', 'salon', 'bakery', 'nail', 'kids'], themeId: 'candy-pink', headline: 'Loved your visit? Tell Google!', subtext: 'Thank you for visiting', footer: 'Thank you for visiting', label: '5 STARS' },
  { id: 'rev-star-block', name: 'Star Block', desc: 'Bold slanted colour block, giant stars', bestFor: 'Gyms · Retail · Clinics', style: 'bold', cats: ['gym', 'kirana', 'clinic', 'repairs'], themeId: 'google-blue', headline: 'Rate us 5 stars', subtext: 'Takes 30 seconds. Means the world to us.', footer: 'Review us on Google', label: 'GOOGLE' },
  { id: 'rev-google-counter', name: 'Google Counter', desc: 'Big Google G, scanner corners, colour bar', bestFor: 'Any shop', style: 'modern', cats: ALL_CATS, themeId: 'clean-white', headline: 'Your opinion matters!', subtext: 'Review us on Google', footer: 'Scan to leave a review', label: 'GOOGLE' },
  { id: 'rev-olive-five-star', name: 'Olive Five Star', desc: 'Serif two-tone headline, gold rule, diagonal blocks', bestFor: 'Restaurants · Cafés · Bistros', style: 'modern', cats: ['restaurant', 'cafe', 'bakery', 'hotel'], themeId: 'olive-sage', headline: 'Loved it? Tell Google', subtext: 'Your 5-star review helps our kitchen grow', footer: 'SCAN TO RATE', label: 'SCAN TO RATE' },
  { id: 'rev-blush-salon', name: 'Blush Salon', desc: 'Italic rose headline, soft circle, pink wave', bestFor: 'Salons · Boutiques · Bridal', style: 'premium', cats: ['salon', 'nail', 'boutique', 'jeweller'], themeId: 'blush-pink', headline: 'Loved your visit?', subtext: 'Scan to leave us a quick Google review', footer: 'REVIEW US ON GOOGLE', label: 'REVIEW' },
  { id: 'rev-calm-arch', name: 'Calm Arch', desc: 'Elegant serif, deep arch holding the QR', bestFor: 'Clinics · Spas · Wellness', style: 'minimal', cats: ['clinic', 'salon', 'hotel', 'interior'], themeId: 'sea-green', headline: 'Your words matter', subtext: 'Share your experience on Google', footer: 'SCAN TO REVIEW', label: 'REVIEW' },
  { id: 'rev-till-receipt', name: 'Till Receipt', desc: 'Paper receipt, zigzag edges, starred rows', bestFor: 'Cafés · Bakeries · Retail', style: 'minimal', cats: ['cafe', 'bakery', 'kirana', 'restaurant'], themeId: 'clean-white', headline: 'RATE YOUR VISIT', subtext: 'Scan below to leave a quick 5-star review', footer: 'THANK YOU · VISIT AGAIN', label: '5 STARS' },
  { id: 'rev-thank-you-script', name: 'Thank-You Script', desc: 'Handwritten headline, dotted QR, lots of space', bestFor: 'Boutiques · Studios · Ateliers', style: 'minimal', cats: ['boutique', 'interior', 'salon', 'bakery'], themeId: 'linen', headline: 'Leave a Review', subtext: 'THANK YOU', footer: 'SEE YOU AGAIN SOON', label: 'GOOGLE' },
]);

// 9 Instagram Follow Templates (+ 7 universal = 16)
const INSTAGRAM_TEMPLATES = makeTemplates('instagram', [
  { id: 'ig-insta-glow', name: 'Insta Glow', desc: 'Full Instagram gradient, white card', bestFor: 'Boutiques · Salons · Cafés', style: 'bold', cats: ['boutique', 'salon', 'cafe', 'nail', 'bakery'], themeId: 'insta-pink', headline: 'Follow us on Instagram', subtext: 'Tag us in your posts', footer: '@yourshop', label: 'FOLLOW' },
  { id: 'ig-profile-card', name: 'Profile Card', desc: 'Phone profile with Follow button and posts', bestFor: 'Creators · Studios · Boutiques', style: 'modern', cats: ['interior', 'boutique', 'salon', 'cafe'], themeId: 'insta-pink', headline: 'Follow', subtext: 'Scan to follow us', footer: '@yourshop', label: 'Follow' },
  { id: 'ig-polaroid', name: 'Polaroid', desc: 'Taped polaroid, hearts, handwritten handle', bestFor: 'Cafés · Bakeries · Gift shops', style: 'cute', cats: ['cafe', 'bakery', 'kids', 'boutique'], themeId: 'blush-pink', headline: 'Follow our story', subtext: 'Tag us & share the love', footer: '@yourshop', label: 'IG' },
  { id: 'ig-instagram-post', name: 'Instagram Post', desc: 'The QR inside a post, with likes, comments and share', bestFor: 'Bakeries · Cafés · Gift shops', style: 'modern', cats: ['bakery', 'cafe', 'kids', 'restaurant'], themeId: 'clean-white', headline: 'Double tap in real life', subtext: 'Scan to follow us, tag your photos and see daily updates', footer: 'TAG US IN STORIES', label: 'POST' },
  { id: 'ig-editorial-spine', name: 'Editorial Spine', desc: 'Black spine, big two-tone caps, offset QR card', bestFor: 'Cafés · Streetwear · Studios', style: 'bold', cats: ['cafe', 'boutique', 'interior', 'gym'], themeId: 'cobalt', headline: 'FOLLOW OUR STORY', subtext: 'New drops, offers & behind the scenes', footer: 'SCAN NOW', label: 'SCAN NOW' },
  { id: 'ig-snap-and-tag', name: 'Snap & Tag', desc: 'Green hills, serif headline, QR card with a Follow tag', bestFor: 'Cafés · Dessert · Bakeries', style: 'cute', cats: ['cafe', 'bakery', 'restaurant', 'kids'], themeId: 'matcha', headline: 'Snap, share & tag us!', subtext: 'Share your sweet moment on Instagram', footer: 'POINT CAMERA TO SCAN', label: 'Follow us' },
  { id: 'ig-terracotta-frame', name: 'Terracotta Frame', desc: 'Ruled frame, vertical handle, serif with italic', bestFor: 'Skincare · Spas · Home décor', style: 'premium', cats: ['salon', 'interior', 'boutique', 'jeweller'], themeId: 'terracotta', headline: 'Stay connected', subtext: 'New arrivals, studio notes & offers', footer: 'SCAN TO FOLLOW', label: 'INSTAGRAM' },
  { id: 'ig-pink-diary', name: 'Pink Diary', desc: 'Soft pink fade, sparkles, handle on a pill', bestFor: 'Nail studios · Salons · Gift shops', style: 'cute', cats: ['nail', 'salon', 'kids', 'boutique'], themeId: 'candy-pink', headline: 'Follow our studio diary', subtext: 'Scan to see fresh work & tag your glow-up', footer: 'Scan with your phone camera', label: 'IG' },
  { id: 'ig-script-connect', name: 'Script Connect', desc: 'Handwritten headline, dotted QR, handle pill', bestFor: 'Studios · Ateliers · Boutiques', style: 'minimal', cats: ['interior', 'boutique', 'salon', 'bakery'], themeId: 'lavender', headline: 'Let’s Connect', subtext: 'FOLLOW US ON INSTAGRAM', footer: '@YOURSHOP', label: 'IG' },
]);

// 8 Google Maps Location Templates (+ 7 universal = 15)
const MAPS_TEMPLATES = makeTemplates('maps', [
  { id: 'map-city-map', name: 'City Map', desc: 'Streets, park, river and a big red pin', bestFor: 'Restaurants · Clinics · Stores', style: 'modern', cats: ['restaurant', 'clinic', 'kirana', 'cafe'], themeId: 'google-blue', headline: 'Find us here', subtext: 'Save us for next time or share with a friend.', footer: 'Directions on Google Maps', label: 'MAPS' },
  { id: 'map-route-line', name: 'Route Line', desc: 'Dotted route from you to the pin', bestFor: 'Studios · Boutiques · Offices', style: 'minimal', cats: ['interior', 'boutique', 'clinic', 'salon'], themeId: 'cherry', headline: 'Come find us', subtext: 'Directions in one scan', footer: 'Open in Google Maps', label: 'ROUTE' },
  { id: 'map-little-town', name: 'Little Town', desc: 'Pastel streets, trees, houses, heart pin', bestFor: 'Bakeries · Pet shops · Kids stores', style: 'cute', cats: ['bakery', 'kids', 'cafe', 'boutique'], themeId: 'mint', headline: 'Little town', subtext: 'Follow the map right to our door', footer: 'See you soon', label: 'PIN' },
  { id: 'map-flagship-map', name: 'Flagship Map', desc: 'Big caps with blue second line, map route, directions button', bestFor: 'Retail · Showrooms · Hard-to-find shops', style: 'modern', cats: ['interior', 'kirana', 'repairs', 'boutique'], themeId: 'google-blue', headline: 'FIND US ON MAPS', subtext: 'Scan for turn-by-turn directions to our store', footer: 'GET DIRECTIONS', label: 'GET DIRECTIONS' },
  { id: 'map-and-address', name: 'Map & Address', desc: 'Street map top half, script headline, address below', bestFor: 'Cafés · Restaurants · Shops', style: 'modern', cats: ['cafe', 'restaurant', 'boutique', 'bakery'], themeId: 'cherry', headline: 'Find us on Maps', subtext: 'SCAN FOR LIVE DIRECTIONS', footer: 'Save our pin for your next visit', label: 'MAPS' },
  { id: 'map-dotted-route', name: 'Dotted Route', desc: 'Map band, dotted route to a big pin', bestFor: 'Clinics · Studios · Offices', style: 'minimal', cats: ['clinic', 'interior', 'hotel', 'salon'], themeId: 'cherry', headline: 'Find us on Maps', subtext: 'Scan for turn-by-turn directions, entrance notes and parking', footer: 'DIRECTIONS & PARKING', label: 'DIRECTIONS' },
  { id: 'map-green-squircle-pin', name: 'Green Squircle Pin', desc: 'Deep green squircle around the QR, pin on top', bestFor: 'Architects · Studios · Galleries', style: 'premium', cats: ['interior', 'boutique', 'hotel', 'jeweller'], themeId: 'forest', headline: 'VISIT OUR STUDIO', subtext: 'SCAN FOR DIRECTIONS', footer: 'OPEN GOOGLE MAPS', label: 'MAPS' },
  { id: 'map-signboard', name: 'Scan Me Signboard', desc: 'Huge condensed caps, big pin, features row', bestFor: 'Restaurants · Dhabas · Bakeries', style: 'bold', cats: ['restaurant', 'bakery', 'kirana', 'repairs'], themeId: 'amber', headline: 'SCAN ME', subtext: 'TO FIND US ON GOOGLE MAPS', footer: 'Turn-by-turn · Save our pin · Open in Maps', label: 'MAPS' },
]);

// 8 WhatsApp Chat Templates (+ 7 universal = 15)
const WHATSAPP_TEMPLATES = makeTemplates('whatsapp', [
  { id: 'wa-chat-screen', name: 'Chat Screen', desc: 'Real chat header and message bubbles', bestFor: 'Restaurants · Home bakers · Repairs', style: 'modern', cats: ['restaurant', 'bakery', 'repairs', 'kirana'], themeId: 'whatsapp-green', headline: 'Scan to chat on WhatsApp', subtext: 'online', footer: 'Hi! Can I order on WhatsApp?', label: 'WHATSAPP' },
  { id: 'wa-order-now', name: 'Order Now', desc: 'Bright WhatsApp green, huge headline', bestFor: 'Cloud kitchens · Sweet shops · Grocers', style: 'bold', cats: ['restaurant', 'bakery', 'kirana', 'cafe'], themeId: 'whatsapp-green', headline: 'ORDER NOW', subtext: 'on WhatsApp · we reply fast', footer: 'Tap to message us', label: 'ORDER' },
  { id: 'wa-quiet-chat', name: 'Quiet Chat', desc: 'Fine lines, serif, plenty of space', bestFor: 'Consultants · Tailors · Designers', style: 'minimal', cats: ['interior', 'boutique', 'clinic', 'jeweller'], themeId: 'clean-white', headline: 'Let’s talk', subtext: 'Direct chat on WhatsApp', footer: 'Save our number', label: 'CHAT' },
  { id: 'wa-chat-window', name: 'Chat Window', desc: 'WhatsApp chat header and bubbles, green scan corners', bestFor: 'Cafés · Home kitchens', style: 'modern', cats: ['cafe', 'bakery', 'restaurant', 'kirana'], themeId: 'whatsapp-green', headline: 'Order on WhatsApp', subtext: 'Hi! I would like to place an order', footer: 'Order · Pickup · Support', label: 'WHATSAPP' },
  { id: 'wa-order-now-header', name: 'Order Now Header', desc: 'Deep green header, huge condensed type, big number', bestFor: 'Restaurants · Cloud kitchens · Takeaways', style: 'bold', cats: ['restaurant', 'kirana', 'bakery', 'repairs'], themeId: 'forest', headline: 'ORDER NOW', subtext: 'CHAT WITH US DIRECTLY ON WHATSAPP', footer: 'Quick replies · Easy orders · Bookings', label: 'CHAT' },
  { id: 'wa-clinic-desk', name: 'Clinic Desk', desc: 'Emerald header, green two-tone headline, booking chips', bestFor: 'Clinics · Salons · Service desks', style: 'modern', cats: ['clinic', 'salon', 'repairs', 'gym'], themeId: 'emerald', headline: 'Message us on WhatsApp', subtext: 'Book appointments and ask questions in seconds', footer: 'SCAN TO CHAT', label: 'Book visit · Ask · Reschedule' },
  { id: 'wa-ivory-concierge', name: 'Ivory Concierge', desc: 'Large WhatsApp mark, serif with gold italic', bestFor: 'Boutiques · Bridal · Jewellers', style: 'premium', cats: ['boutique', 'jeweller', 'salon', 'hotel'], themeId: 'ivory', headline: 'Personal styling & inquiries', subtext: 'Scan to chat with our team on WhatsApp', footer: 'WHATSAPP CONCIERGE', label: 'CONCIERGE' },
  { id: 'wa-green-squircle', name: 'Green Squircle', desc: 'Script headline, deep green squircle around the QR', bestFor: 'Studios · Nail bars · Boutiques', style: 'minimal', cats: ['interior', 'nail', 'boutique', 'salon'], themeId: 'forest', headline: 'Chat with us', subtext: 'APPOINTMENTS & INQUIRIES', footer: 'BOOK A SLOT · ORDERS · QUESTIONS', label: 'MESSAGE ON WHATSAPP' },
]);

// 8 Guest WiFi Templates (+ 7 universal = 15)
const WIFI_TEMPLATES = makeTemplates('wifi', [
  { id: 'wifi-waves', name: 'WiFi Waves', desc: 'Big signal waves, network card', bestFor: 'Cafés · Co-working · Hotels', style: 'modern', cats: ['cafe', 'hotel', 'interior', 'clinic'], themeId: 'royal-blue', headline: 'Free WiFi', subtext: 'Scan to connect. No password typing.', footer: 'CONNECT', label: 'CONNECT' },
  { id: 'wifi-cafe-cup', name: 'Café Cup', desc: 'Coffee cup with WiFi steam', bestFor: 'Cafés · Bakeries · Tea shops', style: 'cute', cats: ['cafe', 'bakery', 'restaurant'], themeId: 'cafe-kraft', headline: 'Free WiFi', subtext: 'Enjoy a cup on us & surf away', footer: 'Scan to connect', label: 'FREE WIFI' },
  { id: 'wifi-plain', name: 'Plain WiFi', desc: 'Huge type, monospace details', bestFor: 'Studios · Offices · Salons', style: 'minimal', cats: ['interior', 'salon', 'clinic', 'repairs'], themeId: 'clean-white', headline: 'WIFI', subtext: 'Point your camera at the code', footer: 'GUEST NETWORK', label: 'WIFI' },
  { id: 'wifi-guest-access-pass', name: 'Guest Access Pass', desc: 'Two-tone caps, signal rings, network and password box', bestFor: 'Coworking · Cafés · Offices', style: 'modern', cats: ['cafe', 'hotel', 'interior', 'gym'], themeId: 'cobalt', headline: 'GUEST WIFI', subtext: 'Scan with your camera to join instantly', footer: 'No password typing', label: 'FREE' },
  { id: 'wifi-hotel-lobby', name: 'Hotel Lobby', desc: 'WiFi mark on a soft disc, elegant serif, two columns', bestFor: 'Hotels · Homestays · Clinics', style: 'premium', cats: ['hotel', 'clinic', 'jeweller', 'salon'], themeId: 'ivory', headline: 'Complimentary guest WiFi', subtext: 'Point your phone camera at the code below to join automatically', footer: 'Welcome', label: 'WIFI' },
  { id: 'wifi-big-type', name: 'Big WiFi Type', desc: 'Huge WIFI, orange accents, offset QR card', bestFor: 'Cafés · Tea rooms · Studios', style: 'bold', cats: ['cafe', 'bakery', 'interior', 'kids'], themeId: 'amber', headline: 'WIFI', subtext: 'SCAN TO JOIN · Instant guest access', footer: 'JOIN NOW', label: 'FREE' },
  { id: 'wifi-matte-charcoal', name: 'Matte Charcoal', desc: 'Dark card, big WiFi mark, mint accents, details boxes', bestFor: 'Lounges · Gaming cafés · Hotels', style: 'modern', cats: ['hotel', 'restaurant', 'gym', 'repairs'], themeId: 'graphite-mint', headline: 'CONNECT TO WIFI', subtext: 'FREE WIFI', footer: 'SCAN TO CONNECT', label: 'FREE WIFI' },
  { id: 'wifi-bistro-table-card', name: 'Bistro Table Card', desc: 'Ruled frame, serif with italic, diagonal band', bestFor: 'Bistros · Wine bars · Restaurants', style: 'premium', cats: ['restaurant', 'cafe', 'hotel', 'bakery'], themeId: 'terracotta', headline: 'Join our network', subtext: 'Scan with your phone camera to connect', footer: 'GUEST WIFI', label: 'WIFI' },
]);

// 8 Website or Any Link Templates (+ 7 universal = 15)
const WEBSITE_TEMPLATES = makeTemplates('website', [
  { id: 'web-menu-card', name: 'Menu Card', desc: 'Classic restaurant menu, cutlery, ornaments', bestFor: 'Restaurants · Bistros · Dhabas', style: 'premium', cats: ['restaurant', 'cafe', 'bakery', 'hotel'], themeId: 'cafe-kraft', headline: 'MENU', subtext: 'Scan to see today’s menu', footer: 'Bon appétit', label: 'MENU' },
  { id: 'web-browser-window', name: 'Browser Window', desc: 'Website window with address bar', bestFor: 'Online stores · Agencies · Studios', style: 'modern', cats: ['interior', 'boutique', 'repairs', 'clinic'], themeId: 'clean-white', headline: 'Scan to open', subtext: 'Open on your phone. No app needed.', footer: 'example.com', label: 'Scan to open' },
  { id: 'web-polish-studio', name: 'Polish Studio', desc: 'Nail polish bottle, sparkles, script name', bestFor: 'Nail studios · Salons · Spas', style: 'cute', cats: ['nail', 'salon', 'boutique', 'kids'], themeId: 'lavender', headline: 'Book your nail', subtext: 'Pick a time that suits you', footer: 'Your Business', label: 'BOOK' },
  { id: 'web-bistro-digital-menu', name: 'Bistro Digital Menu', desc: 'Soft circles, serif two-tone, scan-to-order pill', bestFor: 'Restaurants · Cafés · Bistros', style: 'modern', cats: ['restaurant', 'cafe', 'bakery', 'hotel'], themeId: 'terracotta', headline: 'Digital menu', subtext: 'Seasonal dishes, specials & drinks', footer: 'SCAN TO ORDER', label: 'TABLE SERVICE' },
  { id: 'web-blush-service-menu', name: 'Blush Service Menu', desc: 'Soft circles, serif with rose italic, pink corners', bestFor: 'Nail studios · Salons · Spas', style: 'cute', cats: ['nail', 'salon', 'boutique', 'jeweller'], themeId: 'blush-pink', headline: 'Service menu', subtext: 'Scan for prices, designs & booking', footer: 'SCAN TO VIEW MENU', label: 'MENU' },
  { id: 'web-sage-arch', name: 'Sage Arch', desc: 'Elegant serif, deep arch holding the QR', bestFor: 'Interiors · Studios · Boutiques', style: 'premium', cats: ['interior', 'boutique', 'jeweller', 'hotel'], themeId: 'olive-sage', headline: 'Studio lookbook', subtext: 'Scan for our designs, prices and swatches', footer: 'SCAN TO EXPLORE', label: 'EXPLORE' },
  { id: 'web-catalogue-index', name: 'Catalogue Index', desc: 'Editorial index, big two-tone caps, link bar', bestFor: 'Studios · Showrooms · Wholesale', style: 'modern', cats: ['interior', 'kirana', 'jeweller', 'boutique'], themeId: 'royal-blue', headline: 'VIEW CATALOGUE', subtext: 'Scan to open our current collection, product details and prices', footer: 'CATALOGUES & PRICES', label: '01 / DIGITAL INDEX' },
  { id: 'web-spa-rituals', name: 'Spa Rituals', desc: 'Thin frame, leaf mark, serif with italic, soft halo', bestFor: 'Spas · Wellness · Clinics', style: 'minimal', cats: ['salon', 'clinic', 'hotel', 'interior'], themeId: 'sea-green', headline: 'Treatments & rituals', subtext: 'Scan to view our menu, prices and online booking', footer: 'BOOK ONLINE · VIEW PRICES', label: 'SPA' },
]);

export const ALL_TEMPLATES: StandTemplate[] = [
  ...SMART_TEMPLATES,
  ...UPI_TEMPLATES,
  ...REVIEW_TEMPLATES,
  ...INSTAGRAM_TEMPLATES,
  ...MAPS_TEMPLATES,
  ...WHATSAPP_TEMPLATES,
  ...WIFI_TEMPLATES,
  ...WEBSITE_TEMPLATES,
  ...UNIVERSAL_TEMPLATES,
];

export const TOTAL_TEMPLATE_COUNT = ALL_TEMPLATES.length;

export function getTemplatesForDestination(dest: DestinationType): StandTemplate[] {
  const dedicated = ALL_TEMPLATES.filter((t) => t.madeForPrimary && t.primaryDestination === dest);
  const universal = ALL_TEMPLATES.filter((t) => !t.madeForPrimary && t.destinations.includes(dest));
  return [...dedicated, ...universal];
}

export function getDestinationCount(dest: DestinationType): number {
  return getTemplatesForDestination(dest).length;
}

export function getTemplateById(templateId: string): StandTemplate {
  return ALL_TEMPLATES.find((t) => t.id === templateId) || ALL_TEMPLATES[0];
}
