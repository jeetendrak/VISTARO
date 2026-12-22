import React from 'react';
import {
  LayoutGrid,
  IdCard,
  MessageSquareText,
  Palette,
  Type,
  Eye,
  RotateCcw,
  Ruler,
  Gift,
  Printer,
  Smartphone,
  Package,
  QrCode,
  ChevronLeft,
  ChevronRight,
  LogOut,
  FolderHeart,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { AppMode, CounterStepId, ParcelStepId } from '../../types/vistaro';

interface AppShellProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  counterStep: CounterStepId;
  onCounterStepChange: (step: CounterStepId) => void;
  parcelStep: ParcelStepId;
  onParcelStepChange: (step: ParcelStepId) => void;
  detailsNeedsAttention: boolean;
  onReset: () => void;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
  authLoading: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'local';
  savedQrCount?: number;
  previewColumn: React.ReactNode;
  children: React.ReactNode;
}

const COUNTER_STEPS: Array<{ id: CounterStepId; label: string; footerLabel: string; icon: React.ReactNode }> = [
  { id: 'design', label: 'Design', footerLabel: 'Pick a design', icon: <LayoutGrid size={18} /> },
  { id: 'brand', label: 'Brand', footerLabel: 'Brand & contact', icon: <IdCard size={18} /> },
  { id: 'details', label: 'Details', footerLabel: 'Destination & lead capture', icon: <MessageSquareText size={18} /> },
  { id: 'look', label: 'Look', footerLabel: 'QR look & style', icon: <Palette size={18} /> },
  { id: 'words', label: 'Words', footerLabel: 'QR + text set', icon: <Type size={18} /> },
  { id: 'print', label: 'Print', footerLabel: 'Size, print & download', icon: <Eye size={18} /> },
];

const PARCEL_STEPS: Array<{ id: ParcelStepId; label: string; footerLabel: string; icon: React.ReactNode }> = [
  { id: 'size', label: 'Size', footerLabel: 'Label size & printer', icon: <Ruler size={18} /> },
  { id: 'design', label: 'Design', footerLabel: 'Look of the label', icon: <Palette size={18} /> },
  { id: 'text', label: 'Text', footerLabel: 'Words on the label', icon: <Type size={18} /> },
  { id: 'offer', label: 'Offer', footerLabel: 'What the buyer gets', icon: <Gift size={18} /> },
  { id: 'print', label: 'Print', footerLabel: 'Check & print', icon: <Printer size={18} /> },
];

function GoogleBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
    </svg>
  );
}

export const AppShell: React.FC<AppShellProps> = ({
  mode,
  onModeChange,
  counterStep,
  onCounterStepChange,
  parcelStep,
  onParcelStepChange,
  detailsNeedsAttention,
  onReset,
  user,
  onSignIn,
  onSignOut,
  authLoading,
  saveStatus,
  savedQrCount = 0,
  previewColumn,
  children,
}) => {
  const steps = mode === 'counter' ? COUNTER_STEPS : PARCEL_STEPS;
  const activeId = mode === 'counter' ? counterStep : parcelStep;
  const currentIdx = Math.max(
    0,
    steps.findIndex((s) => s.id === activeId),
  );
  const currentStepObj = steps[currentIdx];
  const prevStepObj = currentIdx > 0 ? steps[currentIdx - 1] : null;
  const nextStepObj = currentIdx < steps.length - 1 ? steps[currentIdx + 1] : null;

  const goToStep = (id: string) => {
    if (mode === 'counter') onCounterStepChange(id as CounterStepId);
    else onParcelStepChange(id as ParcelStepId);
  };

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#101815] flex flex-col">
      {/* Main Desktop Horizontal Grid with Left Rail */}
      <div className="flex flex-1 max-w-[1480px] w-full mx-auto px-3 sm:px-5 pt-3 pb-24 gap-4 lg:gap-5">
        {/* Left Floating Vertical Icon Rail */}
        <aside
          aria-label="Workspace navigation"
          className="hidden md:flex flex-col items-center justify-between self-start sticky top-4 bg-white border border-[#E2EAE5] rounded-[24px] py-3 px-2 shadow-[0_2px_12px_rgba(16,24,21,0.04)] gap-2 shrink-0"
        >
          <button
            type="button"
            title="VISTARO Home"
            aria-label="VISTARO Home"
            onClick={() => goToStep(mode === 'counter' ? 'design' : 'size')}
            className="w-10 h-10 rounded-xl bg-[#DCF2EB] text-[#00685A] flex items-center justify-center hover:bg-[#CBEADC] transition-colors cursor-pointer"
          >
            <QrCode size={20} strokeWidth={2.2} />
          </button>

          <div className="flex flex-col items-center gap-1.5 my-1">
            {mode !== 'library' &&
              steps.map((step) => {
                const isActive = step.id === activeId;
                const showDot = mode === 'counter' && step.id === 'details' && detailsNeedsAttention;
                return (
                  <button
                    key={step.id}
                    type="button"
                    title={step.label}
                    aria-label={step.label}
                    onClick={() => goToStep(step.id)}
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#00685A] text-white shadow-xs'
                        : 'text-[#394A43] hover:bg-[#EEF5F1]'
                    }`}
                  >
                    {step.icon}
                    {showDot && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F5A623] ring-2 ring-white" />
                    )}
                  </button>
                );
              })}
            <button
              type="button"
              title="My QRs"
              aria-label="My QRs"
              onClick={() => onModeChange('library')}
              className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                mode === 'library'
                  ? 'bg-[#00685A] text-white shadow-xs'
                  : 'text-[#394A43] hover:bg-[#EEF5F1]'
              }`}
            >
              <FolderHeart size={18} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-2 pt-1 border-t border-[#EDF3EF] w-full">
            {mode === 'counter' && (
              <button
                type="button"
                title="Reset draft"
                aria-label="Reset draft"
                onClick={onReset}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C6E67] hover:bg-[#F1F5F3] hover:text-[#101815] transition-colors cursor-pointer"
              >
                <RotateCcw size={17} />
              </button>
            )}

            {user ? (
              <button
                type="button"
                title={`Signed in as ${user.email || user.displayName} — click to sign out`}
                aria-label="Sign out"
                onClick={onSignOut}
                className="relative w-9 h-9 rounded-full overflow-hidden border border-[#DCE6E0] hover:border-[#00685A] transition-colors cursor-pointer group"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'Account'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-[#00685A] text-white text-xs font-bold flex items-center justify-center">
                    {(user.displayName || 'U')[0].toUpperCase()}
                  </div>
                )}
                <span className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <LogOut size={13} />
                </span>
              </button>
            ) : (
              <button
                type="button"
                title="Continue with Google"
                aria-label="Continue with Google"
                disabled={authLoading}
                onClick={onSignIn}
                className="w-9 h-9 rounded-full bg-white border border-[#DCE6E0] hover:border-[#00685A] flex items-center justify-center shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <GoogleBadgeIcon />
              </button>
            )}
          </div>
        </aside>

        {/* Center Header + Content + Right Preview Column */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {/* Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 px-1 pt-1">
            {/* Brand Wordmark */}
            <button
              type="button"
              onClick={() => goToStep(mode === 'counter' ? 'design' : 'size')}
              className="flex flex-col items-start text-left cursor-pointer shrink-0"
            >
              <span className="text-[20px] font-bold tracking-[-0.03em] leading-none text-[#101815] font-display">
                VISTARO
              </span>
              <span className="text-[10.5px] font-semibold text-[#00685A] leading-tight mt-0.5 tracking-tight">
                Scan. Connect. Expand.
              </span>
            </button>

            {/* Step Links */}
            {mode !== 'library' ? (
              <nav aria-label="Builder steps" className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
                {steps.map((step) => {
                  const isActive = step.id === activeId;
                  const showDot = mode === 'counter' && step.id === 'details' && detailsNeedsAttention;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => goToStep(step.id)}
                      className={`relative py-1.5 text-[13.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive ? 'text-[#101815] font-semibold' : 'text-[#4B5E56] font-medium hover:text-[#101815]'
                      }`}
                    >
                      {step.label}
                      {showDot && (
                        <span
                          className="absolute -top-0.5 -right-2 w-1.5 h-1.5 rounded-full bg-[#F5A623]"
                          title="Needs details"
                        />
                      )}
                      {isActive && (
                        <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#00685A]" />
                      )}
                    </button>
                  );
                })}
              </nav>
            ) : (
              <div className="text-[13.5px] font-semibold text-[#101815]">
                Saved QR Library
              </div>
            )}

            {/* Product Mode Switcher */}
            <div className="flex items-center bg-white border border-[#DCE6E0] rounded-full p-1 shadow-[0_1px_3px_rgba(16,24,21,0.04)] shrink-0">
              <button
                type="button"
                onClick={() => onModeChange('counter')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  mode === 'counter'
                    ? 'bg-[#00685A] text-white'
                    : 'text-[#394A43] hover:text-[#101815]'
                }`}
              >
                <Smartphone size={14} />
                <span>Counter stand</span>
              </button>
              <button
                type="button"
                onClick={() => onModeChange('parcel')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  mode === 'parcel'
                    ? 'bg-[#00685A] text-white'
                    : 'text-[#394A43] hover:text-[#101815]'
                }`}
              >
                <Package size={14} />
                <span>Parcel labels</span>
                <span className="px-1.5 py-0.5 rounded bg-[#FEF0A4] text-[#5C4300] text-[10px] font-bold leading-none">
                  New
                </span>
              </button>
              <button
                type="button"
                onClick={() => onModeChange('library')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  mode === 'library'
                    ? 'bg-[#00685A] text-white'
                    : 'text-[#394A43] hover:text-[#101815]'
                }`}
              >
                <FolderHeart size={14} />
                <span>My QRs</span>
                {savedQrCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                      mode === 'library' ? 'bg-white/25 text-white' : 'bg-[#EAF6F1] text-[#00685A]'
                    }`}
                  >
                    {savedQrCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Main 2-Column Workspace */}
          <div className="flex flex-col xl:flex-row items-start gap-5 flex-1">
            {/* Main Step Column */}
            <main className="flex-1 min-w-0 w-full flex flex-col gap-3">
              {children}

              {/* Quiet Privacy / Persistence Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-[11.5px] text-[#5C6E67]">
                <span>
                  {mode === 'counter'
                    ? 'Made in your browser. Your details, logo and WiFi password stay private on this device until you publish.'
                    : mode === 'library'
                      ? 'Your saved QR codes are kept here so you can preview, scan-test, edit, or delete them anytime.'
                      : 'Each label works once. Codes are kept with your shop, so a label cannot be used twice.'}
                  {saveStatus === 'saving' && ' · Saving...'}
                  {saveStatus === 'saved' && ' · Synced to cloud'}
                </span>
                <span className="font-semibold text-[#00685A] whitespace-nowrap">
                  VISTARO · Scan. Connect. Expand.
                </span>
              </div>
            </main>

            {/* Right Sticky Live Preview Column */}
            {mode !== 'library' && previewColumn && (
              <aside className="w-full xl:w-[340px] shrink-0 xl:sticky xl:top-4 flex flex-col gap-3.5">
                {previewColumn}
              </aside>
            )}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Navigation Pill Bar (clear padding below content so it never overlaps) */}
      {mode !== 'library' && (
      <div className="fixed bottom-4 left-0 right-0 z-30 pointer-events-none px-4">
        <div className="max-w-[1480px] mx-auto flex xl:pr-[360px] md:pl-[74px]">
          <div className="vistaro-float pointer-events-auto w-full rounded-full px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevStepObj}
              onClick={() => prevStepObj && goToStep(prevStepObj.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DCE6E0] bg-white text-[13px] font-semibold text-[#2C3E37] hover:bg-[#F4F9F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft size={15} />
              <span>{prevStepObj ? prevStepObj.label : 'Back'}</span>
            </button>

            <div className="hidden sm:flex flex-col items-center gap-1 min-w-0">
              <div className="flex items-center gap-1.5">
                {steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to ${s.label}`}
                    onClick={() => goToStep(s.id)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === currentIdx
                        ? 'w-6 bg-[#00685A]'
                        : idx < currentIdx
                          ? 'w-1.5 bg-[#00685A]/60'
                          : 'w-1.5 bg-[#D3DDD7]'
                    }`}
                  />
                ))}
              </div>
              <div className="text-[11.5px] font-mono text-[#5C6E67] whitespace-nowrap tabular-nums">
                Step {currentIdx + 1} of {steps.length} · {currentStepObj.footerLabel} · ← → to move
              </div>
            </div>

            {nextStepObj ? (
              <button
                type="button"
                onClick={() => goToStep(nextStepObj.id)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Next: {nextStepObj.label}</span>
                <ChevronRight size={15} />
              </button>
            ) : (
              <div className="px-4 py-2 rounded-full bg-[#E6F4EE] text-[#00685A] text-[13px] font-semibold whitespace-nowrap shrink-0">
                {mode === 'counter' ? 'Download on the right →' : 'Make labels on the right →'}
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
