import React, { useEffect, useState } from 'react';
import {
  Star,
  Instagram,
  MessageCircle,
  MapPin,
  Globe,
  Phone,
  Mail,
  ArrowLeft,
  Loader2,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { fetchPublicShop } from '../../firebase/services';
import { PublicShopDoc } from '../../types/vistaro';
import { sanitizeUrl } from '../../lib/qrPayload';

interface PublicShopPageProps {
  shopId: string;
  onBackHome: () => void;
}

export const PublicShopPage: React.FC<PublicShopPageProps> = ({ shopId, onBackHome }) => {
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [shop, setShop] = useState<PublicShopDoc | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);

    if (shopId === 'demo-shop') {
      setShop({
        ownerId: 'demo',
        shopId: 'demo-shop',
        businessName: 'Roast & Grain',
        tagline: 'Specialty coffee · Since 2019',
        themeHex: '#00685A',
        instagram: 'roastandgrain',
        whatsapp: '919876543210',
        phone: '+91 98765 43210',
        email: 'hello@roastandgrain.in',
        facebook: 'facebook.com/roastandgrain',
        address: '12 Park Street, Indiranagar, Bengaluru',
        website: 'https://vistaro.app',
        googleReviewUrl: 'https://maps.google.com',
        googleMapsUrl: 'https://maps.google.com',
        stampEnabled: true,
        stampGoal: 6,
        stampRewardText: 'Free coffee on your 6th visit!',
      });
      setLoading(false);
      return;
    }

    fetchPublicShop(shopId)
      .then((docData) => {
        if (active) setShop(docData);
      })
      .catch(() => {
        if (active) {
          setLoadError(true);
          setShop(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [shopId]);

  const accent = shop?.themeHex || '#00685A';
  const cleanIg = shop?.instagram?.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, '').replace(/^@/, '') || '';
  const cleanWa = shop?.whatsapp?.replace(/\D/g, '') || '';
  const cleanPhone = shop?.phone?.trim() || '';
  const fbUrl = shop?.facebook?.trim() ? sanitizeUrl(shop.facebook.trim()) : '';

  const hasAnyLink = Boolean(
    shop &&
      (shop.googleReviewUrl ||
        cleanIg ||
        cleanWa ||
        fbUrl ||
        shop.website ||
        shop.googleMapsUrl ||
        cleanPhone ||
        shop.email ||
        shop.address),
  );

  return (
    <div className="min-h-screen bg-[#F4F9F6] flex flex-col items-center p-4 pt-8 pb-12">
      <div className="w-full max-w-md vistaro-card rounded-[28px] p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col leading-none">
            <span className="text-[14px] font-bold text-[#101815] font-display">VISTARO</span>
            <span className="text-[9px] font-semibold text-[#00685A]">Scan. Connect. Expand.</span>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="text-[12px] font-semibold text-[#5C6E67] hover:text-[#101815] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft size={13} />
            Home
          </button>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center gap-3 text-[#5C6E67]">
            <Loader2 size={24} className="animate-spin text-[#00685A]" />
            <span className="text-[13px]">Loading shop page...</span>
          </div>
        ) : !shop ? (
          <div className="py-10 text-center flex flex-col items-center gap-3">
            <h1 className="text-[20px] font-bold text-[#101815]">
              {loadError ? 'Could not load shop page' : 'Shop page not published yet'}
            </h1>
            <p className="text-[13px] text-[#5C6E67] max-w-xs leading-relaxed">
              {loadError
                ? 'Please check your internet connection and try refreshing this page.'
                : 'Open VISTARO, sign in with Google under Smart QR Details, enter your links, and click "Save & publish shop page".'}
            </p>
            <button
              type="button"
              onClick={onBackHome}
              className="mt-1 px-5 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold cursor-pointer"
            >
              Open VISTARO Builder
            </button>
          </div>
        ) : (
          <>
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-2xl text-white font-bold text-[26px] flex items-center justify-center mx-auto shadow-sm"
                style={{ backgroundColor: accent }}
              >
                {shop.businessName[0]?.toUpperCase() || 'V'}
              </div>
              <h1 className="text-[22px] font-bold text-[#101815] mt-3 leading-tight">{shop.businessName}</h1>
              {shop.tagline && <p className="text-[13px] text-[#5C6E67] mt-1">{shop.tagline}</p>}
            </div>

            {shop.stampEnabled && (
              <div className="rounded-2xl p-5 text-white flex flex-col gap-3 shadow-xs" style={{ backgroundColor: accent }}>
                <div className="flex items-center justify-between font-bold">
                  <span>Your reward</span>
                  <span className="font-mono tabular-nums">1/{shop.stampGoal || 6}</span>
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  {Array.from({ length: Math.min(8, Math.max(3, shop.stampGoal || 6)) }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        i === 0 ? 'bg-[#F5D63D] text-[#5C4300]' : 'bg-white/20'
                      }`}
                    >
                      {i === 0 && <Star size={16} fill="#5C4300" />}
                    </span>
                  ))}
                </div>
                {shop.stampRewardText && <p className="text-[12px] text-white/90">{shop.stampRewardText}</p>}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {shop.googleReviewUrl && (
                <ActionLink
                  href={sanitizeUrl(shop.googleReviewUrl)}
                  icon={<Star size={17} className="text-[#F5A623]" />}
                  label="Leave a Google Review"
                  sub="Rate your experience"
                />
              )}
              {cleanIg && (
                <ActionLink
                  href={`https://instagram.com/${cleanIg}`}
                  icon={<Instagram size={17} className="text-[#C13584]" />}
                  label="Follow on Instagram"
                  sub={`@${cleanIg}`}
                />
              )}
              {cleanWa && (
                <ActionLink
                  href={`https://wa.me/${cleanWa}`}
                  icon={<MessageCircle size={17} className="text-[#128C4A]" />}
                  label="Chat on WhatsApp"
                  sub={`+${cleanWa}`}
                />
              )}
              {fbUrl && (
                <ActionLink
                  href={fbUrl}
                  icon={
                    <span className="w-[18px] h-[18px] rounded-full bg-[#1877F2] text-white text-[11px] font-extrabold inline-flex items-center justify-center">
                      f
                    </span>
                  }
                  label="Follow on Facebook"
                  sub={shop.facebook!.replace(/^https?:\/\/(www\.)?/i, '')}
                />
              )}
              {shop.website && (
                <ActionLink
                  href={sanitizeUrl(shop.website)}
                  icon={<Globe size={17} className="text-[#00685A]" />}
                  label="Visit website / menu"
                  sub={shop.website.replace(/^https?:\/\/(www\.)?/i, '')}
                />
              )}
              {shop.googleMapsUrl && (
                <ActionLink
                  href={sanitizeUrl(shop.googleMapsUrl)}
                  icon={<MapPin size={17} className="text-[#EA4335]" />}
                  label="Get directions"
                  sub="Open in Google Maps"
                />
              )}
              {cleanPhone && (
                <ActionLink
                  href={`tel:${cleanPhone.replace(/[^\d+]/g, '')}`}
                  icon={<Phone size={17} className="text-[#00685A]" />}
                  label="Call us"
                  sub={cleanPhone}
                  external={false}
                />
              )}
              {shop.email && (
                <ActionLink
                  href={`mailto:${shop.email.trim()}`}
                  icon={<Mail size={17} className="text-[#2563EB]" />}
                  label="Email us"
                  sub={shop.email.trim()}
                  external={false}
                />
              )}
            </div>

            {shop.address && (
              <div className="rounded-xl bg-[#F2F6F4] border border-[#E3ECE7] p-3.5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <MapPin size={16} className="text-[#00685A] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C6E67]">Address</div>
                    <p className="text-[12.5px] text-[#101815] leading-snug mt-0.5 break-words">{shop.address}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(shop.address || '');
                    setCopiedAddr(true);
                    window.setTimeout(() => setCopiedAddr(false), 1800);
                  }}
                  className="shrink-0 w-8 h-8 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#00685A] flex items-center justify-center text-[#394A43] cursor-pointer"
                  title="Copy address"
                >
                  {copiedAddr ? <Check size={14} className="text-[#00685A]" /> : <Copy size={14} />}
                </button>
              </div>
            )}

            {!hasAnyLink && (
              <p className="text-center text-[12.5px] text-[#5C6E67]">
                No contact links added yet. The shop owner can add them in VISTARO.
              </p>
            )}

            <p className="text-center text-[11px] text-[#73847C] pt-1">
              Powered by VISTARO · Scan. Connect. Expand.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

const ActionLink: React.FC<{
  href: string;
  icon: React.ReactNode;
  label: string;
  sub?: string;
  external?: boolean;
}> = ({ href, icon, label, sub, external = true }) => (
  <a
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noreferrer' : undefined}
    className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] hover:border-[#00685A]/40 px-4 py-3 flex items-center justify-between gap-3 transition-colors"
  >
    <div className="flex items-center gap-3 min-w-0">
      <span className="shrink-0 flex items-center justify-center w-6">{icon}</span>
      <div className="min-w-0">
        <div className="font-semibold text-[13.5px] text-[#101815] leading-tight">{label}</div>
        {sub && <div className="text-[11px] text-[#5C6E67] truncate mt-0.5">{sub}</div>}
      </div>
    </div>
    <ExternalLink size={14} className="text-[#8A9C95] shrink-0" />
  </a>
);
