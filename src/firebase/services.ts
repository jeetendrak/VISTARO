import {
  doc,
  getDoc,
  setDoc,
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
      whatsapp: (state.brand.phone || state.destDetails.whatsappPhone).replace(/\D/g, '').slice(0, 40),
      website: sanitizeUrl(state.brand.website || state.destDetails.websiteUrl).slice(0, 250),
      googleReviewUrl: sanitizeUrl(state.destDetails.reviewUrl).slice(0, 400),
      googleMapsUrl: sanitizeUrl(state.destDetails.mapsUrl).slice(0, 400),
      stampEnabled: state.destDetails.smartStampEnabled,
      stampGoal: Math.min(20, Math.max(1, Number(state.destDetails.smartStampGoal) || 6)),
      stampRewardText: state.destDetails.smartStampReward.trim().slice(0, 140),
      updatedAt: serverTimestamp(),
    });

    await setDoc(projectRef, {
      ownerId: user.uid,
      shopId,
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
      updatedAt: serverTimestamp(),
    });

    return shopId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/shops/${shopId}`);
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
