import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  where,
  limit,
  runTransaction,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from './client';
import { handleFirestoreError, OperationType } from './errors';
import type {
  CounterStandState,
  GeneratedLabelItem,
  LabelBatchRecord,
  ParcelState,
  PublicRedemptionDoc,
  PublicShopDoc,
  SavedQrRecord,
  StandLayoutOffsets,
} from '../types/vistaro';
import { getParcelColor, getThemeById } from '../data/themes';
import { generateDisplayCode, generateOpaqueToken, sanitizeUrl, sha256Hex } from '../lib/qrPayload';

export function getShopIdForUser(user: User): string {
  return `shop-${user.uid.slice(0, 12)}`;
}

export async function saveShopAndPublicHub(
  user: User,
  state: CounterStandState,
): Promise<string> {
  const shopId = getShopIdForUser(user);
  const theme = getThemeById(state.themeId);
  const safeBusinessName = (state.brand.businessName.trim() || user.displayName || 'Your Shop').slice(0, 120);

  const shopRef = doc(db, 'users', user.uid, 'shops', shopId);
  const publicRef = doc(db, 'publicShops', shopId);
  const projectRef = doc(db, 'users', user.uid, 'shops', shopId, 'counterProjects', 'default');

  try {
    const existingShop = await getDoc(shopRef);
    const createdAtValue = existingShop.exists() ? existingShop.data().createdAt : serverTimestamp();

    await setDoc(shopRef, {
      ownerId: user.uid,
      shopId,
      businessName: safeBusinessName,
      tagline: state.brand.tagline.trim().slice(0, 180),
      instagram: (state.brand.instagram || state.destDetails.instagramHandle).trim().slice(0, 120),
      phone: (state.brand.phone || state.destDetails.whatsappPhone).trim().slice(0, 40),
      website: sanitizeUrl(state.brand.website || state.destDetails.websiteUrl).slice(0, 250),
      email: state.brand.email.trim().slice(0, 180),
      facebook: state.brand.facebook.trim().slice(0, 160),
      address: state.brand.address.trim().slice(0, 260),
      googleReviewUrl: sanitizeUrl(state.destDetails.reviewUrl).slice(0, 400),
      googleMapsUrl: sanitizeUrl(state.destDetails.mapsUrl).slice(0, 400),
      stampEnabled: state.destDetails.smartStampEnabled,
      stampGoal: Math.min(20, Math.max(1, Number(state.destDetails.smartStampGoal) || 6)),
      stampRewardText: state.destDetails.smartStampReward.trim().slice(0, 140),
      createdAt: createdAtValue,
      updatedAt: serverTimestamp(),
    });

    await setDoc(publicRef, {
      ownerId: user.uid,
      shopId,
      businessName: safeBusinessName,
      tagline: state.brand.tagline.trim().slice(0, 180),
      themeHex: theme.accent.slice(0, 16),
      instagram: (state.brand.instagram || state.destDetails.instagramHandle).trim().slice(0, 120),
      whatsapp: (state.destDetails.whatsappPhone || state.brand.phone).replace(/\D/g, '').slice(0, 40),
      phone: (state.brand.phone || state.destDetails.whatsappPhone).trim().slice(0, 40),
      email: state.brand.email.trim().slice(0, 180),
      facebook: state.brand.facebook.trim().slice(0, 160),
      address: state.brand.address.trim().slice(0, 260),
      website: sanitizeUrl(state.brand.website || state.destDetails.websiteUrl).slice(0, 250),
      googleReviewUrl: sanitizeUrl(state.destDetails.reviewUrl).slice(0, 400),
      googleMapsUrl: sanitizeUrl(state.destDetails.mapsUrl).slice(0, 400),
      stampEnabled: state.destDetails.smartStampEnabled,
      stampGoal: Math.min(20, Math.max(1, Number(state.destDetails.smartStampGoal) || 6)),
      stampRewardText: state.destDetails.smartStampReward.trim().slice(0, 140),
      updatedAt: serverTimestamp(),
    });

    await setDoc(projectRef, buildCounterProjectPayload(user.uid, shopId, state, `${safeBusinessName} · Smart QR`, `${window.location.origin}/s/${shopId}`));

    return shopId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/shops/${shopId}`);
  }
}

function safeParseOffsets(raw: unknown): StandLayoutOffsets {
  if (typeof raw !== 'string' || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as StandLayoutOffsets;
  } catch {
    return {};
  }
}

function buildCounterProjectPayload(
  uid: string,
  shopId: string,
  state: CounterStandState,
  title: string,
  publicUrl?: string,
) {
  let offsetsJson = '{}';
  try {
    offsetsJson = JSON.stringify(state.elementOffsets || {}).slice(0, 600);
  } catch {
    offsetsJson = '{}';
  }
  return {
    ownerId: uid,
    shopId,
    title: title.trim().slice(0, 120) || 'Untitled QR',
    destinationType: state.destination,
    templateId: state.templateId.slice(0, 80),
    themeId: state.themeId.slice(0, 60),
    qrPattern: state.qrPattern,
    qrCenter: state.qrCenter,
    qrInkMode: state.qrInkMode,
    qrFrame: state.qrFrame,
    headline: state.headline.slice(0, 140),
    subtext: state.subtext.slice(0, 220),
    footer: state.footer.slice(0, 140),
    labelText: state.labelText.slice(0, 60),
    businessName: state.brand.businessName.trim().slice(0, 120),
    tagline: state.brand.tagline.trim().slice(0, 180),
    instagram: state.brand.instagram.trim().slice(0, 120),
    phone: state.brand.phone.trim().slice(0, 40),
    website: state.brand.website.trim().slice(0, 250),
    email: state.brand.email.trim().slice(0, 180),
    facebook: state.brand.facebook.trim().slice(0, 160),
    address: state.brand.address.trim().slice(0, 260),
    upiId: state.destDetails.upiId.trim().slice(0, 120),
    upiPayeeName: state.destDetails.upiPayeeName.trim().slice(0, 120),
    upiAmount: state.destDetails.upiAmount.trim().slice(0, 24),
    upiNote: state.destDetails.upiNote.trim().slice(0, 80),
    reviewUrl: state.destDetails.reviewUrl.trim().slice(0, 400),
    mapsUrl: state.destDetails.mapsUrl.trim().slice(0, 400),
    whatsappPhone: state.destDetails.whatsappPhone.trim().slice(0, 40),
    whatsappMessage: state.destDetails.whatsappMessage.trim().slice(0, 240),
    wifiSsid: state.destDetails.wifiSsid.trim().slice(0, 100),
    wifiSecurity: state.destDetails.wifiSecurity,
    wifiHidden: Boolean(state.destDetails.wifiHidden),
    smartStampEnabled: Boolean(state.destDetails.smartStampEnabled),
    smartStampGoal: Math.min(20, Math.max(1, Number(state.destDetails.smartStampGoal) || 6)),
    smartStampReward: state.destDetails.smartStampReward.trim().slice(0, 140),
    showBrand: Boolean(state.blocks.showBrand),
    showRating: Boolean(state.blocks.showRating),
    showShortLink: Boolean(state.blocks.showShortLink),
    showContacts: Boolean(state.blocks.showContacts),
    showNfc: Boolean(state.blocks.showNfc),
    offsetsJson,
    publicUrl: (publicUrl || '').slice(0, 400),
    updatedAt: serverTimestamp(),
  };
}

export async function saveCounterProject(
  user: User,
  projectId: string,
  title: string,
  state: CounterStandState,
  publicUrl?: string,
): Promise<string> {
  const shopId = getShopIdForUser(user);
  const safeId = projectId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100) || `qr-${Date.now()}`;
  const path = `users/${user.uid}/shops/${shopId}/counterProjects/${safeId}`;
  try {
    await setDoc(doc(db, 'users', user.uid, 'shops', shopId, 'counterProjects', safeId), buildCounterProjectPayload(user.uid, shopId, state, title, publicUrl));
    return safeId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function listCounterProjects(user: User): Promise<SavedQrRecord[]> {
  const shopId = getShopIdForUser(user);
  const path = `users/${user.uid}/shops/${shopId}/counterProjects`;
  try {
    const q = query(
      collection(db, 'users', user.uid, 'shops', shopId, 'counterProjects'),
      where('ownerId', '==', user.uid),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const destination = String(data.destinationType || 'smart') as CounterStandState['destination'];
        const updatedAtRaw = data.updatedAt as { toMillis?: () => number } | undefined;
        const updatedAtMs = updatedAtRaw?.toMillis ? updatedAtRaw.toMillis() : Date.now();
        const restoredState: CounterStandState = {
          destination,
          category: 'all',
          styleFilter: 'all',
          templateId: String(data.templateId || 'smart-stamp-card'),
          themeId: String(data.themeId || 'clean-white'),
          qrPattern: (data.qrPattern || 'square') as CounterStandState['qrPattern'],
          qrCenter: (data.qrCenter || 'none') as CounterStandState['qrCenter'],
          qrInkMode: (data.qrInkMode || 'auto') as CounterStandState['qrInkMode'],
          qrFrame: (data.qrFrame || 'auto') as CounterStandState['qrFrame'],
          brand: {
            businessName: String(data.businessName || ''),
            tagline: String(data.tagline || ''),
            logoDataUrl: null,
            instagram: String(data.instagram || ''),
            phone: String(data.phone || ''),
            website: String(data.website || ''),
            email: String(data.email || ''),
            facebook: String(data.facebook || ''),
            address: String(data.address || ''),
          },
          destDetails: {
            upiId: String(data.upiId || ''),
            upiPayeeName: String(data.upiPayeeName || ''),
            upiAmount: String(data.upiAmount || ''),
            upiNote: String(data.upiNote || ''),
            reviewUrl: String(data.reviewUrl || ''),
            instagramHandle: String(data.instagram || ''),
            mapsUrl: String(data.mapsUrl || ''),
            whatsappPhone: String(data.whatsappPhone || ''),
            whatsappMessage: String(data.whatsappMessage || 'Hi! I scanned your QR code.'),
            wifiSsid: String(data.wifiSsid || ''),
            wifiPassword: '',
            wifiSecurity: (data.wifiSecurity || 'WPA') as CounterStandState['destDetails']['wifiSecurity'],
            wifiHidden: Boolean(data.wifiHidden),
            smartStampEnabled: data.smartStampEnabled !== false,
            smartStampGoal: Math.min(20, Math.max(1, Number(data.smartStampGoal) || 6)),
            smartStampReward: String(data.smartStampReward || 'Free coffee on your 6th visit!'),
            websiteUrl: String(data.website || ''),
          },
          blocks: {
            showBrand: data.showBrand !== false,
            showRating: data.showRating !== false,
            showShortLink: data.showShortLink !== false,
            showContacts: data.showContacts !== false,
            showNfc: data.showNfc !== false,
          },
          headline: String(data.headline || ''),
          subtext: String(data.subtext || ''),
          footer: String(data.footer || ''),
          labelText: String(data.labelText || ''),
          printUnit: 'in',
          elementOffsets: safeParseOffsets(data.offsetsJson),
        };
        return {
          id: d.id,
          title: String(data.title || data.businessName || 'Saved QR'),
          destination,
          templateId: restoredState.templateId,
          themeId: restoredState.themeId,
          shopId,
          publicUrl: typeof data.publicUrl === 'string' && data.publicUrl ? data.publicUrl : undefined,
          source: 'cloud' as const,
          updatedAtMs,
          state: restoredState,
        };
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteCounterProject(user: User, projectId: string): Promise<void> {
  const shopId = getShopIdForUser(user);
  const path = `users/${user.uid}/shops/${shopId}/counterProjects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'users', user.uid, 'shops', shopId, 'counterProjects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchPublicShop(shopId: string): Promise<PublicShopDoc | null> {
  const path = `publicShops/${shopId}`;
  try {
    const snap = await getDoc(doc(db, 'publicShops', shopId));
    if (!snap.exists()) return null;
    return snap.data() as PublicShopDoc;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createParcelLabelBatch(
  user: User,
  parcel: ParcelState,
  businessName: string,
  originUrl: string,
): Promise<LabelBatchRecord> {
  const shopId = getShopIdForUser(user);
  const qty = Math.min(50, Math.max(1, Math.round(parcel.batchQuantity || 10)));
  const batchId = `batch-${Date.now()}-${generateDisplayCode(4).toLowerCase()}`;
  const validDays = Math.min(365, Math.max(1, Math.round(parcel.validDays || 30)));
  const expiresAtMs = Date.now() + validDays * 24 * 60 * 60 * 1000;
  const offerTitle = (parcel.couponText.trim() || parcel.couponPreset || '10% off your next order').slice(0, 140);
  const safeBusinessName = (businessName.trim() || user.displayName || 'Your Shop').slice(0, 120);
  const themeHex = parcel.colorMode === 'color' ? getParcelColor(parcel.colorId).hex : '#111816';
  const waDigits = parcel.whatsappReorder.replace(/\D/g, '').slice(0, 20);

  const labels: GeneratedLabelItem[] = [];
  const usedDisplayCodes = new Set<string>();

  for (let i = 1; i <= qty; i++) {
    const rawToken = generateOpaqueToken();
    const tokenHash = await sha256Hex(rawToken);
    let displayCode = generateDisplayCode(6);
    while (usedDisplayCodes.has(displayCode)) {
      displayCode = generateDisplayCode(6);
    }
    usedDisplayCodes.add(displayCode);

    labels.push({
      labelNumber: i,
      rawToken,
      tokenHash,
      displayCode,
      redeemUrl: `${originUrl}/r/${rawToken}`,
    });
  }

  try {
    // Write batch metadata + hashed public redemption offer docs atomically (in chunks <= 400)
    const wb = writeBatch(db);
    const batchRef = doc(db, 'users', user.uid, 'shops', shopId, 'labelBatches', batchId);
    wb.set(batchRef, {
      ownerId: user.uid,
      shopId,
      batchId,
      sizeId: parcel.sizeId,
      quantity: qty,
      offerTitle,
      giveCoupon: parcel.giveCoupon,
      giveStamp: parcel.giveStamp,
      validDays,
      createdAt: serverTimestamp(),
    });

    for (const label of labels) {
      const redRef = doc(db, 'publicRedemptions', label.tokenHash);
      wb.set(redRef, {
        ownerId: user.uid,
        shopId,
        batchId,
        tokenHash: label.tokenHash,
        displayCode: label.displayCode,
        labelNumber: label.labelNumber,
        businessName: safeBusinessName,
        themeHex,
        offerTitle,
        giveCoupon: parcel.giveCoupon,
        giveStamp: parcel.giveStamp,
        validDays,
        whatsappReorder: waDigits,
        expiresAtMs,
        createdAt: serverTimestamp(),
      });
    }

    await wb.commit();

    return {
      batchId,
      shopId,
      sizeId: parcel.sizeId,
      quantity: qty,
      offerTitle,
      giveCoupon: parcel.giveCoupon,
      giveStamp: parcel.giveStamp,
      validDays,
      createdAtIso: new Date().toISOString(),
      labels,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/shops/${shopId}/labelBatches/${batchId}`);
  }
}

export async function listRecentLabelBatches(user: User): Promise<
  Array<{
    batchId: string;
    quantity: number;
    offerTitle: string;
    validDays: number;
    giveCoupon: boolean;
    giveStamp: boolean;
  }>
> {
  const shopId = getShopIdForUser(user);
  const path = `users/${user.uid}/shops/${shopId}/labelBatches`;
  try {
    const q = query(
      collection(db, 'users', user.uid, 'shops', shopId, 'labelBatches'),
      where('ownerId', '==', user.uid),
      limit(12),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        batchId: String(data.batchId || d.id),
        quantity: Number(data.quantity || 0),
        offerTitle: String(data.offerTitle || ''),
        validDays: Number(data.validDays || 30),
        giveCoupon: Boolean(data.giveCoupon),
        giveStamp: Boolean(data.giveStamp),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchRedemptionOfferByToken(rawToken: string): Promise<{
  offer: PublicRedemptionDoc | null;
  tokenHash: string;
}> {
  const tokenHash = await sha256Hex(rawToken.trim());
  const path = `publicRedemptions/${tokenHash}`;
  try {
    const snap = await getDoc(doc(db, 'publicRedemptions', tokenHash));
    if (!snap.exists()) return { offer: null, tokenHash };
    return { offer: snap.data() as PublicRedemptionDoc, tokenHash };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export interface RedeemResult {
  status: 'success' | 'already_used' | 'expired' | 'not_found' | 'error';
  couponCode?: string;
  stampGranted?: boolean;
  stampAlreadyToday?: boolean;
  totalStamps?: number;
  message: string;
  offer?: PublicRedemptionDoc;
}

export async function redeemParcelLabelAtomic(
  buyer: User,
  rawToken: string,
): Promise<RedeemResult> {
  const tokenHash = await sha256Hex(rawToken.trim());
  const todayKey = new Date().toISOString().slice(0, 10);

  try {
    const offerSnap = await getDoc(doc(db, 'publicRedemptions', tokenHash));
    if (!offerSnap.exists()) {
      return { status: 'not_found', message: 'This label code was not found or is invalid.' };
    }
    const offer = offerSnap.data() as PublicRedemptionDoc;

    if (Date.now() > offer.expiresAtMs) {
      return { status: 'expired', message: 'This parcel offer has expired.', offer };
    }

    const claimRef = doc(db, 'redemptionClaims', tokenHash);
    const stampKey = `${buyer.uid}_${offer.shopId}_${todayKey}`;
    const stampRef = doc(db, 'stampClaims', stampKey);
    const couponKey = `${buyer.uid}_${offer.shopId}`;
    const couponRef = doc(db, 'buyerCoupons', couponKey);

    const outcome = await runTransaction(db, async (tx) => {
      const existingClaim = await tx.get(claimRef);
      if (existingClaim.exists()) {
        return { kind: 'already_used' as const };
      }

      let stampGranted = false;
      let stampAlreadyToday = false;
      if (offer.giveStamp) {
        const existingStamp = await tx.get(stampRef);
        if (!existingStamp.exists()) {
          stampGranted = true;
        } else {
          stampAlreadyToday = true;
        }
      }

      const existingCoupon = await tx.get(couponRef);
      const prevStamps = existingCoupon.exists() ? Number(existingCoupon.data().stamps || 0) : 0;
      const newStamps = stampGranted ? prevStamps + 1 : prevStamps;
      const couponCode = existingCoupon.exists() && existingCoupon.data().expiresAtMs > Date.now()
        ? String(existingCoupon.data().couponCode)
        : `VST-${offer.displayCode}`;

      tx.set(claimRef, {
        buyerUid: buyer.uid,
        shopId: offer.shopId,
        tokenHash,
        couponCode: offer.giveCoupon ? couponCode : '',
        stampGranted,
        claimedAt: serverTimestamp(),
      });

      if (stampGranted) {
        tx.set(stampRef, {
          buyerUid: buyer.uid,
          shopId: offer.shopId,
          dayKey: todayKey,
          tokenHash,
          claimedAt: serverTimestamp(),
        });
      }

      tx.set(couponRef, {
        buyerUid: buyer.uid,
        shopId: offer.shopId,
        couponCode: offer.giveCoupon ? couponCode : (existingCoupon.exists() ? String(existingCoupon.data().couponCode || '') : ''),
        offerTitle: offer.offerTitle.slice(0, 140),
        expiresAtMs: offer.expiresAtMs,
        stamps: newStamps,
        updatedAt: serverTimestamp(),
      });

      return { kind: 'success' as const, couponCode, stampGranted, stampAlreadyToday, newStamps };
    });

    if (outcome.kind === 'already_used') {
      return {
        status: 'already_used',
        message: 'This parcel label has already been used. Each label works once.',
        offer,
      };
    }

    return {
      status: 'success',
      couponCode: outcome.couponCode,
      stampGranted: outcome.stampGranted,
      stampAlreadyToday: outcome.stampAlreadyToday,
      totalStamps: outcome.newStamps,
      message: outcome.stampAlreadyToday
        ? 'Offer unlocked! You already collected your 1 stamp for today.'
        : 'Offer unlocked and saved to your account.',
      offer,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('already exists')) {
      return {
        status: 'already_used',
        message: 'This label has already been redeemed or cannot be claimed twice.',
      };
    }
    return {
      status: 'error',
      message: 'Could not redeem this label right now. Please try again.',
    };
  }
}
