import * as crypto from 'crypto';
import * as admin from 'firebase-admin';
import { onCall, HttpsError } from 'firebase-functions/v2/https';

admin.initializeApp();
const db = admin.firestore();

const DISPLAY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function generateOpaqueToken(bytes = 24): string {
  return crypto.randomBytes(bytes).toString('base64url');
}

function generateDisplayCode(length = 6): string {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += DISPLAY_ALPHABET[bytes[i] % DISPLAY_ALPHABET.length];
  }
  return out;
}

/**
 * Server-side callable function to mint up to 50 cryptographically unique parcel labels per batch.
 * Recommended for production on Firebase Blaze plan (with App Check enforcement enabled).
 */
export const createLabelBatch = onCall(
  { enforceAppCheck: true, maxInstances: 10 },
  async (request) => {
    if (!request.auth || !request.auth.token.email_verified) {
      throw new HttpsError('unauthenticated', 'Verified Google sign-in is required.');
    }

    const uid = request.auth.uid;
    const data = (request.data || {}) as {
      shopId?: string;
      businessName?: string;
      sizeId?: string;
      quantity?: number;
      offerTitle?: string;
      giveCoupon?: boolean;
      giveStamp?: boolean;
      validDays?: number;
      whatsappReorder?: string;
      originUrl?: string;
    };

    const quantity = Math.floor(Number(data.quantity) || 10);
    if (quantity < 1 || quantity > 50) {
      throw new HttpsError('invalid-argument', 'Quantity must be between 1 and 50.');
    }

    const shopId = (data.shopId || `shop-${uid.slice(0, 12)}`).slice(0, 80);
    const shopRef = db.collection('users').doc(uid).collection('shops').doc(shopId);
    const shopSnap = await shopRef.get();
    if (shopSnap.exists && shopSnap.data()?.ownerId !== uid) {
      throw new HttpsError('permission-denied', 'You do not own this shop.');
    }

    const validDays = Math.min(365, Math.max(1, Math.floor(Number(data.validDays) || 30)));
    const expiresAtMs = Date.now() + validDays * 24 * 60 * 60 * 1000;
    const batchId = `batch-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const originUrl = (data.originUrl || 'https://vistaro.app').replace(/\/+$/, '');
    const businessName = String(data.businessName || 'Your Shop').slice(0, 120);
    const offerTitle = String(data.offerTitle || '10% off your next order').slice(0, 140);

    const firestoreBatch = db.batch();
    firestoreBatch.set(shopRef.collection('labelBatches').doc(batchId), {
      ownerId: uid,
      shopId,
      batchId,
      sizeId: String(data.sizeId || '10_per_sheet').slice(0, 40),
      quantity,
      offerTitle,
      giveCoupon: Boolean(data.giveCoupon),
      giveStamp: Boolean(data.giveStamp),
      validDays,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const labels: Array<{
      labelNumber: number;
      rawToken: string;
      tokenHash: string;
      displayCode: string;
      redeemUrl: string;
    }> = [];

    for (let i = 1; i <= quantity; i += 1) {
      const rawToken = generateOpaqueToken(24);
      const tokenHash = sha256Hex(rawToken);
      const displayCode = generateDisplayCode(6);

      firestoreBatch.set(db.collection('publicRedemptions').doc(tokenHash), {
        ownerId: uid,
        shopId,
        batchId,
        tokenHash,
        displayCode,
        labelNumber: i,
        businessName,
        offerTitle,
        giveCoupon: Boolean(data.giveCoupon),
        giveStamp: Boolean(data.giveStamp),
        validDays,
        whatsappReorder: String(data.whatsappReorder || '').replace(/\D/g, '').slice(0, 20),
        expiresAtMs,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      labels.push({
        labelNumber: i,
        rawToken,
        tokenHash,
        displayCode,
        redeemUrl: `${originUrl}/r/${rawToken}`,
      });
    }

    await firestoreBatch.commit();
    return { batchId, shopId, quantity, labels };
  },
);

/**
 * Atomic server-side parcel label redemption enforcing:
 * - Single use per tokenHash (immutable redemptionClaims/{tokenHash})
 * - At most 1 stamp per buyer per shop per UTC day (stampClaims/{buyerUid}_{shopId}_{YYYY-MM-DD})
 * - At most 1 active coupon per buyer per shop (buyerCoupons/{buyerUid}_{shopId})
 */
export const redeemLabel = onCall(
  { enforceAppCheck: true, maxInstances: 20 },
  async (request) => {
    if (!request.auth || !request.auth.token.email_verified) {
      throw new HttpsError('unauthenticated', 'Verified Google sign-in is required to claim.');
    }

    const rawToken = String((request.data as { rawToken?: string })?.rawToken || '').trim();
    if (!rawToken || rawToken.length < 16 || rawToken.length > 128) {
      throw new HttpsError('invalid-argument', 'Invalid label token.');
    }

    const buyerUid = request.auth.uid;
    const tokenHash = sha256Hex(rawToken);
    const todayKey = new Date().toISOString().slice(0, 10);

    const offerRef = db.collection('publicRedemptions').doc(tokenHash);
    const claimRef = db.collection('redemptionClaims').doc(tokenHash);

    return db.runTransaction(async (tx) => {
      const offerSnap = await tx.get(offerRef);
      if (!offerSnap.exists) {
        throw new HttpsError('not-found', 'This parcel label code was not found.');
      }

      const offer = offerSnap.data()!;
      if (offer.expiresAtMs && Date.now() > Number(offer.expiresAtMs)) {
        throw new HttpsError('deadline-exceeded', 'This parcel label offer has expired.');
      }

      const existingClaim = await tx.get(claimRef);
      if (existingClaim.exists) {
        throw new HttpsError('already-exists', 'This parcel label has already been used.');
      }

      const stampRef = db.collection('stampClaims').doc(`${buyerUid}_${offer.shopId}_${todayKey}`);
      const couponRef = db.collection('buyerCoupons').doc(`${buyerUid}_${offer.shopId}`);

      const [stampSnap, couponSnap] = await Promise.all([tx.get(stampRef), tx.get(couponRef)]);

      let stampAwarded = false;
      let couponAwarded = false;

      if (offer.giveStamp && !stampSnap.exists) {
        tx.set(stampRef, {
          buyerUid,
          shopId: offer.shopId,
          dayKey: todayKey,
          tokenHash,
          claimedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        stampAwarded = true;
      }

      const couponActive =
        couponSnap.exists && Number(couponSnap.data()?.expiresAtMs || 0) > Date.now();

      if (offer.giveCoupon && !couponActive) {
        tx.set(couponRef, {
          buyerUid,
          shopId: offer.shopId,
          code: offer.displayCode,
          offerTitle: offer.offerTitle,
          expiresAtMs: Date.now() + Number(offer.validDays || 30) * 24 * 60 * 60 * 1000,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        couponAwarded = true;
      }

      tx.set(claimRef, {
        tokenHash,
        buyerUid,
        shopId: offer.shopId,
        batchId: offer.batchId,
        stampAwarded,
        couponAwarded,
        claimedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return {
        status: 'claimed',
        stampAwarded,
        couponAwarded,
        couponCode: couponAwarded ? offer.displayCode : undefined,
        offerTitle: offer.offerTitle,
        businessName: offer.businessName,
        whatsappReorder: offer.whatsappReorder,
      };
    });
  },
);
