import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { CounterStandState, GeneratedLabelItem, ParcelSizeSpec, ParcelState, StandTemplate, StandTheme } from '../types/vistaro';
import { getParcelColor, resolveQrInk } from '../data/themes';

async function renderStandeeCanvas(
  state: CounterStandState,
  template: StandTemplate,
  theme: StandTheme,
  qrPayload: string,
  widthPx: number,
  heightPx: number,
  bleedPx = 0,
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d')!;

  const safeW = widthPx - bleedPx * 2;
  const safeH = heightPx - bleedPx * 2;

  // Full background including bleed
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, widthPx, heightPx);

  // Subtle top accent band for bold/split templates
  const isBoldTop = template.archetype === 'bold-band' || template.archetype === 'colour-split' || template.archetype === 'upi-classic';
  if (isBoldTop) {
    ctx.fillStyle = theme.accent;
    ctx.fillRect(0, 0, widthPx, bleedPx + safeH * 0.27);
  }

  // Border frame for bistro / editorial cards
  if (template.archetype === 'bistro-table') {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = Math.max(2, widthPx * 0.004);
    ctx.strokeRect(bleedPx + safeW * 0.05, bleedPx + safeH * 0.04, safeW * 0.9, safeH * 0.92);
  }

  const scale = safeW / 238;
  const offOf = (id: keyof NonNullable<CounterStandState['elementOffsets']>) => {
    const o = state.elementOffsets?.[id];
    return { x: (o?.x || 0) * scale, y: (o?.y || 0) * scale };
  };

  const centerX = widthPx / 2;
  const businessName = state.brand.businessName.trim() || 'Your Business';
  const topTextColor = isBoldTop ? (theme.isDark ? '#111816' : '#FFFFFF') : theme.ink;

  // Kicker / Brand name
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (state.blocks.showBrand) {
    const brandOff = offOf('brand');
    ctx.fillStyle = isBoldTop ? topTextColor : theme.muted;
    ctx.font = `600 ${Math.round(safeW * 0.036)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(businessName.toUpperCase(), centerX + brandOff.x, bleedPx + safeH * 0.09 + brandOff.y);
  }

  // Headline (wrapped safely)
  const headOff = offOf('headline');
  ctx.fillStyle = topTextColor;
  const headFontSize = template.archetype === 'plain-wifi' ? Math.round(safeW * 0.19) : Math.round(safeW * 0.082);
  ctx.font = `800 ${headFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const headlineText = (state.headline || template.defaultHeadline).trim();
  const maxTextW = safeW * 0.84;
  const words = headlineText.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxTextW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const headStartY = bleedPx + safeH * (template.archetype === 'plain-wifi' ? 0.19 : 0.165);
  lines.slice(0, 2).forEach((ln, idx) => {
    ctx.fillText(ln, centerX + headOff.x, headStartY + idx * headFontSize * 1.12 + headOff.y);
  });

  // Subtext
  const subOff = offOf('subtext');
  ctx.fillStyle = isBoldTop ? `${topTextColor}DD` : theme.muted;
  ctx.font = `500 ${Math.round(safeW * 0.034)}px "DM Sans", system-ui, sans-serif`;
  const subText =
    state.destination === 'wifi' && template.archetype === 'plain-wifi'
      ? `Network: ${state.destDetails.wifiSsid.trim() || 'Shop_Guest'}`
      : (state.subtext || template.defaultSubtext).trim();
  ctx.fillText(subText.slice(0, 56), centerX + subOff.x, bleedPx + safeH * 0.295 + subOff.y);

  // QR white panel + crisp generated QR code
  const qrOff = offOf('qr');
  const qrBoxSize = Math.round(safeW * 0.62);
  const qrX = Math.round(centerX - qrBoxSize / 2 + qrOff.x);
  const qrY = Math.round(bleedPx + safeH * 0.36 + qrOff.y);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36, 22);
  ctx.fill();

  const qrInk = resolveQrInk(theme, state.qrInkMode);
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, qrPayload, {
    width: qrBoxSize,
    margin: 1,
    errorCorrectionLevel: 'Q',
    color: { dark: qrInk, light: '#FFFFFF' },
  });
  ctx.drawImage(qrCanvas, qrX, qrY, qrBoxSize, qrBoxSize);

  // Corner brackets for scanner feel
  if (state.qrFrame === 'corners' || state.qrFrame === 'auto') {
    const bLen = Math.round(qrBoxSize * 0.11);
    const pad = 26;
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = Math.max(4, Math.round(safeW * 0.008));
    // TL
    ctx.beginPath();
    ctx.moveTo(qrX - pad, qrY - pad + bLen);
    ctx.lineTo(qrX - pad, qrY - pad);
    ctx.lineTo(qrX - pad + bLen, qrY - pad);
    ctx.stroke();
    // TR
    ctx.beginPath();
    ctx.moveTo(qrX + qrBoxSize + pad - bLen, qrY - pad);
    ctx.lineTo(qrX + qrBoxSize + pad, qrY - pad);
    ctx.lineTo(qrX + qrBoxSize + pad, qrY - pad + bLen);
    ctx.stroke();
    // BL
    ctx.beginPath();
    ctx.moveTo(qrX - pad, qrY + qrBoxSize + pad - bLen);
    ctx.lineTo(qrX - pad, qrY + qrBoxSize + pad);
    ctx.lineTo(qrX - pad + bLen, qrY + qrBoxSize + pad);
    ctx.stroke();
    // BR
    ctx.beginPath();
    ctx.moveTo(qrX + qrBoxSize + pad - bLen, qrY + qrBoxSize + pad);
    ctx.lineTo(qrX + qrBoxSize + pad, qrY + qrBoxSize + pad);
    ctx.lineTo(qrX + qrBoxSize + pad, qrY + qrBoxSize + pad - bLen);
    ctx.stroke();
  } else if (state.qrFrame === 'border' || state.qrFrame === 'tag') {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = Math.max(4, Math.round(safeW * 0.008));
    ctx.strokeRect(qrX - 20, qrY - 20, qrBoxSize + 40, qrBoxSize + 40);
  }

  // Label pill below QR
  const lblOff = offOf('label');
  const pillText = (state.labelText || template.defaultLabel || 'SCAN ME').toUpperCase();
  const pillW = Math.round(safeW * 0.34);
  const pillH = Math.round(safeH * 0.046);
  const pillX = centerX - pillW / 2 + lblOff.x;
  const pillY = qrY + qrBoxSize + 42 - qrOff.y + lblOff.y;
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
  ctx.fill();
  ctx.fillStyle = theme.isDark ? '#111816' : '#FFFFFF';
  ctx.font = `700 ${Math.round(safeW * 0.032)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText(pillText, pillX + pillW / 2, pillY + pillH / 2 + 1);

  // Required destination detail line (so printed standees include UPI/WiFi/WhatsApp/IG details)
  const detailParts: string[] = [];
  if (state.destination === 'upi') {
    if (state.destDetails.upiId.trim()) detailParts.push(state.destDetails.upiId.trim());
    if (state.destDetails.upiAmount.trim()) detailParts.push(`₹${state.destDetails.upiAmount.trim()}`);
    if (state.destDetails.upiNote.trim()) detailParts.push(state.destDetails.upiNote.trim());
  } else if (state.destination === 'wifi') {
    if (state.destDetails.wifiSsid.trim()) detailParts.push(`WiFi: ${state.destDetails.wifiSsid.trim()}`);
    if (state.destDetails.wifiSecurity !== 'nopass' && state.destDetails.wifiPassword) {
      detailParts.push(`Pass: ${state.destDetails.wifiPassword}`);
    } else if (state.destDetails.wifiSecurity === 'nopass') {
      detailParts.push('Open network');
    }
    if (state.destDetails.wifiHidden) detailParts.push('Hidden');
  } else if (state.destination === 'whatsapp') {
    if (state.destDetails.whatsappPhone.trim()) detailParts.push(state.destDetails.whatsappPhone.trim());
  } else if (state.destination === 'instagram') {
    if (state.destDetails.instagramHandle.trim()) {
      detailParts.push(`@${state.destDetails.instagramHandle.trim().replace(/^@/, '')}`);
    }
  } else if (state.destination === 'website') {
    if (state.destDetails.websiteUrl.trim()) {
      detailParts.push(state.destDetails.websiteUrl.trim().replace(/^https?:\/\//, ''));
    }
  }
  if (detailParts.length > 0) {
    const detOff = offOf('details');
    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${Math.round(safeW * 0.027)}px "DM Sans", system-ui, sans-serif`;
    ctx.fillText(detailParts.join(' · ').slice(0, 56), centerX + detOff.x, bleedPx + safeH * 0.845 + detOff.y);
  }

  // Footer / attribution
  const footOff = offOf('footer');
  ctx.fillStyle = theme.muted;
  ctx.font = `500 ${Math.round(safeW * 0.028)}px "DM Sans", system-ui, sans-serif`;
  ctx.fillText(
    (state.footer || template.defaultFooter || 'Scan the QR code with your phone camera').slice(0, 60),
    centerX + footOff.x,
    bleedPx + safeH * 0.89 + footOff.y,
  );

  ctx.fillStyle = `${theme.muted}BB`;
  ctx.font = `600 ${Math.round(safeW * 0.022)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('VISTARO · Scan. Connect. Expand.', centerX, bleedPx + safeH * 0.945);

  return canvas;
}

export async function exportStandee4x6Pdf(
  state: CounterStandState,
  template: StandTemplate,
  theme: StandTheme,
  qrPayload: string,
): Promise<void> {
  // 4.25 × 6.25 in including 0.125 in bleed at 300 DPI
  const widthPx = 1275;
  const heightPx = 1875;
  const bleedPx = 38;
  const canvas = await renderStandeeCanvas(state, template, theme, qrPayload, widthPx, heightPx, bleedPx);
  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'in',
    format: [4.25, 6.25],
  });
  pdf.addImage(imgData, 'PNG', 0, 0, 4.25, 6.25);

  // Subtle crop marks at trim line (0.125 in inset)
  pdf.setDrawColor(140, 150, 146);
  pdf.setLineWidth(0.008);
  const m = 0.125;
  const len = 0.09;
  pdf.line(m, 0, m, len);
  pdf.line(0, m, len, m);
  pdf.line(4.25 - m, 0, 4.25 - m, len);
  pdf.line(4.25, m, 4.25 - len, m);
  pdf.line(m, 6.25, m, 6.25 - len);
  pdf.line(0, 6.25 - m, len, 6.25 - m);
  pdf.line(4.25 - m, 6.25, 4.25 - m, 6.25 - len);
  pdf.line(4.25, 6.25 - m, 4.25 - len, 6.25 - m);

  pdf.save('VISTARO-Counter-Stand.pdf');
}

export async function exportStandeeA4TwoCardsPdf(
  state: CounterStandState,
  template: StandTemplate,
  theme: StandTheme,
  qrPayload: string,
): Promise<void> {
  const canvas = await renderStandeeCanvas(state, template, theme, qrPayload, 1200, 1800, 0);
  const imgData = canvas.toDataURL('image/png');

  // A4 Landscape: 297 × 210 mm fits two 4×6 in (101.6 × 152.4 mm) stands side-by-side cleanly!
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const cardW = 101.6;
  const cardH = 152.4;
  const gap = 24;
  const startX = (297 - (cardW * 2 + gap)) / 2;
  const startY = (210 - cardH) / 2;

  pdf.setFontSize(9);
  pdf.setTextColor(92, 110, 103);
  pdf.text('Print at 100% / Actual size — Do NOT select "Fit to page". Trim on cut lines.', 148.5, 16, { align: 'center' });

  [startX, startX + cardW + gap].forEach((x) => {
    pdf.addImage(imgData, 'PNG', x, startY, cardW, cardH);
    pdf.setDrawColor(160, 175, 168);
    pdf.setLineWidth(0.25);
    pdf.rect(x, startY, cardW, cardH);
  });

  pdf.save('VISTARO-A4-Two-Cards.pdf');
}

export async function exportStandeePng300Dpi(
  state: CounterStandState,
  template: StandTemplate,
  theme: StandTheme,
  qrPayload: string,
): Promise<void> {
  const canvas = await renderStandeeCanvas(state, template, theme, qrPayload, 1200, 1800, 0);
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = 'VISTARO-Preview-300DPI.png';
  link.click();
}

export async function exportParcelBatchPdf(
  parcel: ParcelState,
  sizeSpec: ParcelSizeSpec,
  businessName: string,
  labels: GeneratedLabelItem[],
): Promise<void> {
  const wMm = sizeSpec.id === 'custom' ? parcel.customWidthMm : sizeSpec.widthMm;
  const hMm = sizeSpec.id === 'custom' ? parcel.customHeightMm : sizeSpec.heightMm;
  const sheetW = sizeSpec.id === 'custom' ? wMm : sizeSpec.sheetWidthMm;
  const sheetH = sizeSpec.id === 'custom' ? hMm : sizeSpec.sheetHeightMm;
  const cols = sizeSpec.id === 'custom' ? 1 : sizeSpec.cols;
  const rows = sizeSpec.id === 'custom' ? 1 : sizeSpec.rows;
  const perSheet = cols * rows;

  const pdf = new jsPDF({
    orientation: sheetW > sheetH ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [sheetW, sheetH],
  });

  const accentHex = parcel.colorMode === 'color' ? getParcelColor(parcel.colorId).hex : '#111816';
  const marginX = perSheet === 1 ? 0 : (sheetW - cols * wMm) / (cols + 1);
  const marginY = perSheet === 1 ? 0 : (sheetH - rows * hMm) / (rows + 1);

  for (let i = 0; i < labels.length; i++) {
    const slot = i % perSheet;
    if (i > 0 && slot === 0) {
      pdf.addPage([sheetW, sheetH], sheetW > sheetH ? 'landscape' : 'portrait');
    }
    const col = slot % cols;
    const row = Math.floor(slot / cols);
    const x = perSheet === 1 ? 0 : marginX + col * (wMm + marginX);
    const y = perSheet === 1 ? 0 : marginY + row * (hMm + marginY);
    const label = labels[i];

    // Subtle label cut guide on A4 sheets
    if (perSheet > 1) {
      pdf.setDrawColor(210, 220, 215);
      pdf.setLineWidth(0.2);
      pdf.roundedRect(x, y, wMm, hMm, 2, 2);
    }

    const isPortrait = hMm > wMm * 1.08;
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, label.redeemUrl, {
      width: 480,
      margin: 1,
      errorCorrectionLevel: 'Q',
      color: { dark: '#111816', light: '#FFFFFF' },
    });
    const qrImg = qrCanvas.toDataURL('image/png');

    if (parcel.layoutMode === 'qr_only') {
      const qSize = Math.min(wMm, hMm) * 0.72;
      pdf.addImage(qrImg, 'PNG', x + (wMm - qSize) / 2, y + (hMm - qSize) / 2 - 2, qSize, qSize);
      if (parcel.showCodeUnderQr) {
        pdf.setFontSize(Math.max(6, Math.min(10, qSize * 0.14)));
        pdf.setTextColor(17, 24, 22);
        pdf.text(label.displayCode.split('').join(' '), x + wMm / 2, y + (hMm + qSize) / 2 + 2.5, { align: 'center' });
      }
    } else if (isPortrait) {
      const qSize = Math.min(wMm * 0.68, hMm * 0.44);
      pdf.setTextColor(17, 24, 22);
      if (parcel.showShopName) {
        pdf.setFontSize(9);
        pdf.text(businessName || 'Your Shop', x + wMm / 2, y + 10, { align: 'center' });
      }
      if (parcel.showThankYou) {
        pdf.setFontSize(14);
        pdf.text(parcel.thankYouText || 'Thank you!', x + wMm / 2, y + 20, { align: 'center', maxWidth: wMm - 10 });
      }
      pdf.addImage(qrImg, 'PNG', x + (wMm - qSize) / 2, y + hMm * 0.28, qSize, qSize);
      if (parcel.showCodeUnderQr) {
        pdf.setFontSize(9);
        pdf.text(label.displayCode.split('').join(' '), x + wMm / 2, y + hMm * 0.28 + qSize + 6, { align: 'center' });
      }
      if (parcel.showOfferLine) {
        pdf.setTextColor(accentHex);
        pdf.setFontSize(9.5);
        const offerLine = parcel.customOfferLine.trim() || `Scan for ${parcel.couponText || parcel.couponPreset}`;
        pdf.text(offerLine, x + wMm / 2, y + hMm * 0.84, { align: 'center', maxWidth: wMm - 12 });
      }
    } else {
      const qSize = Math.min(hMm * 0.72, wMm * 0.44);
      const qx = x + 4;
      const qy = y + (hMm - qSize) / 2;
      pdf.addImage(qrImg, 'PNG', qx, qy, qSize, qSize);
      const tx = qx + qSize + 4;
      const tw = wMm - (tx - x) - 3;

      pdf.setTextColor(17, 24, 22);
      if (parcel.showShopName && parcel.layoutMode === 'full') {
        pdf.setFontSize(7.5);
        pdf.text(businessName || 'Your Shop', tx, y + hMm * 0.24, { maxWidth: tw });
      }
      if (parcel.showThankYou) {
        pdf.setFontSize(10.5);
        pdf.text(parcel.thankYouText || 'Thank you!', tx, y + hMm * 0.43, { maxWidth: tw });
      }
      if (parcel.showOfferLine) {
        pdf.setTextColor(accentHex);
        pdf.setFontSize(7.5);
        const offerLine = parcel.customOfferLine.trim() || `Scan for ${parcel.couponText || parcel.couponPreset}`;
        pdf.text(offerLine, tx, y + hMm * 0.62, { maxWidth: tw });
      }
      if (parcel.showCodeUnderQr) {
        pdf.setTextColor(17, 24, 22);
        pdf.setFontSize(7);
        pdf.text(label.displayCode.split('').join(' '), tx, y + hMm * 0.82);
      }
    }

    if (parcel.showLabelNumber) {
      pdf.setTextColor(110, 125, 118);
      pdf.setFontSize(6);
      pdf.text(`#${String(label.labelNumber).padStart(3, '0')}`, x + wMm - 3, y + hMm - 2.5, { align: 'right' });
    }
  }

  pdf.save('VISTARO-Label-Batch.pdf');
}

export function exportPrintGuidePdf(parcel: ParcelState, sizeSpec: ParcelSizeSpec): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  pdf.setFontSize(18);
  pdf.setTextColor(0, 104, 90);
  pdf.text('VISTARO — Parcel Label Printing Guide', 20, 24);

  pdf.setFontSize(11);
  pdf.setTextColor(16, 24, 21);
  const wMm = sizeSpec.id === 'custom' ? parcel.customWidthMm : sizeSpec.widthMm;
  const hMm = sizeSpec.id === 'custom' ? parcel.customHeightMm : sizeSpec.heightMm;
  pdf.text(`Selected format: ${sizeSpec.title} (${wMm} × ${hMm} mm)`, 20, 38);
  pdf.text(`Printer: ${sizeSpec.printerInfo}`, 20, 48, { maxWidth: 170 });
  pdf.text(`Paper: ${sizeSpec.paperInfo}`, 20, 62, { maxWidth: 170 });
  pdf.text(`Per page: ${sizeSpec.perPageInfo}`, 20, 76, { maxWidth: 170 });

  pdf.setFontSize(13);
  pdf.text('Printing Checklist', 20, 96);
  pdf.setFontSize(11);
  const steps = [
    '1. Open VISTARO-Label-Batch.pdf in Adobe Reader, Chrome, or Preview.',
    '2. Set the printer scaling to 100% / Actual size. Never choose "Fit to page".',
    '3. Set margins to None and paper type to Labels or Heavy paper.',
    '4. Print one test page on plain paper first and hold over your sticker sheet to check alignment.',
    '5. Scan one printed label with your phone camera before printing the full batch.',
  ];
  steps.forEach((s, idx) => pdf.text(s, 20, 108 + idx * 10, { maxWidth: 170 }));

  pdf.save('VISTARO-Print-Guide.pdf');
}
