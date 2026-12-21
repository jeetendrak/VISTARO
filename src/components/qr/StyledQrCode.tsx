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

/**
 * Fluid, strictly box-contained QR code renderer.
 * Matches the reference golden "Sample QR" pill over softly muted sample modules
 * and guarantees zero border/edge overflow at any card size.
 */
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

  const quiet = 1.5;
  const total = matrix.count + quiet * 2;
  const hasCenterBadge = centerMode !== 'none' && (centerMode === 'icon' || Boolean(logoDataUrl));
  const moduleOpacity = sampleLabel ? 0.52 : 1;

  const svgContent = (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Scannable QR code"
      className="block w-full h-full max-w-full max-h-full"
    >
      <rect x={0} y={0} width={total} height={total} fill={bgColor} rx={pattern === 'square' ? 0 : 0.6} />

      <g opacity={moduleOpacity}>
        {Array.from({ length: matrix.count }).map((_, r) =>
          Array.from({ length: matrix.count }).map((__, c) => {
            const isDark = matrix.data[r * matrix.count + c] === 1;
            if (!isDark || isFinderModule(r, c, matrix.count)) return null;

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
              return (
                <rect
                  key={`${r}-${c}`}
                  x={x + 0.06}
                  y={y + 0.06}
                  width={0.88}
                  height={0.88}
                  rx={0.26}
                  fill={inkColor}
                />
              );
            }
            return <rect key={`${r}-${c}`} x={x} y={y} width={1.02} height={1.02} fill={inkColor} />;
          }),
        )}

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
              rx={pattern === 'square' ? 0 : 1.3}
              fill="none"
              stroke={inkColor}
              strokeWidth={1}
            />
            <rect
              x={fx + 2}
              y={fy + 2}
              width={3}
              height={3}
              rx={pattern === 'dots' ? 1.5 : pattern === 'rounded' ? 0.6 : 0}
              fill={inkColor}
            />
          </g>
        ))}
      </g>
    </svg>
  );

  const badgeFontSize = Math.max(5.5, Math.min(9.5, Math.round(size * 0.072)));

  const innerQr = (
    <div
      className="relative w-full h-full aspect-square flex items-center justify-center overflow-hidden rounded-[inherit]"
      style={{ backgroundColor: bgColor }}
    >
      {svgContent}
      {hasCenterBadge && !sampleLabel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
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
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-0.5">
          <span
            className="px-1.5 py-[1.5px] rounded-full bg-[#F5BE2E] text-[#2B2005] font-bold shadow-2xs whitespace-nowrap leading-none"
            style={{ fontSize: `${badgeFontSize}px` }}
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
        className={`relative w-full h-full aspect-square box-border rounded-[10px] p-[6.5%] border-[1.75px] flex items-center justify-center overflow-hidden ${className}`}
        style={{ borderColor: frameAccent, backgroundColor: bgColor }}
      >
        {innerQr}
      </div>
    );
  }

  if (frame === 'corners') {
    return (
      <div
        className={`relative w-full h-full aspect-square box-border p-[8.5%] flex items-center justify-center overflow-hidden ${className}`}
      >
        <span
          className="absolute top-[1.5%] left-[1.5%] w-[20%] h-[20%] border-t-[2px] border-l-[2px] rounded-tl-[6px] pointer-events-none"
          style={{ borderColor: frameAccent }}
        />
        <span
          className="absolute top-[1.5%] right-[1.5%] w-[20%] h-[20%] border-t-[2px] border-r-[2px] rounded-tr-[6px] pointer-events-none"
          style={{ borderColor: frameAccent }}
        />
        <span
          className="absolute bottom-[1.5%] left-[1.5%] w-[20%] h-[20%] border-b-[2px] border-l-[2px] rounded-bl-[6px] pointer-events-none"
          style={{ borderColor: frameAccent }}
        />
        <span
          className="absolute bottom-[1.5%] right-[1.5%] w-[20%] h-[20%] border-b-[2px] border-r-[2px] rounded-br-[6px] pointer-events-none"
          style={{ borderColor: frameAccent }}
        />
        {innerQr}
      </div>
    );
  }

  if (frame === 'tag') {
    return (
      <div className={`relative w-full h-full flex flex-col items-center justify-center box-border overflow-hidden ${className}`}>
        <div
          className="relative flex-1 min-h-0 w-full aspect-square box-border rounded-[10px] p-[6%] border-[1.75px] overflow-hidden flex items-center justify-center"
          style={{ borderColor: frameAccent, backgroundColor: bgColor }}
        >
          {innerQr}
        </div>
        <div
          className="-mt-[8%] px-2 py-[1px] rounded-full text-white font-extrabold tracking-wide uppercase shadow-2xs z-10 whitespace-nowrap leading-tight"
          style={{ backgroundColor: frameAccent, fontSize: `${Math.max(5, badgeFontSize - 0.8)}px` }}
        >
          {frameTagText}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full aspect-square box-border overflow-hidden flex items-center justify-center ${className}`}>
      {innerQr}
    </div>
  );
};
