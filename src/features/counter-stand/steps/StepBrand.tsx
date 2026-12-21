import React, { useRef, useState } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import { BrandDetails } from '../../../types/vistaro';
import { isValidEmail, sanitizeSvgText } from '../../../lib/qrPayload';

interface StepBrandProps {
  brand: BrandDetails;
  onChange: (patch: Partial<BrandDetails>) => void;
}

export const StepBrand: React.FC<StepBrandProps> = ({ brand, onChange }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 2 MB.');
      return;
    }
    const allowed = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setUploadError('Supported formats: PNG, JPG, SVG, or WebP.');
      return;
    }
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => {
        const clean = sanitizeSvgText(String(reader.result || ''));
        const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
        onChange({ logoDataUrl: encoded });
      };
      reader.readAsText(file);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        onChange({ logoDataUrl: String(reader.result || '') });
      };
      reader.readAsDataURL(file);
    }
  };

  const emailInvalid = !isValidEmail(brand.email);

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Brand &amp; Contact</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Your name, logo and contact rows for the templates. Everything stays private.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#F1F5F3] text-[#4B5E56] text-[11.5px] font-semibold">
          Optional rows
        </span>
      </div>

      {/* Business Name & Tagline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">Business name</span>
          <input
            type="text"
            maxLength={120}
            value={brand.businessName}
            onChange={(e) => onChange({ businessName: e.target.value })}
            placeholder="Roast & Grain"
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">
            Tagline <span className="font-normal text-[#73847C]">(optional)</span>
          </span>
          <input
            type="text"
            maxLength={180}
            value={brand.tagline}
            onChange={(e) => onChange({ tagline: e.target.value })}
            placeholder="Specialty coffee · Since 2019"
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
          />
        </label>
      </div>

      {/* Upload Logo */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/svg+xml,image/webp"
          className="hidden"
          onChange={handleFile}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="px-4 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Upload size={15} />
          <span>{brand.logoDataUrl ? 'Replace logo' : 'Upload logo'}</span>
        </button>

        {brand.logoDataUrl && (
          <div className="flex items-center gap-2.5 bg-[#F4F8F6] border border-[#DCE6E0] rounded-full pl-2 pr-3 py-1">
            <img src={brand.logoDataUrl} alt="Uploaded logo" className="w-7 h-7 object-contain rounded-full bg-white p-0.5" />
            <button
              type="button"
              onClick={() => onChange({ logoDataUrl: null })}
              className="text-[12px] font-semibold text-[#B42318] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Trash2 size={13} />
              Remove
            </button>
          </div>
        )}

        <span className="text-[12px] text-[#5C6E67]">
          PNG, JPG or SVG. Shown instead of the name on most designs.
        </span>
      </div>
      {uploadError && <p className="text-[12px] text-[#B42318] -mt-3">{uploadError}</p>}

      {/* Contact Rows */}
      <div className="flex flex-col gap-3 pt-2 border-t border-[#EDF3EF]">
        <h2 className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#5C6E67]">Contact rows</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Instagram <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="text"
              maxLength={120}
              value={brand.instagram}
              onChange={(e) => onChange({ instagram: e.target.value })}
              placeholder="@yourshop"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Phone / WhatsApp <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="tel"
              maxLength={40}
              value={brand.phone}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Website <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="text"
              maxLength={250}
              value={brand.website}
              onChange={(e) => onChange({ website: e.target.value })}
              placeholder="yourshop.com"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Email <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="email"
              maxLength={180}
              value={brand.email}
              onChange={(e) => onChange({ email: e.target.value })}
              placeholder="hello@yourshop.com"
              className={`w-full rounded-xl bg-[#F2F6F4] border px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white transition-colors ${
                emailInvalid ? 'border-[#D92D20]' : 'border-[#E0E8E3] focus:border-[#00685A]'
              }`}
            />
            {emailInvalid && <span className="text-[11px] text-[#D92D20]">Enter a valid email address.</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Facebook <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="text"
              maxLength={160}
              value={brand.facebook}
              onChange={(e) => onChange({ facebook: e.target.value })}
              placeholder="facebook.com/yourshop"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">
              Address <span className="font-normal text-[#73847C]">(optional)</span>
            </span>
            <input
              type="text"
              maxLength={260}
              value={brand.address}
              onChange={(e) => onChange({ address: e.target.value })}
              placeholder="Shop 4, Park Street, Kolkata"
              className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
            />
          </label>
        </div>

        <p className="text-[12px] text-[#5C6E67] mt-1">
          Empty rows are left out. Instagram, phone and website also fill in from your QR details.
        </p>
      </div>
    </div>
  );
};
