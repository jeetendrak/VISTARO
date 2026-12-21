import { DestinationDetails, DestinationType } from '../types/vistaro';

export interface QrValidationResult {
  ready: boolean;
  isSample: boolean;
  payload: string;
  errors: Record<string, string>;
  summaryText: string;
}

export function sanitizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isValidUrl(raw: string): boolean {
  const url = sanitizeUrl(raw);
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function isValidUpiId(raw: string): boolean {
  return /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(raw.trim());
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidEmail(raw: string): boolean {
  if (!raw.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function isValidInstagramHandle(raw: string): boolean {
  const cleaned = raw.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, '').replace(/^@/, '');
  return /^[a-zA-Z0-9._]{1,30}$/.test(cleaned);
}

export function normalizeInstagramHandle(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/\/.*$/, '')
    .replace(/^@/, '');
}

function escapeWifiField(val: string): string {
  return val.replace(/([\\;,:""])/g, '\\$1');
}

export function buildQrValidation(
  destination: DestinationType,
  details: DestinationDetails,
  businessName: string,
  shopId: string | null,
  originUrl: string,
): QrValidationResult {
  const errors: Record<string, string> = {};

  switch (destination) {
    case 'smart': {
      if (shopId) {
        return {
          ready: true,
          isSample: false,
          payload: `${originUrl}/s/${shopId}`,
          errors,
          summaryText: `${originUrl.replace(/^https?:\/\//, '')}/s/${shopId}`,
        };
      }
      return {
        ready: false,
        isSample: true,
        payload: `${originUrl}/s/demo-shop`,
        errors: { auth: 'Sign in with Google to activate your permanent Smart QR link.' },
        summaryText: 'Sign in to publish your shop page',
      };
    }

    case 'wifi': {
      const ssid = details.wifiSsid.trim();
      const pass = details.wifiPassword;
      if (!ssid) errors.wifiSsid = 'Enter the WiFi name.';
      if (details.wifiSecurity !== 'nopass') {
        if (!pass) {
          errors.wifiPassword = 'Enter the WiFi password.';
        } else if (details.wifiSecurity !== 'WEP' && pass.length < 8) {
          errors.wifiPassword = 'Password must be at least 8 characters.';
        }
      }
      const ready = Object.keys(errors).length === 0;
      const safeSsid = ready ? ssid : 'Shop_Guest';
      const safePass = ready ? pass : 'samplepass';
      const sec = details.wifiSecurity;
      const payload =
        sec === 'nopass'
          ? `WIFI:T:nopass;S:${escapeWifiField(safeSsid)};H:${details.wifiHidden ? 'true' : 'false'};;`
          : `WIFI:T:${sec};S:${escapeWifiField(safeSsid)};P:${escapeWifiField(safePass)};H:${details.wifiHidden ? 'true' : 'false'};;`;
      return { ready, isSample: !ready, payload, errors, summaryText: `Network: ${safeSsid}` };
    }

    case 'upi': {
      const upi = details.upiId.trim();
      if (!upi) errors.upiId = 'Enter your UPI ID (e.g. yourshop@okaxis).';
      else if (!isValidUpiId(upi)) errors.upiId = 'Enter a valid UPI ID like name@bank.';
      const amount = details.upiAmount.trim();
      if (amount && (isNaN(Number(amount)) || Number(amount) <= 0)) {
        errors.upiAmount = 'Enter a valid positive amount.';
      }
      const ready = Object.keys(errors).length === 0;
      const pn = encodeURIComponent(details.upiPayeeName.trim() || businessName.trim() || 'Your Business');
      const params = new URLSearchParams();
      params.set('pa', ready ? upi : 'sample@okaxis');
      params.set('pn', decodeURIComponent(pn));
      params.set('cu', 'INR');
      if (amount && !errors.upiAmount) params.set('am', Number(amount).toFixed(2));
      if (details.upiNote.trim()) params.set('tn', details.upiNote.trim().slice(0, 50));
      return { ready, isSample: !ready, payload: `upi://pay?${params.toString()}`, errors, summaryText: ready ? upi : 'sample@okaxis' };
    }

    case 'review': {
      const url = details.reviewUrl.trim();
      if (!url) errors.reviewUrl = 'Paste your Google Review link.';
      else if (!isValidUrl(url)) errors.reviewUrl = 'Enter a valid HTTPS link.';
      const ready = Object.keys(errors).length === 0;
      const finalUrl = ready ? sanitizeUrl(url) : 'https://g.page/r/sample-review/review';
      return { ready, isSample: !ready, payload: finalUrl, errors, summaryText: ready ? finalUrl.replace(/^https?:\/\//, '') : 'Google Review link' };
    }

    case 'instagram': {
      const raw = details.instagramHandle.trim();
      if (!raw) errors.instagramHandle = 'Enter your Instagram handle.';
      else if (!isValidInstagramHandle(raw)) errors.instagramHandle = 'Enter a valid username (letters, numbers, . or _).';
      const ready = Object.keys(errors).length === 0;
      const handle = ready ? normalizeInstagramHandle(raw) : 'yourshop';
      return {
        ready,
        isSample: !ready,
        payload: `https://instagram.com/${handle}`,
        errors,
        summaryText: `@${handle}`,
      };
    }

    case 'maps': {
      const url = details.mapsUrl.trim();
      if (!url) errors.mapsUrl = 'Paste your Google Maps link.';
      else if (!isValidUrl(url)) errors.mapsUrl = 'Enter a valid Maps HTTPS link.';
      const ready = Object.keys(errors).length === 0;
      const finalUrl = ready ? sanitizeUrl(url) : 'https://maps.google.com/?q=Your+Business';
      return { ready, isSample: !ready, payload: finalUrl, errors, summaryText: ready ? 'Maps link ready' : 'Google Maps link' };
    }

    case 'whatsapp': {
      const phone = details.whatsappPhone.trim();
      if (!phone) errors.whatsappPhone = 'Enter your WhatsApp number with country code.';
      else if (!isValidPhone(phone)) errors.whatsappPhone = 'Enter a valid 10–15 digit phone number.';
      const ready = Object.keys(errors).length === 0;
      const digits = (ready ? phone : '919876543210').replace(/\D/g, '');
      const msg = encodeURIComponent(details.whatsappMessage.trim() || `Hi ${businessName || 'there'}!`);
      return {
        ready,
        isSample: !ready,
        payload: `https://wa.me/${digits}?text=${msg}`,
        errors,
        summaryText: `+${digits}`,
      };
    }

    case 'website': {
      const url = details.websiteUrl.trim();
      if (!url) errors.websiteUrl = 'Enter your website or menu URL.';
      else if (!isValidUrl(url)) errors.websiteUrl = 'Enter a valid HTTPS URL (e.g. yourshop.com).';
      const ready = Object.keys(errors).length === 0;
      const finalUrl = ready ? sanitizeUrl(url) : 'https://yourshop.com';
      return {
        ready,
        isSample: !ready,
        payload: finalUrl,
        errors,
        summaryText: finalUrl.replace(/^https?:\/\//, ''),
      };
    }
  }
}

/** Generate a readable short redemption code (no ambiguous chars like 0/O/1/I) */
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateDisplayCode(length = 6): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return out;
}

export function generateOpaqueToken(): string {
  const bytes = new Uint8Array(18);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function buildWhatsappReorderLink(phone: string, businessName: string, couponCode: string, offerTitle: string): string | null {
  if (!isValidPhone(phone)) return null;
  const digits = phone.replace(/\D/g, '');
  const message = `Hi ${businessName}! I would like to reorder and apply my coupon code ${couponCode} (${offerTitle}).`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Basic SVG sanitizer to strip scripts, event handlers, and external refs from uploaded SVGs */
export function sanitizeSvgText(svgText: string): string {
  return svgText
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '');
}
