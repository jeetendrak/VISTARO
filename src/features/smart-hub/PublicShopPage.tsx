import React, { useEffect, useState } from 'react';
import { Star, Instagram, MessageCircle, MapPin, Globe, ArrowLeft, Loader2 } from 'lucide-react';
import { fetchPublicShop } from '../../firebase/services';
import { PublicShopDoc } from '../../types/vistaro';
import { sanitizeUrl } from '../../lib/qrPayload';

interface PublicShopPageProps {
  shopId: string;
  onBackHome: () => void;
}

export const PublicShopPage: React.FC<PublicShopPageProps> = ({ shopId, onBackHome }) => {
  const [loading, setLoading] = useState(true);
  const [shop, setShop] = useState<PublicShopDoc | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (shopId === 'demo-shop') {
      setShop({
        ownerId: 'demo',
        shopId: 'demo-shop',
        businessName: 'Roast & Grain',
        tagline: 'Specialty coffee · Since 2019',
        themeHex: '#00685A',
        instagram: 'roastandgrain',
        whatsapp: '919876543210',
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
        if (active) setShop(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [shopId]);

  const accent = shop?.themeHex || '#00685A';

  return (
    <div className="min-h-screen bg-[#F4F9F6] flex flex-col items-center p-4 pt-8">
      <div className="w-full max-w-md vistaro-card rounded-[28px] p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-[#00685A]">VISTARO</span>
          <button
            type="button"
            onClick={onBackHome}
            className="text-[12px] font-semibold text-[#5C6E67] hover:text-[#101815] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft size={13} />
            Back
          </button>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center gap-3 text-[#5C6E67]">
            <Loader2 size={24} className="animate-spin text-[#00685A]" />
            <span className="text-[13px]">Loading shop page...</span>
          </div>
        ) : !shop ? (
          <div className="py-10 text-center">
            <h1 className="text-[20px] font-bold text-[#101815]">Shop page not published yet</h1>
            <p className="text-[13px] text-[#5C6E67] mt-1">
              Sign in and click &quot;Save &amp; publish shop page&quot; under Smart QR Details.
            </p>
          </div>
        ) : (
          <>
            <div className="text-center">
              <div
                className="w-14 h-14 rounded-2xl text-white font-bold text-[24px] flex items-center justify-center mx-auto shadow-xs"
                style={{ backgroundColor: accent }}
              >
                {shop.businessName[0]?.toUpperCase() || 'V'}
              </div>
              <h1 className="text-[22px] font-bold text-[#101815] mt-3">{shop.businessName}</h1>
              {shop.tagline && <p className="text-[13px] text-[#5C6E67] mt-0.5">{shop.tagline}</p>}
            </div>

            {shop.stampEnabled && (
              <div className="rounded-2xl p-5 text-white flex flex-col gap-3" style={{ backgroundColor: accent }}>
                <div className="flex items-center justify-between font-bold">
                  <span>Your reward</span>
                  <span className="font-mono tabular-nums">1/{shop.stampGoal || 6}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  {Array.from({ length: Math.min(8, shop.stampGoal || 6) }).map((_, i) => (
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
                {shop.stampRewardText && <p className="text-[12px] text-white/85">{shop.stampRewardText}</p>}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {shop.googleReviewUrl && (
                <a
                  href={sanitizeUrl(shop.googleReviewUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] px-4 py-3 flex items-center gap-3 font-semibold text-[13.5px] text-[#101815]"
                >
                  <Star size={17} className="text-[#F5A623]" />
                  Leave a Google Review
                </a>
              )}
              {shop.instagram && (
                <a
                  href={`https://instagram.com/${shop.instagram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] px-4 py-3 flex items-center gap-3 font-semibold text-[13.5px] text-[#101815]"
                >
                  <Instagram size={17} className="text-[#C13584]" />
                  Follow on Instagram
                </a>
              )}
              {shop.whatsapp && (
                <a
                  href={`https://wa.me/${shop.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] px-4 py-3 flex items-center gap-3 font-semibold text-[13.5px] text-[#101815]"
                >
                  <MessageCircle size={17} className="text-[#128C4A]" />
                  Chat on WhatsApp
                </a>
              )}
              {shop.googleMapsUrl && (
                <a
                  href={sanitizeUrl(shop.googleMapsUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] px-4 py-3 flex items-center gap-3 font-semibold text-[13.5px] text-[#101815]"
                >
                  <MapPin size={17} className="text-[#1A73E8]" />
                  Get directions
                </a>
              )}
              {shop.website && (
                <a
                  href={sanitizeUrl(shop.website)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F7FBF9] px-4 py-3 flex items-center gap-3 font-semibold text-[13.5px] text-[#101815]"
                >
                  <Globe size={17} className="text-[#00685A]" />
                  Visit website
                </a>
              )}
            </div>

            <p className="text-center text-[11px] text-[#73847C]">Powered by VISTARO · Scan. Connect. Expand.</p>
          </>
        )}
      </div>
    </div>
  );
};
