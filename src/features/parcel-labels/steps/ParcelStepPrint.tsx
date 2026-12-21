import React from 'react';
import { FileDown } from 'lucide-react';
import { ParcelSizeSpec, ParcelState, ParcelStepId } from '../../../types/vistaro';
import { getParcelColor } from '../../../data/themes';
import { exportPrintGuidePdf } from '../../../lib/exportEngine';

interface ParcelStepPrintProps {
  parcel: ParcelState;
  sizeSpec: ParcelSizeSpec;
  onJumpToStep: (step: ParcelStepId) => void;
  onToast: (msg: string) => void;
}

export const ParcelStepPrint: React.FC<ParcelStepPrintProps> = ({
  parcel,
  sizeSpec,
  onJumpToStep,
  onToast,
}) => {
  const wMm = sizeSpec.id === 'custom' ? parcel.customWidthMm : sizeSpec.widthMm;
  const hMm = sizeSpec.id === 'custom' ? parcel.customHeightMm : sizeSpec.heightMm;
  const designLabel = `${
    parcel.colorMode === 'color' ? getParcelColor(parcel.colorId).name : 'Black & white'
  } · ${parcel.layoutMode === 'qr_only' ? 'just the QR' : parcel.layoutMode === 'short' ? 'short text' : 'full text'}`;

  const textLabel =
    parcel.layoutMode === 'qr_only'
      ? 'No text (QR only)'
      : `${parcel.showThankYou ? parcel.thankYouText : 'No heading'} · ${
          parcel.customOfferLine.trim() || parcel.couponText || 'Offer from coupon'
        }`;

  const offerLabel = [
    parcel.giveCoupon ? `${parcel.couponText || parcel.couponPreset}, valid ${parcel.validDays} days` : null,
    parcel.giveStamp ? '1 stamp on their card' : null,
  ]
    .filter(Boolean)
    .join(' + ');

  const rows: Array<{ key: string; value: string; step: ParcelStepId }> = [
    { key: 'Size', value: `${sizeSpec.title} · ${wMm} × ${hMm} mm`, step: 'size' },
    { key: 'Design', value: designLabel, step: 'design' },
    { key: 'Text', value: textLabel, step: 'text' },
    { key: 'Offer', value: offerLabel || 'None selected', step: 'offer' },
  ];

  const handleGuideDownload = () => {
    exportPrintGuidePdf(parcel, sizeSpec);
    onToast('Downloaded VISTARO-Print-Guide.pdf.');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-4">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">Check &amp; print</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Check your label, then make and download it on the right.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {rows.map((r) => (
            <div
              key={r.key}
              className="rounded-xl border border-[#E6ECE9] bg-white px-4 py-3 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-16 text-[12.5px] font-semibold text-[#5C6E67] shrink-0">{r.key}</span>
                <span className="text-[13px] font-semibold text-[#101815] truncate">{r.value}</span>
              </div>
              <button
                type="button"
                onClick={() => onJumpToStep(r.step)}
                className="text-[12.5px] font-semibold text-[#00685A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Change
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* How to print card */}
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#101815]">How to print</h2>
          <button
            type="button"
            onClick={handleGuideDownload}
            className="px-3.5 py-1.5 rounded-full border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[12px] font-semibold text-[#1E2E28] flex items-center gap-1.5 cursor-pointer"
          >
            <FileDown size={14} />
            <span>Guide PDF</span>
          </button>
        </div>

        <p className="text-[12px] text-[#5C6E67]">{sizeSpec.paperInfo}</p>

        <ol className="space-y-1.5 text-[13px] text-[#1E2E28] list-decimal list-inside">
          <li>Each page or slot of the PDF matches the exact size you set ({wMm} × {hMm} mm).</li>
          <li>Set the same paper size in your printer settings.</li>
          <li>Print at 100% / &quot;Actual size&quot;. Never &quot;Fit to page&quot;. Margins: none.</li>
          <li>First print one page on plain paper and check alignment against your sticker sheet.</li>
          <li>Print 1 label first, scan it with your phone, then print the rest.</li>
        </ol>
      </div>
    </div>
  );
};
