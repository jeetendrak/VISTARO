/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CheckCircle2, AlertTriangle, Copy, ExternalLink, X } from 'lucide-react';
import {
  AppMode,
  BrandDetails,
  CounterBlocksState,
  CounterStandState,
  CounterStepId,
  DestinationDetails,
  DestinationType,
  LabelBatchRecord,
  ParcelState,
  ParcelStepId,
  SavedQrRecord,
  StandTemplate,
} from './types/vistaro';
import { PARCEL_SIZES, DESTINATIONS } from './data/destinations';
import { getTemplateById, getTemplatesForDestination } from './data/templates';
import { getThemeById } from './data/themes';
import { buildQrValidation } from './lib/qrPayload';
import { FIREBASE_PROJECT_ID, testFirestoreConnection } from './firebase/client';
import { signInWithGoogle, signOutUser, subscribeToAuth } from './firebase/auth';
import { getFriendlyAuthError, isUnauthorizedDomainError } from './firebase/errors';
import {
  deleteCounterProject,
  getShopIdForUser,
  listCounterProjects,
  saveCounterProject,
  saveShopAndPublicHub,
} from './firebase/services';
import { AppShell } from './components/layout/AppShell';
import { CounterPreviewPanel } from './features/counter-stand/CounterPreviewPanel';
import { StepDesign } from './features/counter-stand/steps/StepDesign';
import { StepBrand } from './features/counter-stand/steps/StepBrand';
import { StepDetails } from './features/counter-stand/steps/StepDetails';
import { StepLook } from './features/counter-stand/steps/StepLook';
import { StepWords } from './features/counter-stand/steps/StepWords';
import { StepPrint } from './features/counter-stand/steps/StepPrint';
import { ParcelPreviewPanel } from './features/parcel-labels/ParcelPreviewPanel';
import { ParcelStepSize } from './features/parcel-labels/steps/ParcelStepSize';
import { ParcelStepDesign } from './features/parcel-labels/steps/ParcelStepDesign';
import { ParcelStepText } from './features/parcel-labels/steps/ParcelStepText';
import { ParcelStepOffer } from './features/parcel-labels/steps/ParcelStepOffer';
import { ParcelStepPrint } from './features/parcel-labels/steps/ParcelStepPrint';
import { MyQrsPage } from './features/library/MyQrsPage';
import { RedemptionPage } from './features/redemption/RedemptionPage';
import { PublicShopPage } from './features/smart-hub/PublicShopPage';

const COUNTER_STORAGE_KEY = 'vistaro_counter_draft_v1';
const PARCEL_STORAGE_KEY = 'vistaro_parcel_draft_v1';
const SAVED_QRS_STORAGE_KEY = 'vistaro_saved_qrs_v1';

const COUNTER_STEP_ORDER: CounterStepId[] = ['design', 'brand', 'details', 'look', 'words', 'print'];
const PARCEL_STEP_ORDER: ParcelStepId[] = ['size', 'design', 'text', 'offer', 'print'];

function createDefaultCounterState(): CounterStandState {
  const initialTemplate = getTemplateById('smart-stamp-card');
  return {
    destination: 'smart',
    category: 'all',
    styleFilter: 'all',
    templateId: initialTemplate.id,
    themeId: initialTemplate.defaultThemeId || 'clean-white',
    qrPattern: 'square',
    qrCenter: 'none',
    qrInkMode: 'auto',
    qrFrame: 'auto',
    brand: {
      businessName: '',
      tagline: '',
      logoDataUrl: null,
      instagram: '',
      phone: '',
      website: '',
      email: '',
      facebook: '',
      address: '',
    },
    destDetails: {
      upiId: '',
      upiPayeeName: '',
      upiAmount: '',
      upiNote: '',
      reviewUrl: '',
      instagramHandle: '',
      mapsUrl: '',
      whatsappPhone: '',
      whatsappMessage: 'Hi! I scanned your QR code.',
      wifiSsid: '',
      wifiPassword: '',
      wifiSecurity: 'WPA',
      wifiHidden: false,
      websiteUrl: '',
      smartStampEnabled: true,
      smartStampGoal: 6,
      smartStampReward: 'Free coffee on your 6th visit!',
    },
    blocks: {
      showBrand: true,
      showRating: true,
      showShortLink: true,
      showContacts: true,
      showNfc: true,
    },
    headline: initialTemplate.defaultHeadline,
    subtext: initialTemplate.defaultSubtext,
    footer: initialTemplate.defaultFooter,
    labelText: initialTemplate.defaultLabel,
    printUnit: 'in',
    elementOffsets: {},
  };
}

function createDefaultParcelState(): ParcelState {
  return {
    sizeId: '10_per_sheet',
    customWidthMm: 80,
    customHeightMm: 50,
    thermalDpi: 203,
    colorMode: 'color',
    colorId: 'teal',
    layoutMode: 'full',
    showLogo: true,
    showShopName: true,
    showCodeUnderQr: true,
    showLabelNumber: false,
    roundedQr: true,
    showThankYou: true,
    thankYouText: 'Thank you!',
    showOfferLine: true,
    offerLinePreset: 'From my coupon',
    customOfferLine: '',
    giveCoupon: true,
    couponPreset: '10% off your next order',
    couponText: '10% off your next order',
    validDays: 30,
    giveStamp: true,
    whatsappReorder: '',
    previewMode: 'one',
    batchQuantity: 10,
  };
}

function loadDraft<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<T>;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F9F6] flex items-center justify-center p-6">
          <div className="vistaro-card rounded-[24px] p-8 max-w-md w-full text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FEF0A4] text-[#5C4300] flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <h1 className="text-[20px] font-bold text-[#101815]">Something went wrong</h1>
            <p className="text-[13px] text-[#5C6E67]">
              We ran into an unexpected display error. Your draft is saved locally in your browser.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-[#00685A] hover:bg-[#005449] text-white text-[13px] font-semibold cursor-pointer"
            >
              Reload VISTARO
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function parseRoute(pathname: string):
  | { type: 'builder'; mode: AppMode }
  | { type: 'redeem'; token: string }
  | { type: 'shop'; shopId: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/r/')) {
    const token = decodeURIComponent(clean.slice(3)).trim();
    if (token) return { type: 'redeem', token };
  }
  if (clean.startsWith('/s/')) {
    const shopId = decodeURIComponent(clean.slice(3)).trim();
    if (shopId) return { type: 'shop', shopId };
  }
  if (clean === '/parcel') {
    return { type: 'builder', mode: 'parcel' };
  }
  if (clean === '/my-qrs') {
    return { type: 'builder', mode: 'library' };
  }
  return { type: 'builder', mode: 'counter' };
}

function VistaroApp() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const route = useMemo(() => parseRoute(pathname), [pathname]);

  const [counterStep, setCounterStep] = useState<CounterStepId>('design');
  const [parcelStep, setParcelStep] = useState<ParcelStepId>('size');

  const [counterState, setCounterState] = useState<CounterStandState>(() => {
    const defaults = createDefaultCounterState();
    const loaded = loadDraft<CounterStandState>(COUNTER_STORAGE_KEY, defaults);
    return {
      ...defaults,
      ...loaded,
      brand: { ...defaults.brand, ...(loaded.brand || {}) },
      destDetails: { ...defaults.destDetails, ...(loaded.destDetails || {}) },
      blocks: { ...defaults.blocks, ...(loaded.blocks || {}) },
      elementOffsets: { ...(loaded.elementOffsets || {}) },
    };
  });

  const [parcelState, setParcelState] = useState<ParcelState>(() =>
    loadDraft<ParcelState>(PARCEL_STORAGE_KEY, createDefaultParcelState()),
  );

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [publishedShopId, setPublishedShopId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'local'>('local');
  const [recentBatch, setRecentBatch] = useState<LabelBatchRecord | null>(null);
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' } | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [unauthorizedHost, setUnauthorizedHost] = useState<string | null>(null);
  const [localSavedQrs, setLocalSavedQrs] = useState<SavedQrRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_QRS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as SavedQrRecord[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [cloudSavedQrs, setCloudSavedQrs] = useState<SavedQrRecord[]>([]);
  const [activeSavedQrId, setActiveSavedQrId] = useState<string | null>(null);
  const [savingQr, setSavingQr] = useState(false);

  const savedQrs = useMemo(() => {
    const byId = new Map<string, SavedQrRecord>();
    for (const loc of localSavedQrs) byId.set(loc.id, loc);
    for (const cld of cloudSavedQrs) {
      const existingLocal = byId.get(cld.id);
      byId.set(cld.id, {
        ...cld,
        state: {
          ...cld.state,
          brand: {
            ...cld.state.brand,
            logoDataUrl: existingLocal?.state.brand.logoDataUrl ?? cld.state.brand.logoDataUrl,
          },
          destDetails: {
            ...cld.state.destDetails,
            wifiPassword: existingLocal?.state.destDetails.wifiPassword ?? cld.state.destDetails.wifiPassword,
          },
        },
      });
    }
    return Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  }, [localSavedQrs, cloudSavedQrs]);

  const activeSavedQrTitle = useMemo(
    () => savedQrs.find((r) => r.id === activeSavedQrId)?.title || null,
    [savedQrs, activeSavedQrId],
  );

  const showToast = useCallback((msg: string, variant?: 'success' | 'error') => {
    const looksLikeError =
      variant === 'error' ||
      /could not|failed|error|not authorized|blocked|cancelled/i.test(msg);
    setToast({ message: msg, variant: variant ?? (looksLikeError ? 'error' : 'success') });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), toast.variant === 'error' ? 6000 : 4000);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Listen to browser navigation
  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Firebase boot check & Auth state subscription
  useEffect(() => {
    void testFirestoreConnection();
    const unsub = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        setPublishedShopId(getShopIdForUser(nextUser));
        setSaveStatus('saved');
        listCounterProjects(nextUser)
          .then((items) => setCloudSavedQrs(items))
          .catch(() => {
            // Keep local saved QRs visible even if offline
          });
      } else {
        setPublishedShopId(null);
        setCloudSavedQrs([]);
        setSaveStatus('local');
      }
    });
    return () => unsub();
  }, []);

  // Persist local saved QRs mirror
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_QRS_STORAGE_KEY, JSON.stringify(localSavedQrs));
    } catch {
      // Ignore quota errors
    }
  }, [localSavedQrs]);

  // Debounced localStorage draft persistence
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        window.localStorage.setItem(COUNTER_STORAGE_KEY, JSON.stringify(counterState));
      } catch {
        // Ignore storage quota errors (e.g. very large logo data URL)
      }
    }, 350);
    return () => window.clearTimeout(id);
  }, [counterState]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        window.localStorage.setItem(PARCEL_STORAGE_KEY, JSON.stringify(parcelState));
      } catch {
        // Ignore storage quota errors
      }
    }, 350);
    return () => window.clearTimeout(id);
  }, [parcelState]);

  // Keyboard ArrowLeft / ArrowRight step navigation
  useEffect(() => {
    if (route.type !== 'builder') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      if (route.mode === 'counter') {
        const idx = COUNTER_STEP_ORDER.indexOf(counterStep);
        const nextIdx = Math.min(COUNTER_STEP_ORDER.length - 1, Math.max(0, idx + delta));
        if (nextIdx !== idx) setCounterStep(COUNTER_STEP_ORDER[nextIdx]);
      } else {
        const idx = PARCEL_STEP_ORDER.indexOf(parcelStep);
        const nextIdx = Math.min(PARCEL_STEP_ORDER.length - 1, Math.max(0, idx + delta));
        if (nextIdx !== idx) setParcelStep(PARCEL_STEP_ORDER[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [route, counterStep, parcelStep]);

  const handleSignIn = useCallback(async () => {
    setAuthLoading(true);
    try {
      const signedIn = await signInWithGoogle();
      setUnauthorizedHost(null);
      setPublishedShopId(getShopIdForUser(signedIn));
      showToast(`Signed in as ${signedIn.displayName || signedIn.email}.`, 'success');
    } catch (err) {
      if (isUnauthorizedDomainError(err) && typeof window !== 'undefined') {
        setUnauthorizedHost(window.location.hostname);
      }
      showToast(getFriendlyAuthError(err), 'error');
    } finally {
      setAuthLoading(false);
    }
  }, [showToast]);

  const handleSignOut = useCallback(async () => {
    setAuthLoading(true);
    try {
      await signOutUser();
      setRecentBatch(null);
      showToast('Signed out.');
    } catch {
      showToast('Could not sign out. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  }, [showToast]);

  const handlePublishHub = useCallback(async () => {
    if (!user) {
      await handleSignIn();
      return;
    }
    setSaveStatus('saving');
    try {
      const shopId = await saveShopAndPublicHub(user, counterState);
      setPublishedShopId(shopId);
      setSaveStatus('saved');
      const items = await listCounterProjects(user).catch(() => null);
      if (items) setCloudSavedQrs(items);
      showToast('Your Smart QR shop page is live and saved.');
    } catch {
      setSaveStatus('local');
      showToast('Could not save your shop page. Please try again.');
    }
  }, [user, counterState, handleSignIn, showToast]);

  const handleSaveQr = useCallback(
    async (saveAsNew = false) => {
      setSavingQr(true);
      try {
        const destMeta = DESTINATIONS.find((d) => d.id === counterState.destination);
        const baseName = counterState.brand.businessName.trim() || counterState.headline.trim() || 'My QR';
        const title = `${baseName} · ${destMeta?.label || counterState.destination}`.slice(0, 100);
        const targetId =
          !saveAsNew && activeSavedQrId
            ? activeSavedQrId
            : `qr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const nowMs = Date.now();
        const targetShopId = user ? getShopIdForUser(user) : publishedShopId || undefined;
        const publicUrl =
          counterState.destination === 'smart' && targetShopId
            ? `${window.location.origin}/s/${targetShopId}`
            : undefined;

        const localRecord: SavedQrRecord = {
          id: targetId,
          title,
          destination: counterState.destination,
          templateId: counterState.templateId,
          themeId: counterState.themeId,
          shopId: targetShopId,
          publicUrl,
          source: user ? 'cloud' : 'local',
          updatedAtMs: nowMs,
          state: counterState,
        };

        setLocalSavedQrs((prev) => [localRecord, ...prev.filter((r) => r.id !== targetId)]);
        setActiveSavedQrId(targetId);

        if (user) {
          if (counterState.destination === 'smart') {
            const shopId = await saveShopAndPublicHub(user, counterState);
            setPublishedShopId(shopId);
          }
          await saveCounterProject(user, targetId, title, counterState, publicUrl);
          const refreshed = await listCounterProjects(user).catch(() => null);
          if (refreshed) setCloudSavedQrs(refreshed);
          showToast(saveAsNew ? 'Saved a new QR to your cloud library.' : 'QR saved to My QRs (synced to cloud).', 'success');
        } else {
          showToast(saveAsNew ? 'Saved as a new QR on this browser.' : 'QR saved to My QRs on this browser.', 'success');
        }
      } catch {
        showToast('Saved locally, but could not sync to cloud right now.', 'error');
      } finally {
        setSavingQr(false);
      }
    },
    [counterState, activeSavedQrId, user, publishedShopId, showToast],
  );

  const handleEditSavedQr = useCallback(
    (record: SavedQrRecord) => {
      const defaults = createDefaultCounterState();
      setCounterState({
        ...defaults,
        ...record.state,
        brand: { ...defaults.brand, ...record.state.brand },
        destDetails: { ...defaults.destDetails, ...record.state.destDetails },
        blocks: { ...defaults.blocks, ...record.state.blocks },
        elementOffsets: { ...(record.state.elementOffsets || {}) },
      });
      setActiveSavedQrId(record.id);
      setCounterStep('details');
      navigate('/');
      showToast(`Loaded "${record.title}" for editing.`, 'success');
    },
    [navigate, showToast],
  );

  const handleDeleteSavedQr = useCallback(
    async (record: SavedQrRecord) => {
      setLocalSavedQrs((prev) => prev.filter((r) => r.id !== record.id));
      setCloudSavedQrs((prev) => prev.filter((r) => r.id !== record.id));
      if (activeSavedQrId === record.id) setActiveSavedQrId(null);
      if (user && record.source === 'cloud') {
        try {
          await deleteCounterProject(user, record.id);
          showToast(`Deleted "${record.title}".`, 'success');
        } catch {
          showToast('Removed locally, but could not delete from cloud.', 'error');
        }
      } else {
        showToast(`Deleted "${record.title}".`, 'success');
      }
    },
    [user, activeSavedQrId, showToast],
  );

  const handleCreateNewQr = useCallback(() => {
    setCounterState(createDefaultCounterState());
    setActiveSavedQrId(null);
    setCounterStep('design');
    navigate('/');
  }, [navigate]);

  const updateCounter = useCallback((patch: Partial<CounterStandState>) => {
    setCounterState((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateBrand = useCallback((patch: Partial<BrandDetails>) => {
    setCounterState((prev) => ({
      ...prev,
      brand: { ...prev.brand, ...patch },
    }));
  }, []);

  const updateDestDetails = useCallback((patch: Partial<DestinationDetails>) => {
    setCounterState((prev) => {
      const nextDetails = { ...prev.destDetails, ...patch };
      const nextBrand = { ...prev.brand };
      let nextFooter = prev.footer;
      // Automatically keep contact rows & footer synced when QR destination fields are edited
      if (typeof patch.instagramHandle === 'string') {
        const cleanNext = patch.instagramHandle.trim().replace(/^@/, '');
        const formattedNext = cleanNext ? `@${cleanNext}` : '';
        const prevClean = prev.destDetails.instagramHandle.trim().replace(/^@/, '');
        const prevFormatted = prevClean ? `@${prevClean}` : '';
        if (!prev.brand.instagram || prev.brand.instagram === prev.destDetails.instagramHandle) {
          nextBrand.instagram = patch.instagramHandle;
        }
        const tpl = getTemplateById(prev.templateId);
        const footerMatchesOldHandle =
          prev.footer.trim() === '' ||
          prev.footer.trim().toLowerCase() === '@yourshop' ||
          prev.footer.trim() === prevFormatted ||
          (tpl.defaultFooter.trim().toLowerCase() === '@yourshop' && prev.footer === tpl.defaultFooter);
        if (prev.destination === 'instagram' && formattedNext && footerMatchesOldHandle) {
          nextFooter = formattedNext;
        }
      }
      if (typeof patch.whatsappPhone === 'string' && (!prev.brand.phone || prev.brand.phone === prev.destDetails.whatsappPhone)) {
        nextBrand.phone = patch.whatsappPhone;
      }
      if (typeof patch.websiteUrl === 'string' && (!prev.brand.website || prev.brand.website === prev.destDetails.websiteUrl)) {
        nextBrand.website = patch.websiteUrl;
      }
      return { ...prev, destDetails: nextDetails, brand: nextBrand, footer: nextFooter };
    });
  }, []);

  const updateBlocks = useCallback((patch: Partial<CounterBlocksState>) => {
    setCounterState((prev) => ({
      ...prev,
      blocks: { ...prev.blocks, ...patch },
    }));
  }, []);

  const handleSelectDestination = useCallback((dest: DestinationType) => {
    setCounterState((prev) => {
      const available = getTemplatesForDestination(dest);
      const keepCurrent = available.some((t) => t.id === prev.templateId);
      const nextTemplate = keepCurrent ? getTemplateById(prev.templateId) : available[0];
      const destMeta = DESTINATIONS.find((d) => d.id === dest);
      const cleanIg = prev.destDetails.instagramHandle.trim().replace(/^@/, '');
      const syncedFooter =
        dest === 'instagram' && cleanIg && nextTemplate.defaultFooter.trim().toLowerCase() === '@yourshop'
          ? `@${cleanIg}`
          : nextTemplate.defaultFooter;
      return {
        ...prev,
        destination: dest,
        templateId: nextTemplate.id,
        themeId: keepCurrent ? prev.themeId : nextTemplate.defaultThemeId,
        headline: keepCurrent ? prev.headline : nextTemplate.defaultHeadline,
        subtext: keepCurrent ? prev.subtext : nextTemplate.defaultSubtext,
        footer: keepCurrent ? prev.footer : syncedFooter,
        labelText: keepCurrent ? prev.labelText : (nextTemplate.defaultLabel || destMeta?.defaultLabelText || 'Scan us'),
        elementOffsets: keepCurrent ? prev.elementOffsets : {},
      };
    });
  }, []);

  const handleSelectTemplate = useCallback((template: StandTemplate) => {
    setCounterState((prev) => {
      const cleanIg = prev.destDetails.instagramHandle.trim().replace(/^@/, '');
      const syncedFooter =
        prev.destination === 'instagram' && cleanIg && template.defaultFooter.trim().toLowerCase() === '@yourshop'
          ? `@${cleanIg}`
          : template.defaultFooter;
      return {
        ...prev,
        templateId: template.id,
        themeId: template.defaultThemeId || prev.themeId,
        headline: template.defaultHeadline,
        subtext: template.defaultSubtext,
        footer: syncedFooter,
        labelText: template.defaultLabel,
        elementOffsets: {},
      };
    });
  }, []);

  const updateParcel = useCallback((patch: Partial<ParcelState>) => {
    setParcelState((prev) => ({ ...prev, ...patch }));
  }, []);

  const confirmReset = useCallback(() => {
    const freshCounter = createDefaultCounterState();
    setCounterState(freshCounter);
    setCounterStep('design');
    try {
      window.localStorage.removeItem(COUNTER_STORAGE_KEY);
    } catch {
      // ignore
    }
    setShowResetModal(false);
    showToast('Counter stand draft reset.');
  }, [showToast]);

  const activeTemplate = useMemo(
    () => getTemplateById(counterState.templateId),
    [counterState.templateId],
  );
  const activeTheme = useMemo(
    () => getThemeById(counterState.themeId),
    [counterState.themeId],
  );
  const activeParcelSize = useMemo(
    () => PARCEL_SIZES.find((s) => s.id === parcelState.sizeId) || PARCEL_SIZES[0],
    [parcelState.sizeId],
  );

  const qrValidation = useMemo(
    () =>
      buildQrValidation(
        counterState.destination,
        counterState.destDetails,
        counterState.brand.businessName,
        publishedShopId,
        window.location.origin,
      ),
    [counterState.destination, counterState.destDetails, counterState.brand.businessName, publishedShopId],
  );

  // Public Redemption Page (/r/:token)
  if (route.type === 'redeem') {
    return (
      <>
        <RedemptionPage
          rawToken={route.token}
          user={user}
          onSignIn={handleSignIn}
          onBackHome={() => navigate('/parcel')}
        />
        <UnauthorizedDomainModal
          host={unauthorizedHost}
          projectId={FIREBASE_PROJECT_ID}
          onClose={() => setUnauthorizedHost(null)}
          onCopy={(h) => {
            void navigator.clipboard?.writeText(h);
            showToast('Copied domain to clipboard.', 'success');
          }}
        />
        <ToastBanner toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  // Public Smart QR Hub (/s/:shopId)
  if (route.type === 'shop') {
    return (
      <>
        <PublicShopPage
          shopId={route.shopId}
          onBackHome={() => navigate('/')}
        />
        <ToastBanner toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  const mode = route.mode;

  const previewColumn =
    mode === 'counter' ? (
      <CounterPreviewPanel
        state={counterState}
        template={activeTemplate}
        theme={activeTheme}
        qrValidation={qrValidation}
        activeSavedQrId={activeSavedQrId}
        activeSavedQrTitle={activeSavedQrTitle}
        savingQr={savingQr}
        onSaveQr={handleSaveQr}
        onUpdate={updateCounter}
        onGoToStep={(step) => setCounterStep(step)}
        onToast={showToast}
      />
    ) : mode === 'parcel' ? (
      <ParcelPreviewPanel
        parcel={parcelState}
        sizeSpec={activeParcelSize}
        businessName={counterState.brand.businessName}
        logoDataUrl={counterState.brand.logoDataUrl}
        user={user}
        recentBatch={recentBatch}
        onBatchCreated={(batch) => setRecentBatch(batch)}
        onUpdate={updateParcel}
        onSignIn={handleSignIn}
        onToast={showToast}
      />
    ) : null;

  return (
    <>
      <AppShell
        mode={mode}
        onModeChange={(nextMode) =>
          navigate(nextMode === 'parcel' ? '/parcel' : nextMode === 'library' ? '/my-qrs' : '/')
        }
        counterStep={counterStep}
        onCounterStepChange={setCounterStep}
        parcelStep={parcelStep}
        onParcelStepChange={setParcelStep}
        detailsNeedsAttention={!qrValidation.ready}
        onReset={() => setShowResetModal(true)}
        user={user}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        authLoading={authLoading}
        saveStatus={saveStatus}
        savedQrCount={savedQrs.length}
        previewColumn={previewColumn}
      >
        {mode === 'library' ? (
          <MyQrsPage
            records={savedQrs}
            activeId={activeSavedQrId}
            user={user}
            shopId={publishedShopId}
            onEdit={handleEditSavedQr}
            onDelete={handleDeleteSavedQr}
            onCreateNew={handleCreateNewQr}
            onSignIn={handleSignIn}
            onOpenShop={(sid) => navigate(`/s/${sid}`)}
            onToast={showToast}
          />
        ) : mode === 'counter' ? (
          <>
            {counterStep === 'design' && (
              <StepDesign
                state={counterState}
                qrPayload={qrValidation.payload}
                isSample={qrValidation.isSample}
                onSelectDestination={handleSelectDestination}
                onSelectCategory={(category) => updateCounter({ category })}
                onSelectStyle={(styleFilter) => updateCounter({ styleFilter })}
                onSelectTemplate={handleSelectTemplate}
              />
            )}
            {counterStep === 'brand' && (
              <StepBrand brand={counterState.brand} onChange={updateBrand} />
            )}
            {counterStep === 'details' && (
              <StepDetails
                state={counterState}
                theme={activeTheme}
                qrValidation={qrValidation}
                user={user}
                shopId={publishedShopId}
                onSignIn={handleSignIn}
                onPublishHub={handlePublishHub}
                onChangeDetails={updateDestDetails}
                onChangeBrand={updateBrand}
                onToast={showToast}
              />
            )}
            {counterStep === 'look' && (
              <StepLook state={counterState} onUpdate={updateCounter} />
            )}
            {counterStep === 'words' && (
              <StepWords
                state={counterState}
                template={activeTemplate}
                onUpdate={updateCounter}
                onUpdateBlocks={updateBlocks}
              />
            )}
            {counterStep === 'print' && (
              <StepPrint
                state={counterState}
                template={activeTemplate}
                theme={activeTheme}
                qrValidation={qrValidation}
                onUpdate={updateCounter}
                onGoToDetails={() => setCounterStep('details')}
                onSwitchToParcel={() => navigate('/parcel')}
                onToast={showToast}
              />
            )}
          </>
        ) : (
          <>
            {parcelStep === 'size' && (
              <ParcelStepSize
                parcel={parcelState}
                sizeSpec={activeParcelSize}
                onUpdate={updateParcel}
              />
            )}
            {parcelStep === 'design' && (
              <ParcelStepDesign parcel={parcelState} onUpdate={updateParcel} />
            )}
            {parcelStep === 'text' && (
              <ParcelStepText parcel={parcelState} onUpdate={updateParcel} />
            )}
            {parcelStep === 'offer' && (
              <ParcelStepOffer parcel={parcelState} onUpdate={updateParcel} />
            )}
            {parcelStep === 'print' && (
              <ParcelStepPrint
                parcel={parcelState}
                sizeSpec={activeParcelSize}
                onJumpToStep={setParcelStep}
                onToast={showToast}
              />
            )}
          </>
        )}
      </AppShell>

      {/* In-app Reset Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-white border border-[#E2EAE5] rounded-[24px] p-6 max-w-sm w-full shadow-xl flex flex-col gap-4">
            <h2 id="reset-dialog-title" className="text-[18px] font-bold text-[#101815]">
              Reset counter stand draft?
            </h2>
            <p className="text-[13px] text-[#5C6E67] leading-relaxed">
              This clears your current brand, destination details, and copy back to defaults on this browser. Your saved Smart QR page in the cloud stays intact.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 rounded-full border border-[#DCE6E0] text-[13px] font-semibold text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmReset}
                className="px-4 py-2 rounded-full bg-[#B42318] hover:bg-[#912018] text-white text-[13px] font-semibold cursor-pointer"
              >
                Reset draft
              </button>
            </div>
          </div>
        </div>
      )}

      <UnauthorizedDomainModal
        host={unauthorizedHost}
        projectId={FIREBASE_PROJECT_ID}
        onClose={() => setUnauthorizedHost(null)}
        onCopy={(h) => {
          void navigator.clipboard?.writeText(h);
          showToast('Copied domain to clipboard.', 'success');
        }}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </>
  );
}

const UnauthorizedDomainModal: React.FC<{
  host: string | null;
  projectId: string;
  onClose: () => void;
  onCopy: (host: string) => void;
}> = ({ host, projectId, onClose, onCopy }) => {
  if (!host) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#101815]/45 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-[22px] max-w-md w-full p-6 shadow-xl border border-[#DCE6E0]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[#B45309]">
            <AlertTriangle size={20} className="shrink-0" />
            <h3 className="text-[17px] font-bold text-[#101815]">Authorize this domain for Google Sign-In</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-[#5C6E67] hover:text-[#101815] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-[13px] text-[#5C6E67] mt-2.5 leading-relaxed">
          Firebase project <strong className="text-[#101815]">{projectId}</strong> has not allowed this app domain yet. Add it under{' '}
          <strong className="text-[#101815]">Authentication → Settings → Authorized domains</strong>, then try signing in again.
        </p>
        <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#DCE6E0] bg-[#F7FBF9] px-3 py-2">
          <code className="text-[11.5px] font-mono text-[#101815] break-all flex-1">{host}</code>
          <button
            type="button"
            onClick={() => onCopy(host)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#00685A] text-white text-[11.5px] font-semibold hover:bg-[#005549] shrink-0 cursor-pointer"
          >
            <Copy size={12} /> Copy
          </button>
        </div>
        <div className="flex items-center justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-[#DCE6E0] text-[13px] font-semibold text-[#1E2E28] hover:bg-[#F7FBF9] cursor-pointer"
          >
            Close
          </button>
          <a
            href={`https://console.firebase.google.com/project/${projectId}/authentication/settings`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00685A] hover:bg-[#005549] text-white text-[13px] font-semibold"
          >
            Open Firebase Settings <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};

const ToastBanner: React.FC<{
  toast: { message: string; variant: 'success' | 'error' } | null;
  onClose: () => void;
}> = ({ toast, onClose }) => {
  if (!toast) return null;
  const isError = toast.variant === 'error';
  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm animate-in fade-in slide-in-from-top-2 duration-200">
      <div
        className={`rounded-2xl px-4 py-3 shadow-lg flex items-center gap-2.5 text-[13px] font-medium ${
          isError ? 'bg-[#2A1715] text-white border border-[#F97316]/40' : 'bg-[#101815] text-white'
        }`}
      >
        {isError ? (
          <AlertTriangle size={16} className="text-[#FBBF24] shrink-0" />
        ) : (
          <CheckCircle2 size={16} className="text-[#45D1AE] shrink-0" />
        )}
        <span className="leading-snug flex-1">{toast.message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="text-white/60 hover:text-white cursor-pointer"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppErrorBoundary>
      <VistaroApp />
    </AppErrorBoundary>
  );
}
