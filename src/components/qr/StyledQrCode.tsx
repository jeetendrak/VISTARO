import React, { useMemo } from 'react';
import QRCode from 'qrcode';
import { QrCenterMode, QrFrameMode, QrPattern } from '../../types/vistaro';

interface StyledQrCodeProps {
  value: string;
  size?: number;
  inkColor?: string;
  bgColor?: string;
  pattern?: QrPattern;
  centerMode?: QrCenterMode;
  logoDataUrl?: string | null;
  centerGlyph?: React.ReactNode;
  frame?: QrFrameMode;
  frameAccent?: string;
  frameTagText?: string;
  sampleLabel?: string | null;
  className?: string;
}

function isFinderModule(row: number, col: number, count: number): boolean {
  const inTopLeft = row < 7 && col < 7;
  const inTopRight = row < 7 && col >= count - 7;
  const inBottomLeft = row >= count - 7 && col < 7;
  return inTopLeft || inTopRight || inBottomLeft;
}

export const StyledQrCode: React.FC<StyledQrCodeProps> = ({
  value,
  size = 180,
  inkColor = '#111816',
  bgColor = '#FFFFFF',
  pattern = 'rounded',
  centerMode = 'none',
  logoDataUrl = null,
  centerGlyph,
  frame = 'none',
  frameAccent = '#00685A',
  frameTagText = 'SCAN ME',
  sampleLabel = null,
  className = '',
}) => {
  const matrix = useMemo(() => {
    try {
      const qr = QRCode.create(value || 'https://vistaro.app', {
        errorCorrectionLevel: 'Q',
      });
      return {
        count: qr.modules.size,
        data: qr.modules.data,
      };
    } catch {
      const qr = QRCode.create('https://vistaro.app', {
        errorCorrectionLevel: 'Q',
      });
      return {
        count: qr.modules.size,
        data: qr.modules.data,
      };
    }
  }, [value]);

  const quiet = 2;
  const total = matrix.count + quiet * 2;
  const hasCenterBadge = centerMode !== 'none' && (centerMode === 'icon' || Boolean(logoDataUrl));

  const svgContent = (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label="Scannable QR code"
      className="block w-full h-full"
    >
      <rect x={0} y={0} width={total} height={total} fill={bgColor} rx={pattern === 'square' ? 0 : 0.8} />

      {/* Data modules */}
      {Array.from({ length: matrix.count }).map((_, r) =>
        Array.from({ length: matrix.count }).map((__, c) => {
          const isDark = matrix.data[r * matrix.count + c] === 1;
          if (!isDark || isFinderModule(r, c, matrix.count)) return null;

          // Clear small safe zone behind center logo/icon or sample pill
          const mid = matrix.count / 2;
          if (hasCenterBadge && Math.abs(r + 0.5 - mid) < 3.4 && Math.abs(c + 0.5 - mid) < 3.4) {
            return null;
          }

          const x = c + quiet;
          const y = r + quiet;
          if (pattern === 'dots') {
            return <circle key={`${r}-${c}`} cx={x + 0.5} cy={y + 0.5} r={0.44} fill={inkColor} />;
          }
          if (pattern === 'rounded') {
            return <rect key={`${r}-${c}`} x={x + 0.06} y={y + 0.06} width={0.88} height={0.88} rx={0.28} fill={inkColor} />;
          }
          return <rect key={`${r}-${c}`} x={x} y={y} width={1.02} height={1.02} fill={inkColor} />;
        }),
      )}

      {/* Finder patterns rendered crisp for maximum scannability */}
      {[
        [quiet, quiet],
        [quiet + matrix.count - 7, quiet],
        [quiet, quiet + matrix.count - 7],
      ].map(([fx, fy], idx) => (
        <g key={idx}>
          <rect
            x={fx + 0.5}
            y={fy + 0.5}
            width={6}
            height={6}
            rx={pattern === 'square' ? 0 : 1.4}
            fill="none"
            stroke={inkColor}
            strokeWidth={1}
          />
          <rect
            x={fx + 2}
            y={fy + 2}
            width={3}
            height={3}
            rx={pattern === 'dots' ? 1.5 : pattern === 'rounded' ? 0.7 : 0}
            fill={inkColor}
          />
        </g>
      ))}
    </svg>
  );

  const innerQr = (
    <div className="relative w-full h-full flex items-center justify-center" style={{ backgroundColor: bgColor }}>
      {svgContent}
      {hasCenterBadge && !sampleLabel && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div
            className="flex items-center justify-center rounded-md border shadow-xs overflow-hidden"
            style={{
              width: '24%',
              height: '24%',
              backgroundColor: bgColor,
              borderColor: `${inkColor}22`,
              color: inkColor,
            }}
          >
            {centerMode === 'logo' && logoDataUrl ? (
              <img src={logoDataUrl} alt="Logo" className="w-full h-full object-contain p-0.5" />
            ) : (
              centerGlyph
            )}
          </div>
        </div>
      )}
      {sampleLabel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="px-2 py-0.5 rounded bg-[#FEF0A4] text-[#5C4300] font-semibold border border-[#E7C955] shadow-xs whitespace-nowrap"
            style={{ fontSize: Math.max(8, Math.round(size * 0.068)) }}
          >
            {sampleLabel}
          </span>
        </div>
      )}
    </div>
  );

  if (frame === 'border') {
    return (
      <div
        className={`relative rounded-xl p-1.5 border-2 ${className}`}
        style={{ borderColor: frameAccent, backgroundColor: bgColor }}
      >
        {innerQr}
      </div>
    );
  }

  if (frame === 'corners') {
    return (
      <div className={`relative p-2 ${className}`}>
        <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-md" style={{ borderColor: frameAccent }} />
        <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr-md" style={{ borderColor: frameAccent }} />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl-md" style={{ borderColor: frameAccent }} />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-md" style={{ borderColor: frameAccent }} />
        {innerQr}
      </div>
    );
  }

  if (frame === 'tag') {
    return (
      <div className={`flex flex-col items-center ${className}`}>
        <div
          className="relative rounded-xl p-1.5 border-2 w-full"
          style={{ borderColor: frameAccent, backgroundColor: bgColor }}
        >
          {innerQr}
        </div>
        <div
          className="-mt-2 px-2.5 py-0.5 rounded-md text-white font-bold tracking-wide uppercase shadow-xs z-10 whitespace-nowrap"
          style={{ backgroundColor: frameAccent, fontSize: Math.max(8, Math.round(size * 0.065)) }}
        >
          {frameTagText}
        </div>
      </div>
    );
  }

  return <div className={`relative ${className}`}>{innerQr}</div>;
};
