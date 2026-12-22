import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Copy,
  Cloud,
  HardDrive,
  QrCode,
  Sparkles,
  Eye,
  X,
  FileDown,
  Image as ImageIcon,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { DestinationType, SavedQrRecord } from '../../types/vistaro';
import { DESTINATIONS } from '../../data/destinations';
import { getTemplateById } from '../../data/templates';
import { getThemeById } from '../../data/themes';
import { buildQrValidation } from '../../lib/qrPayload';
import { exportStandee4x6Pdf, exportStandeePng300Dpi } from '../../lib/exportEngine';
import { StandPreviewCard } from '../../components/templates/StandPreviewCard';

interface MyQrsPageProps {
  records: SavedQrRecord[];
  activeId: string | null;
  user: User | null;
  shopId: string | null;
  onEdit: (record: SavedQrRecord) => void;
  onDelete: (record: SavedQrRecord) => Promise<void>;
  onCreateNew: () => void;
  onSignIn: () => void;
  onOpenShop: (targetShopId: string) => void;
  onToast: (msg: string, variant?: 'success' | 'error') => void;
}

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export const MyQrsPage: React.FC<MyQrsPageProps> = ({
  records,
  activeId,
  user,
  shopId,
  onEdit,
  onDelete,
  onCreateNew,
  onSignIn,
  onOpenShop,
  onToast,
}) => {
  const [search, setSearch] = useState('');
  const [destFilter, setDestFilter] = useState<DestinationType | 'all'>('all');
  const [pendingDelete, setPendingDelete] = useState<SavedQrRecord | null>(null);
  const [previewRecord, setPreviewRecord] = useState<SavedQrRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState<'pdf' | 'png' | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((rec) => {
      if (destFilter !== 'all' && rec.destination !== destFilter) return false;
      if (!q) return true;
      const tplName = getTemplateById(rec.templateId).name.toLowerCase();
      return (
        rec.title.toLowerCase().includes(q) ||
        rec.state.brand.businessName.toLowerCase().includes(q) ||
        rec.destination.toLowerCase().includes(q) ||
        tplName.includes(q)
      );
    });
  }, [records, search, destFilter]);

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await onDelete(pendingDelete);
      if (previewRecord?.id === pendingDelete.id) {
        setPreviewRecord(null);
      }
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const getRecordShareUrl = (rec: SavedQrRecord): string | null => {
    if (rec.destination === 'smart') {
      const targetShop = rec.shopId || shopId;
      if (targetShop) return `${window.location.origin}/s/${targetShop}`;
      return null;
    }
    const val = buildQrValidation(
      rec.destination,
      rec.state.destDetails,
      rec.state.brand.businessName,
      rec.shopId || shopId,
      window.location.origin,
    );
    return val.ready && val.payload.startsWith('http') ? val.payload : null;
  };

  const previewData = useMemo(() => {
    if (!previewRecord) return null;
    const template = getTemplateById(previewRecord.templateId);
    const theme = getThemeById(previewRecord.themeId);
    const destMeta = DESTINATIONS.find((d) => d.id === previewRecord.destination);
    const qrValidation = buildQrValidation(
      previewRecord.destination,
      previewRecord.state.destDetails,
      previewRecord.state.brand.businessName,
      previewRecord.shopId || shopId,
      window.location.origin,
    );
    const shareUrl = getRecordShareUrl(previewRecord);
    return { record: previewRecord, template, theme, destMeta, qrValidation, shareUrl };
  }, [previewRecord, shopId]);

  const handlePreviewExport = async (kind: 'pdf' | 'png') => {
    if (!previewData) return;
    if (!previewData.qrValidation.ready) {
      onToast('Complete the destination details before downloading print files.', 'error');
      return;
    }
    setExporting(kind);
    try {
      if (kind === 'pdf') {
        await exportStandee4x6Pdf(
          previewData.record.state,
          previewData.template,
          previewData.theme,
          previewData.qrValidation.payload,
        );
        onToast('Downloaded VISTARO-Counter-Stand.pdf (4.25 × 6.25 in with bleed).', 'success');
      } else {
        await exportStandeePng300Dpi(
          previewData.record.state,
          previewData.template,
          previewData.theme,
          previewData.qrValidation.payload,
        );
        onToast('Downloaded VISTARO-Preview-300DPI.png (1200 × 1800 px).', 'success');
      }
    } catch {
      onToast('Export failed. Please try again.', 'error');
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Header Card */}
      <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">My QR Codes</h1>
            <p className="text-[13px] text-[#5C6E67] mt-0.5">
              Preview, scan-test, edit, copy links, or delete your saved counter stands and Smart QR hubs.
            </p>
          </div>
          <button
            type="button"
            onClick={onCreateNew}
            className="px-4 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Plus size={15} />
            <span>Create new QR</span>
          </button>
        </div>

        {!user && (
          <div className="rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#394A43]">
              <HardDrive size={15} className="text-[#00685A] shrink-0" />
              <span>Saved QRs are stored on this browser. Sign in with Google to sync them across devices.</span>
            </div>
            <button
              type="button"
              onClick={onSignIn}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#DCE6E0] hover:border-[#00685A] text-[12px] font-semibold text-[#101815] cursor-pointer"
            >
              Continue with Google
            </button>
          </div>
        )}

        {/* Search + Filter Chips */}
        {records.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setDestFilter('all')}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                  destFilter === 'all'
                    ? 'bg-[#00685A] border-[#00685A] text-white'
                    : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6]'
                }`}
              >
                All ({records.length})
              </button>
              {DESTINATIONS.map((d) => {
                const count = records.filter((r) => r.destination === d.id).length;
                if (count === 0) return null;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDestFilter(d.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                      destFilter === d.id
                        ? 'bg-[#00685A] border-[#00685A] text-white'
                        : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6]'
                    }`}
                  >
                    {d.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73847C]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved QRs..."
                className="w-full rounded-full bg-[#F2F6F4] border border-[#E0E8E3] pl-9 pr-3.5 py-2 text-[12.5px] text-[#101815] placeholder:text-[#8C9E96] focus:bg-white focus:border-[#00685A] transition-colors"
              />
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {records.length === 0 ? (
        <div className="vistaro-card rounded-[22px] p-10 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E6F4EE] text-[#00685A] flex items-center justify-center">
            <QrCode size={24} />
          </div>
          <h2 className="text-[18px] font-bold text-[#101815]">No saved QR codes yet</h2>
          <p className="text-[13px] text-[#5C6E67] max-w-sm leading-relaxed">
            Design a counter stand or publish a Smart QR hub, then click <strong>Save to My QRs</strong> in the preview panel to manage it here anytime.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="mt-1 px-5 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles size={14} />
            <span>Build your first QR</span>
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="vistaro-card rounded-[22px] p-8 text-center text-[13px] text-[#5C6E67]">
          No saved QR codes match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((rec) => {
            const template = getTemplateById(rec.templateId);
            const theme = getThemeById(rec.themeId);
            const destMeta = DESTINATIONS.find((d) => d.id === rec.destination);
            const qrValidation = buildQrValidation(
              rec.destination,
              rec.state.destDetails,
              rec.state.brand.businessName,
              rec.shopId || shopId,
              window.location.origin,
            );
            const shareUrl = getRecordShareUrl(rec);
            const isEditing = activeId === rec.id;

            return (
              <div
                key={rec.id}
                className={`vistaro-card rounded-[20px] p-4 flex flex-col gap-3 transition-shadow hover:shadow-md ${
                  isEditing ? 'ring-2 ring-[#00685A]' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => setPreviewRecord(rec)}
                    className="group relative w-[94px] aspect-[2/3] rounded-[8px] overflow-hidden border border-[#DCE6E0] hover:border-[#00685A] bg-white shadow-2xs shrink-0 cursor-pointer transition-colors"
                    title="Click to preview & scan QR code"
                    aria-label={`Preview ${rec.title}`}
                  >
                    <StandPreviewCard
                      template={template}
                      theme={theme}
                      destination={rec.destination}
                      qrPayload={qrValidation.payload}
                      isSample={qrValidation.isSample}
                      brand={rec.state.brand}
                      destDetails={rec.state.destDetails}
                      blocks={rec.state.blocks}
                      headline={rec.state.headline || template.defaultHeadline}
                      subtext={rec.state.subtext || template.defaultSubtext}
                      footer={rec.state.footer || template.defaultFooter}
                      labelText={rec.state.labelText || template.defaultLabel}
                      qrPattern={rec.state.qrPattern}
                      qrCenter={rec.state.qrCenter}
                      qrInkMode={rec.state.qrInkMode}
                      qrFrame={rec.state.qrFrame}
                      elementOffsets={rec.state.elementOffsets}
                      compact={true}
                    />
                    <span className="absolute inset-0 bg-[#101815]/45 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 text-white transition-opacity">
                      <Eye size={16} />
                      <span className="text-[9.5px] font-bold tracking-wide">Scan / Test</span>
                    </span>
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#EAF6F1] text-[#00685A] text-[10.5px] font-semibold truncate">
                        {destMeta?.label || rec.destination}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6B7D76] shrink-0"
                        title={rec.source === 'cloud' ? 'Synced to Firebase' : 'Saved on this device'}
                      >
                        {rec.source === 'cloud' ? <Cloud size={11} className="text-[#00685A]" /> : <HardDrive size={11} />}
                        {rec.source === 'cloud' ? 'Cloud' : 'Local'}
                      </span>
                    </div>

                    <h3 className="text-[14.5px] font-bold text-[#101815] leading-snug line-clamp-2">
                      {rec.title}
                    </h3>
                    <p className="text-[11.5px] text-[#5C6E67] truncate">
                      {template.name}
                    </p>
                    <p className="text-[11px] font-mono text-[#73847C] mt-0.5">
                      Updated {formatDate(rec.updatedAtMs)}
                    </p>

                    <button
                      type="button"
                      onClick={() => setPreviewRecord(rec)}
                      className="self-start mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#00685A] hover:underline cursor-pointer"
                    >
                      <Eye size={12} />
                      <span>Preview &amp; scan</span>
                    </button>

                    {isEditing && (
                      <span className="self-start px-2 py-0.5 rounded bg-[#FEF0A4] text-[#5C4300] text-[10px] font-bold">
                        Open in editor
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center gap-1.5 pt-2 border-t border-[#EDF3EF]">
                  <button
                    type="button"
                    onClick={() => setPreviewRecord(rec)}
                    className="py-2 px-3 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#1E2E28] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Preview full-size scannable QR"
                  >
                    <Eye size={12.5} />
                    <span>Test QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(rec)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#00685A] hover:bg-[#005449] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Pencil size={12.5} />
                    <span>Edit</span>
                  </button>

                  {rec.destination === 'smart' && (rec.shopId || shopId) && (
                    <button
                      type="button"
                      onClick={() => onOpenShop((rec.shopId || shopId)!)}
                      className="py-2 px-2.5 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#1E2E28] text-[12px] font-semibold inline-flex items-center justify-center cursor-pointer"
                      title="Open shop page"
                      aria-label="Open shop page"
                    >
                      <ExternalLink size={13} />
                    </button>
                  )}

                  {shareUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(shareUrl);
                        onToast('Copied link to clipboard.', 'success');
                      }}
                      className="py-2 px-2.5 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#1E2E28] text-[12px] font-semibold inline-flex items-center justify-center cursor-pointer"
                      title="Copy link"
                      aria-label="Copy link"
                    >
                      <Copy size={13} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setPendingDelete(rec)}
                    className="py-2 px-2.5 rounded-xl border border-[#F2D5D3] bg-white hover:bg-[#FEF3F2] text-[#B42318] text-[12px] font-semibold inline-flex items-center justify-center cursor-pointer"
                    title="Delete saved QR"
                    aria-label="Delete saved QR"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full-Size Scannable QR Preview & Test Modal */}
      {previewData && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-qr-title"
          onClick={() => setPreviewRecord(null)}
        >
          <div
            className="bg-white border border-[#E2EAE5] rounded-[24px] p-5 sm:p-6 max-w-2xl w-full shadow-2xl flex flex-col gap-4 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full bg-[#EAF6F1] text-[#00685A] text-[11px] font-semibold">
                    {previewData.destMeta?.label || previewData.record.destination}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      previewData.qrValidation.ready
                        ? 'bg-[#E3F4EE] text-[#00685A]'
                        : 'bg-[#FEF0A4] text-[#5C4300]'
                    }`}
                  >
                    {previewData.qrValidation.ready ? (
                      <CheckCircle2 size={11} />
                    ) : (
                      <AlertCircle size={11} />
                    )}
                    {previewData.qrValidation.ready ? 'Ready to scan' : 'Sample QR'}
                  </span>
                </div>
                <h2 id="preview-qr-title" className="text-[19px] font-bold text-[#101815] mt-1.5 truncate">
                  {previewData.record.title}
                </h2>
                <p className="text-[12px] text-[#5C6E67] font-mono">
                  {previewData.template.name} · 4 × 6 in (2:3) · Scan right from your screen to test
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewRecord(null)}
                className="w-8 h-8 rounded-full border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] flex items-center justify-center text-[#394A43] shrink-0 cursor-pointer"
                aria-label="Close preview"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[270px_1fr] gap-5 items-center">
              {/* Full-size scannable preview stage */}
              <div className="relative rounded-2xl bg-[#EFF5F2] p-4 flex items-center justify-center border border-[#E3ECE7]">
                <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#99ABA2]" />
                <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#99ABA2]" />
                <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#99ABA2]" />
                <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#99ABA2]" />

                <div className="w-full max-w-[238px] aspect-[2/3] shadow-[0_8px_24px_rgba(16,24,21,0.14)] rounded-[4px] overflow-hidden bg-white">
                  <StandPreviewCard
                    template={previewData.template}
                    theme={previewData.theme}
                    destination={previewData.record.destination}
                    qrPayload={previewData.qrValidation.payload}
                    isSample={previewData.qrValidation.isSample}
                    brand={previewData.record.state.brand}
                    destDetails={previewData.record.state.destDetails}
                    blocks={previewData.record.state.blocks}
                    headline={previewData.record.state.headline || previewData.template.defaultHeadline}
                    subtext={previewData.record.state.subtext || previewData.template.defaultSubtext}
                    footer={previewData.record.state.footer || previewData.template.defaultFooter}
                    labelText={previewData.record.state.labelText || previewData.template.defaultLabel}
                    qrPattern={previewData.record.state.qrPattern}
                    qrCenter={previewData.record.state.qrCenter}
                    qrInkMode={previewData.record.state.qrInkMode}
                    qrFrame={previewData.record.state.qrFrame}
                    elementOffsets={previewData.record.state.elementOffsets}
                    compact={false}
                  />
                </div>
              </div>

              {/* Details & Quick Test Actions */}
              <div className="flex flex-col gap-3 min-w-0">
                <div className="rounded-xl bg-[#F4F9F6] border border-[#E3ECE7] p-3 flex flex-col gap-1.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#5C6E67]">
                    QR Destination Payload
                  </span>
                  <code className="text-[11.5px] font-mono text-[#101815] break-all leading-snug">
                    {previewData.qrValidation.payload}
                  </code>
                </div>

                {previewData.record.destination === 'smart' && (previewData.record.shopId || shopId) && (
                  <button
                    type="button"
                    onClick={() => {
                      const sid = (previewData.record.shopId || shopId)!;
                      setPreviewRecord(null);
                      onOpenShop(sid);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    <span>Open Smart QR Shop Page</span>
                  </button>
                )}

                {previewData.shareUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(previewData.shareUrl!);
                      onToast('Copied link to clipboard.', 'success');
                    }}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#101815] text-[13px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Copy size={14} />
                    <span>Copy link</span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={exporting !== null}
                    onClick={() => void handlePreviewExport('pdf')}
                    className="py-2 px-3 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#1E2E28] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {exporting === 'pdf' ? <Loader2 size={13} className="animate-spin" /> : <FileDown size={13} />}
                    <span>4×6&quot; PDF</span>
                  </button>
                  <button
                    type="button"
                    disabled={exporting !== null}
                    onClick={() => void handlePreviewExport('png')}
                    className="py-2 px-3 rounded-xl border border-[#DCE6E0] bg-white hover:bg-[#F4F9F6] text-[#1E2E28] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {exporting === 'png' ? <Loader2 size={13} className="animate-spin" /> : <ImageIcon size={13} />}
                    <span>PNG 300 DPI</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#EDF3EF]">
                  <button
                    type="button"
                    onClick={() => {
                      const rec = previewData.record;
                      setPreviewRecord(null);
                      onEdit(rec);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#EAF6F1] hover:bg-[#DCF0E7] text-[#00685A] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Pencil size={13} />
                    <span>Edit in builder</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingDelete(previewData.record);
                    }}
                    className="py-2 px-3 rounded-xl border border-[#F2D5D3] bg-white hover:bg-[#FEF3F2] text-[#B42318] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* In-App Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-qr-title"
        >
          <div className="bg-white border border-[#E2EAE5] rounded-[24px] p-6 max-w-sm w-full shadow-xl flex flex-col gap-4">
            <h2 id="delete-qr-title" className="text-[18px] font-bold text-[#101815]">
              Delete saved QR code?
            </h2>
            <p className="text-[13px] text-[#5C6E67] leading-relaxed">
              This removes <strong>{pendingDelete.title}</strong> from your saved QR library
              {pendingDelete.source === 'cloud' ? ' and your cloud account' : ' on this browser'}. Printed QR codes pointing to a published shop page will keep working.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded-full border border-[#DCE6E0] text-[13px] font-semibold text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-full bg-[#B42318] hover:bg-[#912018] text-white text-[13px] font-semibold cursor-pointer disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
