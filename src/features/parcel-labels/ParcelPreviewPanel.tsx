import React, { useState } from 'react';
import { Download, Loader2, ExternalLink, CheckCircle2, PackageCheck } from 'lucide-react';
import type { User } from 'firebase/auth';
import { LabelBatchRecord, ParcelSizeSpec, ParcelState } from '../../types/vistaro';
import { getParcelColor } from '../../data/themes';
import { StyledQrCode } from '../../components/qr/StyledQrCode';
import { createParcelLabelBatch } from '../../firebase/services';
import { exportParcelBatchPdf } from '../../lib/exportEngine';

interface ParcelPreviewPanelProps {
  parcel: ParcelState;
  sizeSpec: ParcelSizeSpec;
  businessName: string;
  logoDataUrl: string | null;
  user: User | null;
  recentBatch: LabelBatchRecord | null;
  onBatchCreated: (batch: LabelBatchRecord) => void;
  onUpdate: (patch: Partial<ParcelState>) => void;
  onSignIn: () => void;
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

export const ParcelPreviewPanel: React.FC<ParcelPreviewPanelProps> = ({
  parcel,
  sizeSpec,
  businessName,
  logoDataUrl,
  user,
  recentBatch,
  onBatchCreated,
  onUpdate,
  onSignIn,
  onToast,
}) => {
  const [generating, setGenerating] = useState(false);

  const wMm = sizeSpec.id === 'custom' ? Math.max(20, parcel.customWidthMm) : sizeSpec.widthMm;
  const hMm = sizeSpec.id === 'custom' ? Math.max(20, parcel.customHeightMm) : sizeSpec.heightMm;
  const isPortrait = hMm > wMm * 1.08;
  const accentHex = parcel.colorMode === 'color' ? getParcelColor(parcel.colorId).hex : '#111816';
  const shopDisplay = businessName.trim() || 'Your Shop';
  const initial = shopDisplay[0]?.toUpperCase() || 'Y';

  const sampleCode = recentBatch?.labels[0]?.displayCode || 'K7M2QX';
  const sampleUrl = recentBatch?.labels[0]?.redeemUrl || `${window.location.origin}/r/sample-preview`;
  const spacedCode = sampleCode.split('').join(' ');

  const offerLine =
    parcel.customOfferLine.trim() ||
    (parcel.offerLinePreset === 'From my coupon'
      ? `Scan for ${parcel.couponText || '10% off your next order'}`
      : parcel.offerLinePreset);

  const handleGenerateAndDownload = async () => {
    if (!user) {
      onSignIn();
      return;
    }
    setGenerating(true);
    try {
      const batch = await createParcelLabelBatch(user, parcel, shopDisplay, window.location.origin);
      onBatchCreated(batch);
      await exportParcelBatchPdf(parcel, sizeSpec, shopDisplay, batch.labels);
      onToast(`Generated ${batch.quantity} unique labels and downloaded VISTARO-Label-Batch.pdf.`);
    } catch {
      onToast('Could not generate label batch. Make sure you are signed in with a verified Google account.');
    } finally {
      setGenerating(false);
    }
  };

  const renderLabelFace = (mini = false, labelNumber = 1) => {
    const showText = parcel.layoutMode !== 'qr_only';
    const showFull = parcel.layoutMode === 'full';
    const qrPx = mini ? 30 : isPortrait ? 112 : 94;

    if (!showText) {
      return (
        <div className={`w-full h-full bg-white flex flex-col items-center justify-center ${mini ? 'p-0.5' : 'p-2'} text-center relative overflow-hidden`}>
          <div className="aspect-square flex items-center justify-center max-w-full max-h-full overflow-hidden" style={{ height: mini ? '82%' : '68%' }}>
            <StyledQrCode
              value={sampleUrl}
              size={qrPx}
              inkColor={accentHex}
              bgColor="#FFFFFF"
              pattern={parcel.roundedQr ? 'rounded' : 'square'}
              frame={mini ? 'none' : 'corners'}
              frameAccent={accentHex}
            />
          </div>
          {!mini && parcel.showCodeUnderQr && (
            <div className="font-mono font-bold text-[10px] tracking-widest text-[#101815] mt-1.5">
              {spacedCode}
            </div>
          )}
          {!mini && parcel.showLabelNumber && (
            <span className="absolute bottom-1.5 right-2 text-[9px] font-mono text-[#73847C]">
              #{String(labelNumber).padStart(3, '0')}
            </span>
          )}
        </div>
      );
    }

    if (isPortrait) {
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-between p-3 text-center relative">
          <div className="w-full">
            {showFull && (parcel.showLogo || parcel.showShopName) && (
              <div className="flex items-center justify-center gap-1.5 mb-1">
                {parcel.showLogo &&
                  (logoDataUrl ? (
                    <img src={logoDataUrl} alt={shopDisplay} className={`${mini ? 'w-3 h-3' : 'w-4 h-4'} object-contain`} />
                  ) : (
                    <span
                      className={`${mini ? 'w-3 h-3 text-[6px]' : 'w-4.5 h-4.5 text-[9px]'} rounded-full text-white font-bold flex items-center justify-center`}
                      style={{ backgroundColor: accentHex }}
                    >
                      {initial}
                    </span>
                  ))}
                {parcel.showShopName && (
                  <span className={`${mini ? 'text-[5px]' : 'text-[10.5px]'} font-semibold text-[#1E2E28] truncate`}>
                    {shopDisplay}
                  </span>
                )}
              </div>
            )}
            {parcel.showThankYou && (
              <div className={`${mini ? 'text-[7px]' : 'text-[17px]'} font-bold leading-tight text-[#101815]`}>
                {parcel.thankYouText}
              </div>
            )}
          </div>

          <div className="aspect-square flex items-center justify-center max-w-full overflow-hidden my-auto" style={{ width: mini ? '62%' : '64%' }}>
            <StyledQrCode
              value={sampleUrl}
              size={qrPx}
              inkColor="#111816"
              bgColor="#FFFFFF"
              pattern={parcel.roundedQr ? 'rounded' : 'square'}
              frame={mini ? 'none' : 'corners'}
              frameAccent={accentHex}
            />
          </div>

          <div className="w-full">
            {!mini && parcel.showOfferLine && (
              <div className="text-[10.5px] font-bold leading-snug" style={{ color: accentHex }}>
                {offerLine}
              </div>
            )}
            {!mini && parcel.giveStamp && (
              <div className="text-[9px] text-[#5C6E67] mt-0.5">+ 1 stamp on your card</div>
            )}
            {!mini && parcel.showCodeUnderQr && (
              <div className="font-mono font-bold text-[9.5px] tracking-widest text-[#101815] mt-1">
                {spacedCode}
              </div>
            )}
          </div>
          {!mini && parcel.showLabelNumber && (
            <span className="absolute bottom-1.5 right-2 text-[9px] font-mono text-[#73847C]">
              #{String(labelNumber).padStart(3, '0')}
            </span>
          )}
        </div>
      );
    }

    // Horizontal label layout (matches 99×57mm / 63.5×38mm / 4×2in / custom)
    return (
      <div className={`w-full h-full bg-white flex items-center ${mini ? 'p-0.5 gap-0.5' : 'p-2.5 gap-2.5'} relative overflow-hidden`}>
        <div className="aspect-square h-full max-h-[88%] max-w-[44%] shrink-0 flex items-center justify-center overflow-hidden">
          <StyledQrCode
            value={sampleUrl}
            size={qrPx}
            inkColor="#111816"
            bgColor="#FFFFFF"
            pattern={parcel.roundedQr ? 'rounded' : 'square'}
            frame={mini ? 'none' : 'corners'}
            frameAccent={accentHex}
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-center gap-0.5 text-left">
          {showFull && (parcel.showLogo || parcel.showShopName) && (
            <div className="flex items-center gap-1.5">
              {parcel.showLogo &&
                (logoDataUrl ? (
                  <img src={logoDataUrl} alt={shopDisplay} className={`${mini ? 'w-2.5 h-2.5' : 'w-4 h-4'} object-contain shrink-0`} />
                ) : (
                  <span
                    className={`${mini ? 'w-2.5 h-2.5 text-[5px]' : 'w-4.5 h-4.5 text-[8.5px]'} rounded-full text-white font-bold flex items-center justify-center shrink-0`}
                    style={{ backgroundColor: accentHex }}
                  >
                    {initial}
                  </span>
                ))}
              {parcel.showShopName && (
                <span className={`${mini ? 'text-[4px]' : 'text-[9.5px]'} font-semibold text-[#1E2E28] truncate`}>
                  {shopDisplay}
                </span>
              )}
            </div>
          )}
          {parcel.showThankYou && (
            <div className={`${mini ? 'text-[5.5px]' : 'text-[16px]'} font-bold leading-tight text-[#101815] line-clamp-2`}>
              {parcel.thankYouText}
            </div>
          )}
          {!mini && parcel.showOfferLine && (
            <div className="text-[10px] font-bold leading-snug line-clamp-2" style={{ color: accentHex }}>
              {offerLine}
            </div>
          )}
          {!mini && parcel.giveStamp && (
            <div className="text-[8.5px] text-[#5C6E67]">+ 1 stamp on your card</div>
          )}
          {!mini && parcel.showCodeUnderQr && (
            <div className="font-mono font-bold text-[9px] tracking-[0.14em] text-[#101815] mt-0.5">
              {spacedCode}
            </div>
          )}
        </div>
        {!mini && parcel.showLabelNumber && (
          <span className="absolute bottom-1.5 right-2 text-[9px] font-mono text-[#73847C]">
            #{String(labelNumber).padStart(3, '0')}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Main Preview Card */}
      <div className="vistaro-card rounded-[20px] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[16px] font-bold text-[#101815]">Preview</h2>
          <div className="flex items-center bg-[#F1F5F3] rounded-full p-0.5">
            <button
              type="button"
              onClick={() => onUpdate({ previewMode: 'one' })}
              className={`px-3 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                parcel.previewMode === 'one' ? 'bg-[#00685A] text-white' : 'text-[#4B5E56]'
              }`}
            >
              One label
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ previewMode: 'sheet' })}
              className={`px-3 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                parcel.previewMode === 'sheet' ? 'bg-[#00685A] text-white' : 'text-[#4B5E56]'
              }`}
            >
              Full sheet
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#EFF5F2] border border-[#E3ECE7] p-4 flex items-center justify-center min-h-[210px]">
          {parcel.previewMode === 'one' ? (
            <div
              className="rounded-xl shadow-[0_8px_24px_rgba(16,24,21,0.1)] border border-[#E2EAE5] overflow-hidden bg-white w-full"
              style={{
                maxWidth: isPortrait ? 200 : 286,
                aspectRatio: `${wMm} / ${hMm}`,
              }}
            >
              {renderLabelFace(false, 1)}
            </div>
          ) : (
            <div
              className="bg-white border border-[#DCE6E0] shadow-md p-2 grid gap-1 w-full max-w-[200px]"
              style={{
                aspectRatio: `${sizeSpec.id === 'custom' ? wMm : sizeSpec.sheetWidthMm} / ${sizeSpec.id === 'custom' ? hMm : sizeSpec.sheetHeightMm}`,
                gridTemplateColumns: `repeat(${sizeSpec.id === 'custom' ? 1 : sizeSpec.cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${sizeSpec.id === 'custom' ? 1 : sizeSpec.rows}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: sizeSpec.id === 'custom' ? 1 : sizeSpec.perSheet }).map((_, idx) => (
                <div key={idx} className="border border-dashed border-[#CBD8D1] rounded-[2px] overflow-hidden">
                  {renderLabelFace(true, idx + 1)}
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-[11px] font-mono text-center text-[#5C6E67] tabular-nums">
          {wMm} × {hMm} mm · {sizeSpec.perSheet === 1 ? '1 per page' : `${sizeSpec.perSheet} per A4 sheet`} ·{' '}
          {recentBatch ? `Batch ready (${recentBatch.quantity})` : 'sample code'}
        </p>
      </div>

      {/* Sign in OR Batch Generator Card */}
      <div className="vistaro-card rounded-[20px] p-4 flex flex-col gap-3">
        {!user ? (
          <>
            <div>
              <h3 className="text-[14.5px] font-bold text-[#101815]">Sign in to make labels</h3>
              <p className="text-[12px] text-[#5C6E67] mt-1 leading-relaxed">
                You are trying this with a sample shop. Sign in to print labels with your own shop and codes: free, up to 50 labels a time.
              </p>
            </div>
            <button
              type="button"
              onClick={onSignIn}
              className="w-full py-2.5 px-4 rounded-full bg-white border border-[#DCE6E0] hover:border-[#00685A] text-[13px] font-semibold text-[#101815] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14.5px] font-bold text-[#101815]">Generate unique labels</h3>
              <span className="px-2 py-0.5 rounded-full bg-[#E3F4EE] text-[#00685A] text-[10.5px] font-semibold">
                Up to 50 free
              </span>
            </div>

            <label className="flex items-center justify-between gap-3">
              <span className="text-[12.5px] font-semibold text-[#1E2E28]">Number of labels</span>
              <input
                type="number"
                min={1}
                max={50}
                value={parcel.batchQuantity}
                onChange={(e) => onUpdate({ batchQuantity: Math.min(50, Math.max(1, Number(e.target.value) || 1)) })}
                className="w-24 rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3 py-1.5 text-[13.5px] font-mono font-bold text-center text-[#101815] tabular-nums"
              />
            </label>

            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateAndDownload}
              className="w-full py-2.5 px-4 rounded-xl bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {generating ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
              <span>Make {parcel.batchQuantity} labels PDF</span>
            </button>

            {recentBatch && (
              <div className="rounded-xl bg-[#F2F8F5] border border-[#D4E9DF] p-3 flex flex-col gap-1.5 text-[11.5px]">
                <div className="flex items-center justify-between text-[#00685A] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    {recentBatch.quantity} codes issued
                  </span>
                  <PackageCheck size={13} />
                </div>
                <p className="text-[#4C6660]">
                  First code: <strong className="font-mono">{recentBatch.labels[0]?.displayCode}</strong>
                </p>
                {recentBatch.labels[0] && (
                  <a
                    href={recentBatch.labels[0].redeemUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#00685A] font-semibold hover:underline flex items-center gap-1"
                  >
                    <ExternalLink size={11} />
                    Test redemption page (/r/...)
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
