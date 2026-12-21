import { StandTheme } from '../types/vistaro';

/** All 30 Stand Colour Presets in exact order from the reference app */
export const STAND_THEMES: StandTheme[] = [
  { id: 'clean-white', name: 'Clean white', bg: '#FFFFFF', surface: '#F4F6F5', accent: '#111816', accentSoft: '#EFF2F1', ink: '#111816', muted: '#5F6E68', qrInk: '#111816' },
  { id: 'teal', name: 'Teal', bg: '#FFFFFF', surface: '#EBF6F3', accent: '#00685A', accentSoft: '#E3F4EE', ink: '#0E1F1C', muted: '#4C6660', qrInk: '#00685A' },
  { id: 'blush-pink', name: 'Blush pink', bg: '#FFF7F9', surface: '#FCE8EE', accent: '#C44569', accentSoft: '#FAE3EA', ink: '#2F151D', muted: '#7A5460', qrInk: '#9E2A4D' },
  { id: 'ivory', name: 'Ivory', bg: '#FAF5EC', surface: '#F1E7D7', accent: '#6B4F35', accentSoft: '#EDE2CF', ink: '#2D2218', muted: '#7A6754', qrInk: '#4B3420' },
  { id: 'charcoal', name: 'Charcoal', bg: '#1D2221', surface: '#2A3130', accent: '#E5F2EE', accentSoft: '#2E3836', ink: '#F7FAF9', muted: '#A9B8B3', qrInk: '#111816', isDark: true },
  { id: 'coral', name: 'Coral', bg: '#FFF8F6', surface: '#FDE8E2', accent: '#DC5336', accentSoft: '#FCE2DA', ink: '#2B1611', muted: '#7A544B', qrInk: '#B8391E' },
  { id: 'royal-blue', name: 'Royal blue', bg: '#F5F8FF', surface: '#E6EEFF', accent: '#1E40AF', accentSoft: '#E0EAFF', ink: '#101B3B', muted: '#506086', qrInk: '#1E3A8A' },
  { id: 'forest', name: 'Forest', bg: '#F4F8F4', surface: '#E2EEE2', accent: '#1B5E20', accentSoft: '#DFF0E0', ink: '#102412', muted: '#4F6652', qrInk: '#154A19' },
  { id: 'maroon', name: 'Maroon', bg: '#FCF5F6', surface: '#F3DFE3', accent: '#7F1D2D', accentSoft: '#F1DADF', ink: '#2A1015', muted: '#785057', qrInk: '#6B1524' },
  { id: 'night-gold', name: 'Night & gold', bg: '#141B29', surface: '#1F293D', accent: '#E0B84C', accentSoft: '#27334A', ink: '#F8F4E8', muted: '#A6B0C2', qrInk: '#141B29', isDark: true },
  { id: 'insta-pink', name: 'Insta pink', bg: '#FFF5F9', surface: '#FCE2EE', accent: '#C13584', accentSoft: '#FADAE9', ink: '#2C1122', muted: '#7A4F6A', qrInk: '#9B1F67' },
  { id: 'whatsapp-green', name: 'WhatsApp green', bg: '#F3FBF6', surface: '#DCF4E5', accent: '#128C4A', accentSoft: '#D7F3E2', ink: '#0E2418', muted: '#496E58', qrInk: '#0D6E39' },
  { id: 'google-blue', name: 'Google blue', bg: '#F5F9FF', surface: '#E2EEFF', accent: '#1A73E8', accentSoft: '#DCEAFF', ink: '#10213A', muted: '#4F6585', qrInk: '#1558B0' },
  { id: 'candy-pink', name: 'Candy pink', bg: '#FFF4F8', surface: '#FDDCE9', accent: '#E03E7E', accentSoft: '#FCD4E4', ink: '#331120', muted: '#804B62', qrInk: '#B8235E' },
  { id: 'mint', name: 'Mint', bg: '#F2FBF7', surface: '#DCF5EA', accent: '#0F9D76', accentSoft: '#D6F3E6', ink: '#0D261F', muted: '#4B7065', qrInk: '#0B7A5B' },
  { id: 'lavender', name: 'Lavender', bg: '#F8F5FF', surface: '#EAE3FD', accent: '#6D28D9', accentSoft: '#E6DDFD', ink: '#1E1138', muted: '#615182', qrInk: '#541CB0' },
  { id: 'olive-sage', name: 'Olive sage', bg: '#F6F7F1', surface: '#E5E9D8', accent: '#556B2F', accentSoft: '#E1E6D2', ink: '#222816', muted: '#61694F', qrInk: '#405222' },
  { id: 'rose', name: 'Rose', bg: '#FFF5F6', surface: '#F9DFE3', accent: '#BE3D5E', accentSoft: '#F7D8DD', ink: '#2E1119', muted: '#7A515B', qrInk: '#9B2B48' },
  { id: 'sea-green', name: 'Sea green', bg: '#F2F7F6', surface: '#DCE8E6', accent: '#2C6963', accentSoft: '#D6E4E2', ink: '#132624', muted: '#516967', qrInk: '#20514C' },
  { id: 'emerald', name: 'Emerald', bg: '#F1F7F4', surface: '#D7EAE0', accent: '#065F46', accentSoft: '#D2E8DD', ink: '#0A221B', muted: '#446359', qrInk: '#064E3B' },
  { id: 'linen', name: 'Linen', bg: '#F9F6F0', surface: '#ECE6DB', accent: '#262420', accentSoft: '#E7E0D3', ink: '#1E1C18', muted: '#6A655C', qrInk: '#1E1C18' },
  { id: 'cobalt', name: 'Cobalt', bg: '#F4F6FF', surface: '#E0E6FF', accent: '#254EDB', accentSoft: '#DCE3FF', ink: '#0F1A3F', muted: '#4C5A85', qrInk: '#1D3FA8' },
  { id: 'matcha', name: 'Matcha', bg: '#F5F7F0', surface: '#E4EAD8', accent: '#4C7A3D', accentSoft: '#DEE6D0', ink: '#192616', muted: '#586952', qrInk: '#3A602D' },
  { id: 'cherry', name: 'Cherry', bg: '#FFF4F5', surface: '#FADCE0', accent: '#C81E3A', accentSoft: '#F9D4DA', ink: '#300E14', muted: '#7A4A52', qrInk: '#A3152E' },
  { id: 'terracotta', name: 'Terracotta', bg: '#FBF5F1', surface: '#F0DFD3', accent: '#B8502C', accentSoft: '#EED9CA', ink: '#2B1810', muted: '#73574A', qrInk: '#933B1D' },
  { id: 'navy', name: 'Navy', bg: '#F4F6FA', surface: '#DFE5F0', accent: '#102A54', accentSoft: '#DAE1EE', ink: '#0B1A33', muted: '#4D5E7A', qrInk: '#102A54' },
  { id: 'amber', name: 'Amber', bg: '#FFF9F0', surface: '#FBEAD0', accent: '#C26A0A', accentSoft: '#F9E5C7', ink: '#2E1E0B', muted: '#755E40', qrInk: '#9A5206' },
  { id: 'graphite-mint', name: 'Graphite & mint', bg: '#1A2422', surface: '#253330', accent: '#36C29B', accentSoft: '#223832', ink: '#F3FAF8', muted: '#9DB8B1', qrInk: '#1A2422', isDark: true },
  { id: 'cafe-kraft', name: 'Cafe kraft', bg: '#F5ECE0', surface: '#E6D4BC', accent: '#603A1E', accentSoft: '#E2CEB4', ink: '#2C1B0F', muted: '#6F5440', qrInk: '#4D2D15' },
  { id: 'signal-yellow', name: 'Signal yellow', bg: '#FFFDF0', surface: '#FCF3B5', accent: '#141414', accentSoft: '#FAF0A8', ink: '#141414', muted: '#59553B', qrInk: '#141414' },
];

export const PARCEL_COLORS = [
  { id: 'teal', name: 'Teal', hex: '#00685A' },
  { id: 'forest', name: 'Forest', hex: '#1B5E20' },
  { id: 'pine', name: 'Deep pine', hex: '#0B3D32' },
  { id: 'royal', name: 'Royal blue', hex: '#1E40AF' },
  { id: 'cobalt', name: 'Bright blue', hex: '#2563EB' },
  { id: 'navy', name: 'Midnight', hex: '#0F172A' },
  { id: 'violet', name: 'Violet', hex: '#6D28D9' },
  { id: 'magenta', name: 'Insta pink', hex: '#BE185D' },
  { id: 'rose', name: 'Rose', hex: '#BE3D5E' },
  { id: 'maroon', name: 'Maroon', hex: '#7F1D1D' },
  { id: 'terracotta', name: 'Terracotta', hex: '#C2410C' },
  { id: 'amber', name: 'Amber', hex: '#B45309' },
  { id: 'espresso', name: 'Espresso', hex: '#5C3A21' },
];

export function getThemeById(themeId: string): StandTheme {
  return STAND_THEMES.find((t) => t.id === themeId) || STAND_THEMES[0];
}

export function getParcelColor(colorId: string): { id: string; name: string; hex: string } {
  return PARCEL_COLORS.find((c) => c.id === colorId) || PARCEL_COLORS[0];
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function resolveQrInk(
  theme: StandTheme,
  qrInkMode: 'auto' | 'black' | 'theme',
): string {
  if (qrInkMode === 'black') return '#111816';
  if (qrInkMode === 'theme') return theme.isDark ? '#111816' : theme.accent;
  return theme.qrInk;
}
