import React, { useEffect, useState } from 'react';
import { Gift, CheckCircle2, AlertTriangle, Loader2, MessageCircle, ArrowLeft, Star } from 'lucide-react';
import type { User } from 'firebase/auth';
import { fetchRedemptionOfferByToken, redeemParcelLabelAtomic, RedeemResult } from '../../firebase/services';
import { buildWhatsappReorderLink } from '../../lib/qrPayload';
import { PublicRedemptionDoc } from '../../types/vistaro';

interface RedemptionPageProps {
  rawToken: string;
  user: User | null;
  onSignIn: () => void;
  onBackHome: () => void;
}

export const RedemptionPage: React.FC<RedemptionPageProps> = ({
  rawToken,
  user,
  onSignIn,
  onBackHome,
}) => {
  const [loading, setLoading] = useState(true);
  const [offer, setOffer] = useState<PublicRedemptionDoc | null>(null);
  const [redeeming, setRedeeming] = useState(false);
  const [result, setResult] = useState<RedeemResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);
    if (rawToken === 'sample-preview') {
      setOffer({
        ownerId: 'sample',
        shopId: 'sample',
        batchId: 'sample',
        tokenHash: 'sample',
        displayCode: 'K7M2QX',
        businessName: 'Your Shop',
        themeHex: '#00685A',
        offerTitle: '10% off your next order',
        giveCoupon: true,
        giveStamp: true,
        validDays: 30,
        expiresAtMs: Date.now() + 30 * 24 * 60 * 60 * 1000,
      });
      setLoading(false);
      return;
    }

    fetchRedemptionOfferByToken(rawToken)
      .then((res) => {
        if (!active) return;
        setOffer(res.offer);
        if (!res.offer) setErrorMsg('This parcel label code could not be found.');
      })
      .catch(() => {
        if (!active) return;
        setErrorMsg('Unable to load offer details right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [rawToken]);

  const handleRedeem = async () => {
    if (!user) {
      onSignIn();
      return;
    }
    if (rawToken === 'sample-preview') {
      setResult({
        status: 'success',
        couponCode: 'VST-K7M2QX',
        stampGranted: true,
        totalStamps: 1,
        message: 'Sample preview unlocked! Print a real batch to issue live single-use codes.',
        offer: offer || undefined,
      });
      return;
    }

    setRedeeming(true);
    const res = await redeemParcelLabelAtomic(user, rawToken);
    setResult(res);
    setRedeeming(false);
  };

  const accent = offer?.themeHex || '#00685A';
  const waHref =
    offer?.whatsappReorder && result?.couponCode
      ? buildWhatsappReorderLink(offer.whatsappReorder, offer.businessName, result.couponCode, offer.offerTitle)
      : null;

  return (
    <div className="min-h-screen bg-[#F4F9F6] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md vistaro-card rounded-[26px] p-6 flex flex-col gap-5 text-center">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-bold tracking-tight text-[#101815]">VISTARO</span>
          <button
            type="button"
            onClick={onBackHome}
            className="text-[12px] font-semibold text-[#5C6E67] hover:text-[#101815] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft size={13} />
            Builder
          </button>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center gap-3 text-[#5C6E67]">
            <Loader2 size={24} className="animate-spin text-[#00685A]" />
            <span className="text-[13px]">Checking label code...</span>
          </div>
        ) : errorMsg || !offer ? (
          <div className="py-8 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FEF0A4] text-[#5C4300] flex items-center justify-center">
              <AlertTriangle size={22} />
            </div>
            <h1 className="text-[20px] font-bold text-[#101815]">Invalid label code</h1>
            <p className="text-[13px] text-[#5C6E67]">{errorMsg || 'This code does not match any active offer.'}</p>
          </div>
        ) : result?.status === 'success' ? (
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="w-14 h-14 rounded-full bg-[#E3F4EE] text-[#00685A] flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#00685A] uppercase tracking-wider">{offer.businessName}</p>
              <h1 className="text-[22px] font-bold text-[#101815] mt-0.5">Offer unlocked!</h1>
              <p className="text-[13px] text-[#5C6E67] mt-1">{result.message}</p>
            </div>

            {offer.giveCoupon && result.couponCode && (
              <div className="w-full rounded-2xl border-2 border-dashed border-[#00685A] bg-[#F2F9F6] p-4">
                <div className="text-[11px] font-semibold text-[#5C6E67] uppercase">Your Coupon Code</div>
                <div className="text-[22px] font-mono font-bold tracking-widest text-[#101815] mt-1">
                  {result.couponCode}
                </div>
                <div className="text-[12.5px] font-semibold text-[#00685A] mt-1">{offer.offerTitle}</div>
              </div>
            )}

            {offer.giveStamp && (
              <div className="w-full rounded-2xl bg-[#00685A] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <Star size={16} fill="#F5D63D" className="text-[#F5D63D]" />
                  <span>{result.stampGranted ? '+1 stamp added!' : 'Daily stamp limit reached'}</span>
                </div>
                <span className="font-mono font-bold text-[14px] tabular-nums">{result.totalStamps || 1} total</span>
              </div>
            )}

            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-full bg-[#128C4A] hover:bg-[#0F763E] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                Order again on WhatsApp
              </a>
            )}
          </div>
        ) : result?.status === 'already_used' || result?.status === 'expired' ? (
          <div className="py-8 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FEF0A4] text-[#5C4300] flex items-center justify-center">
              <AlertTriangle size={22} />
            </div>
            <h1 className="text-[20px] font-bold text-[#101815]">
              {result.status === 'expired' ? 'Offer expired' : 'Already redeemed'}
            </h1>
            <p className="text-[13px] text-[#5C6E67]">{result.message}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-2">
            <div
              className="w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-xs"
              style={{ backgroundColor: accent }}
            >
              <Gift size={26} />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#5C6E67] uppercase tracking-wider">{offer.businessName}</p>
              <h1 className="text-[22px] font-bold text-[#101815] mt-1">{offer.offerTitle}</h1>
              <p className="text-[12.5px] text-[#5C6E67] mt-1">
                {offer.giveStamp ? 'Includes +1 stamp on your loyalty card. ' : ''}
                Valid for {offer.validDays} days · Single-use code <span className="font-mono">{offer.displayCode}</span>
              </p>
            </div>

            <button
              type="button"
              disabled={redeeming}
              onClick={handleRedeem}
              className="w-full py-3 px-5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {redeeming && <Loader2 size={16} className="animate-spin" />}
              <span>{user ? 'Claim my offer' : 'Continue with Google to claim'}</span>
            </button>

            <p className="text-[11px] text-[#73847C]">
              One coupon per buyer at a time · Max 1 stamp per day · Each label works once.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
