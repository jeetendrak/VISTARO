import React, { useState } from 'react';
import {
  Check,
  Wifi,
  IndianRupee,
  Star,
  Instagram,
  MapPin,
  MessageCircle,
  Globe,
  ShieldCheck,
  ExternalLink,
  Copy,
  Loader2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { BrandDetails, CounterStandState, DestinationDetails, StandTheme } from '../../../types/vistaro';
import { QrValidationResult } from '../../../lib/qrPayload';

interface StepDetailsProps {
  state: CounterStandState;
  theme: StandTheme;
  qrValidation: QrValidationResult;
  user: User | null;
  shopId: string | null;
  onSignIn: () => void;
  onPublishHub: () => Promise<void>;
  onChangeDetails: (patch: Partial<DestinationDetails>) => void;
  onChangeBrand: (patch: Partial<BrandDetails>) => void;
  onToast: (msg: string) => void;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
    </svg>
  );
}

export const StepDetails: React.FC<StepDetailsProps> = ({
  state,
  theme,
  qrValidation,
  user,
  shopId,
  onSignIn,
  onPublishHub,
  onChangeDetails,
  onChangeBrand,
  onToast,
}) => {
  const [publishing, setPublishing] = useState(false);

  // Smart QR dedicated screen ("One QR for your whole shop") matching video exactly
  if (state.destination === 'smart') {
    const publicUrl = shopId ? `${window.location.origin}/s/${shopId}` : null;

    const handlePublish = async () => {
      setPublishing(true);
      try {
        await onPublishHub();
        onToast('Smart QR shop page published and synced to Firebase.');
      } catch {
        onToast('Could not save your shop page right now. Please try again.');
      } finally {
        setPublishing(false);
      }
    };

    return (
      <div className="vistaro-card rounded-[22px] p-6 sm:p-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
          {/* Left copy + CTA */}
          <div className="flex flex-col gap-4">
            <h1 className="text-[28px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#101815] leading-tight">
              One QR for your whole shop
            </h1>

            <ul className="space-y-2.5 text-[14px] text-[#1E2E28]">
              {[
                'Stamp card that brings customers back',
                'Reviews, Instagram, directions on one page',
                'Change anything later, never reprint',
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#00685A] shrink-0" strokeWidth={2.5} />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {!user ? (
              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onSignIn}
                  className="w-full sm:w-auto self-start flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white border border-[#DCE6E0] hover:border-[#00685A] text-[#101815] text-[14px] font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </button>
                <p className="text-[12px] text-[#5C6E67]">
                  Free. Your static QR designs stay on this device; no account is needed for those.
                </p>
              </div>
            ) : (
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={publishing}
                  onClick={handlePublish}
                  className="px-5 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {publishing && <Loader2 size={14} className="animate-spin" />}
                  <span>Save &amp; publish shop page</span>
                </button>
                {publicUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(publicUrl);
                        onToast('Copied your permanent Smart QR link.');
                      }}
                      className="px-3.5 py-2.5 rounded-full border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[12.5px] font-semibold text-[#1E2E28] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy size={13} />
                      Copy link
                    </button>
                    <a
                      href={publicUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2.5 rounded-full border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[12.5px] font-semibold text-[#00685A] flex items-center gap-1.5"
                    >
                      <ExternalLink size={13} />
                      Preview page
                    </a>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right 6-stamp illustration card matching video */}
          <div className="rounded-[24px] bg-[#00685A] text-white p-6 shadow-md flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-bold">Your reward</span>
              <span className="text-[17px] font-bold font-mono tabular-nums">1/{state.destDetails.smartStampGoal || 6}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              {Array.from({ length: Math.min(8, Math.max(3, state.destDetails.smartStampGoal || 6)) }).map((_, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${
                    i === 0
                      ? 'bg-[#F5D63D] text-[#5C4300] shadow-xs'
                      : 'bg-white/15 border border-white/25'
                  }`}
                >
                  {i === 0 && <Star size={18} fill="#5C4300" />}
                </div>
              ))}
            </div>
            <p className="text-[12px] text-white/80">
              {state.destDetails.smartStampReward || 'Free coffee or ₹100 reward on your 6th visit'}
            </p>
          </div>
        </div>

        {/* When signed in, show editable Smart QR hub links */}
        {user && (
          <div className="pt-5 border-t border-[#EDF3EF] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-bold text-[#101815]">Configure your Smart QR shop page</h2>
              <label className="flex items-center gap-2 text-[12.5px] font-semibold text-[#1E2E28] cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.destDetails.smartStampEnabled}
                  onChange={(e) => onChangeDetails({ smartStampEnabled: e.target.checked })}
                  className="accent-[#00685A] w-4 h-4 rounded"
                />
                Enable digital stamp card
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldInput
                label="Google Review link"
                value={state.destDetails.reviewUrl}
                onChange={(v) => onChangeDetails({ reviewUrl: v })}
                placeholder="https://g.page/r/your-shop/review"
              />
              <FieldInput
                label="Google Maps link"
                value={state.destDetails.mapsUrl}
                onChange={(v) => onChangeDetails({ mapsUrl: v })}
                placeholder="https://maps.google.com/?q=..."
              />
              <FieldInput
                label="Instagram handle"
                value={state.destDetails.instagramHandle}
                onChange={(v) => onChangeDetails({ instagramHandle: v })}
                placeholder="@yourshop"
              />
              <FieldInput
                label="WhatsApp number"
                value={state.destDetails.whatsappPhone}
                onChange={(v) => onChangeDetails({ whatsappPhone: v })}
                placeholder="+91 98765 43210"
              />
              <FieldInput
                label="Website or menu link"
                value={state.destDetails.websiteUrl}
                onChange={(v) => onChangeDetails({ websiteUrl: v })}
                placeholder="https://yourshop.com"
              />
              <FieldInput
                label="Facebook page link"
                value={state.brand.facebook}
                onChange={(v) => onChangeBrand({ facebook: v })}
                placeholder="https://facebook.com/yourshop"
              />
              <FieldInput
                label="Phone number"
                value={state.brand.phone}
                onChange={(v) => onChangeBrand({ phone: v })}
                placeholder="+91 98765 43210"
              />
              <FieldInput
                label="Email address"
                value={state.brand.email}
                onChange={(v) => onChangeBrand({ email: v })}
                placeholder="hello@yourshop.com"
              />
              <FieldInput
                label="Shop address"
                value={state.brand.address}
                onChange={(v) => onChangeBrand({ address: v })}
                placeholder="12 Main Road, Bengaluru"
              />
              <FieldInput
                label="Stamp card reward text"
                value={state.destDetails.smartStampReward}
                onChange={(v) => onChangeDetails({ smartStampReward: v })}
                placeholder="Free treat on stamp 6"
              />
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#1E2E28]">Stamps needed for reward</span>
                <input
                  type="number"
                  min={3}
                  max={12}
                  value={state.destDetails.smartStampGoal || 6}
                  onChange={(e) => onChangeDetails({ smartStampGoal: Math.min(12, Math.max(3, Number(e.target.value) || 6)) })}
                  className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] transition-colors"
                />
              </label>
            </div>
            <p className="text-[11.5px] text-[#5C6E67]">
              After editing any field, click <strong>Save &amp; publish shop page</strong> so visitors see your latest links right away.
            </p>
          </div>
        )}
      </div>
    );
  }

  // Static QR Destination Form ("Destination & Lead Capture")
  const destHeaderMap = {
    wifi: { title: 'Guest WiFi', icon: <Wifi size={17} /> },
    upi: { title: 'UPI payment', icon: <IndianRupee size={17} /> },
    review: { title: 'Google review', icon: <Star size={17} /> },
    instagram: { title: 'Instagram follow', icon: <Instagram size={17} /> },
    maps: { title: 'Google Maps location', icon: <MapPin size={17} /> },
    whatsapp: { title: 'WhatsApp chat', icon: <MessageCircle size={17} /> },
    website: { title: 'Website or any link', icon: <Globe size={17} /> },
  };
  const info = destHeaderMap[state.destination];

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Destination &amp; Lead Capture</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Where each QR leads. Checked as you type.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#F1F5F3] text-[#4B5E56] text-[11.5px] font-semibold">
          Static QR
        </span>
      </div>

      {/* Main Destination Input Card */}
      <div className="rounded-2xl border border-[#E0E8E3] bg-white p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#E6F4EE] text-[#00685A] flex items-center justify-center">
              {info.icon}
            </div>
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#73847C]">QR 1</div>
              <div className="text-[14.5px] font-bold text-[#101815] leading-tight">{info.title}</div>
            </div>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
              qrValidation.ready ? 'bg-[#E3F4EE] text-[#00685A]' : 'bg-[#FEF0A4] text-[#5C4300]'
            }`}
          >
            {qrValidation.ready ? 'Ready' : 'Sample'}
          </span>
        </div>

        {state.destination === 'wifi' && (
          <div className="flex flex-col gap-3.5">
            <FieldInput
              label="Network name (SSID)"
              value={state.destDetails.wifiSsid}
              onChange={(v) => onChangeDetails({ wifiSsid: v })}
              placeholder="Shop_Guest"
              error={qrValidation.errors.wifiSsid}
            />
            {state.destDetails.wifiSecurity !== 'nopass' && (
              <FieldInput
                label="Password"
                value={state.destDetails.wifiPassword}
                onChange={(v) => onChangeDetails({ wifiPassword: v })}
                placeholder="At least 8 characters"
                error={qrValidation.errors.wifiPassword}
              />
            )}
            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-[#1E2E28]">Security</span>
              <select
                value={state.destDetails.wifiSecurity}
                onChange={(e) => onChangeDetails({ wifiSecurity: e.target.value as DestinationDetails['wifiSecurity'] })}
                className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A]"
              >
                <option value="WPA">WPA / WPA2 (most routers)</option>
                <option value="WPA3">WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None (Open network)</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-[12.5px] text-[#2E3F38] cursor-pointer">
              <input
                type="checkbox"
                checked={state.destDetails.wifiHidden}
                onChange={(e) => onChangeDetails({ wifiHidden: e.target.checked })}
                className="accent-[#00685A] w-4 h-4 rounded"
              />
              Hidden network
            </label>
            <div className="flex items-center gap-2 text-[12px] text-[#4C6660] pt-1">
              <ShieldCheck size={15} className="text-[#00685A] shrink-0" />
              <span>Your password stays on this device. Anyone who scans can join, so use a guest network.</span>
            </div>
          </div>
        )}

        {state.destination === 'upi' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FieldInput
              label="UPI ID"
              value={state.destDetails.upiId}
              onChange={(v) => onChangeDetails({ upiId: v })}
              placeholder="yourshop@okaxis"
              error={qrValidation.errors.upiId}
            />
            <FieldInput
              label="Payee name"
              value={state.destDetails.upiPayeeName}
              onChange={(v) => onChangeDetails({ upiPayeeName: v })}
              placeholder={state.brand.businessName || 'Your Shop Name'}
            />
            <FieldInput
              label="Fixed amount ₹ (optional)"
              value={state.destDetails.upiAmount}
              onChange={(v) => onChangeDetails({ upiAmount: v })}
              placeholder="Leave empty for any amount"
              error={qrValidation.errors.upiAmount}
            />
            <FieldInput
              label="Payment note (optional)"
              value={state.destDetails.upiNote}
              onChange={(v) => onChangeDetails({ upiNote: v })}
              placeholder="Order payment"
            />
          </div>
        )}

        {state.destination === 'review' && (
          <FieldInput
            label="Google Review link"
            value={state.destDetails.reviewUrl}
            onChange={(v) => onChangeDetails({ reviewUrl: v })}
            placeholder="https://g.page/r/your-place-id/review"
            error={qrValidation.errors.reviewUrl}
          />
        )}

        {state.destination === 'instagram' && (
          <FieldInput
            label="Instagram username"
            value={state.destDetails.instagramHandle}
            onChange={(v) => onChangeDetails({ instagramHandle: v })}
            placeholder="@yourshop"
            error={qrValidation.errors.instagramHandle}
          />
        )}

        {state.destination === 'maps' && (
          <FieldInput
            label="Google Maps share link"
            value={state.destDetails.mapsUrl}
            onChange={(v) => onChangeDetails({ mapsUrl: v })}
            placeholder="https://maps.app.goo.gl/..."
            error={qrValidation.errors.mapsUrl}
          />
        )}

        {state.destination === 'whatsapp' && (
          <div className="flex flex-col gap-3.5">
            <FieldInput
              label="WhatsApp phone number (with country code)"
              value={state.destDetails.whatsappPhone}
              onChange={(v) => onChangeDetails({ whatsappPhone: v })}
              placeholder="+91 98765 43210"
              error={qrValidation.errors.whatsappPhone}
            />
            <FieldInput
              label="Prefilled welcome message (optional)"
              value={state.destDetails.whatsappMessage}
              onChange={(v) => onChangeDetails({ whatsappMessage: v })}
              placeholder="Hi! I would like to know more about your products."
            />
          </div>
        )}

        {state.destination === 'website' && (
          <FieldInput
            label="Website, menu, or booking link"
            value={state.destDetails.websiteUrl}
            onChange={(v) => onChangeDetails({ websiteUrl: v })}
            placeholder="https://yourshop.com/menu"
            error={qrValidation.errors.websiteUrl}
          />
        )}
      </div>

      {/* Pre-redirect lead capture (Soon) matching screenshot */}
      <div className="rounded-2xl border border-[#E6ECE9] bg-[#FAFDFB] p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[13.5px] font-bold text-[#101815]">Pre-redirect lead capture</span>
          <span className="px-2 py-0.5 rounded-full bg-[#FEF0A4] text-[#5C4300] text-[10.5px] font-semibold">Soon</span>
        </div>
        <p className="text-[12px] text-[#5C6E67]">
          Collect name &amp; WhatsApp before a coupon or menu opens. Needs dynamic QR, coming in the next version.
        </p>
        <div className="flex flex-wrap gap-5 pt-1 text-[12.5px] text-[#7D8E87]">
          <label className="flex items-center gap-2 opacity-60 cursor-not-allowed">
            <input type="checkbox" disabled className="rounded" />
            Require name
          </label>
          <label className="flex items-center gap-2 opacity-60 cursor-not-allowed">
            <input type="checkbox" disabled className="rounded" />
            Require email / WhatsApp
          </label>
        </div>
      </div>

      {/* Bottom 2 summary cards matching screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#F2F6F4] p-3.5">
          <div className="text-[11px] font-semibold text-[#5C6E67]">Error correction</div>
          <div className="text-[13.5px] font-bold text-[#101815] mt-0.5">Quartile (25%)</div>
        </div>
        <div className="rounded-xl bg-[#F2F6F4] p-3.5">
          <div className="text-[11px] font-semibold text-[#5C6E67]">Standee theme</div>
          <div className="text-[13.5px] font-bold text-[#101815] mt-0.5">{theme.name}</div>
        </div>
      </div>
    </div>
  );
};

interface FieldInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
}

const FieldInput: React.FC<FieldInputProps> = ({ label, value, onChange, placeholder, error }) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-[12.5px] font-semibold text-[#1E2E28]">{label}</span>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-xl bg-[#F2F6F4] border px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white transition-colors ${
        error ? 'border-[#D92D20]' : 'border-[#E0E8E3] focus:border-[#00685A]'
      }`}
    />
    {error && <span className="text-[11.5px] text-[#D92D20]">{error}</span>}
  </label>
);
