# VISTARO — Scan. Connect. Expand.

Production-ready QR Counter Stand Builder, Single-Use Parcel Labels Studio, Smart QR Hub (`/s/:shopId`), and Buyer Offer Redemption flow (`/r/:token`) connected to Firebase project **`mybiz-007`**.

## Key Workflows

- **Counter Stand Builder (`/`)**: 6-step wizard (`Design`, `Brand`, `Details`, `Look`, `Words`, `Print`) with 79 templates, 30 colour presets, live print preview, contrast/readiness checklist, and exports for **4×6" Standee PDF (4.25×6.25in with 0.125in bleed & crop marks)**, **A4 2-cards PDF**, and **300 DPI PNG (1200×1800px)**.
- **Parcel Labels Builder (`/parcel`)**: 5-step wizard (`Size`, `Design`, `Text`, `Offer`, `Print`) with 6 print formats, 13 colour swatches, single-label/full-sheet preview, print guide PDF, and cryptographically unique single-use batch generator (up to 50 free per batch).
- **Redemption Page (`/r/:token`)**: Verifies the token hash against Firestore, prompts Google Sign-In, and performs an atomic transaction enforcing single-use redemption, max 1 stamp per buyer per UTC day, and max 1 active coupon per buyer per shop.
- **Public Smart QR Hub (`/s/:shopId`)**: Mobile-first link and loyalty card hub showing Google Review, Instagram, WhatsApp, Directions, Website, and stamp progress.

## Local Development

```bash
npm install
npm run build
npm run lint
```

## Firebase Project Configuration (`mybiz-007`)

The app reads config from `/firebase-applet-config.json` with optional `VITE_FIREBASE_*` overrides (see `.env.example`).

### Recommended Firebase Console Checklist

1. **Authentication → Sign-in method**: Confirm **Google** provider is enabled.
2. **Authentication → Settings → Authorized domains**: Add your production custom domain(s) alongside `localhost` and the AI Studio preview domain.
3. **Firestore Database**: Review and periodically audit `/firestore.rules` (already deployed to `mybiz-007` database `ai-studio-73c890cd-977b-496e-a33c-96386465a5fc`).
4. **Firebase Storage**: Deploy `/storage.rules` if enabling cloud logo uploads (currently 2 MB max, PNG/JPG/SVG/WebP, owner-scoped).
5. **Firebase App Check**: Register a reCAPTCHA v3 / Enterprise site key in Firebase Console before high-volume public use.
6. **Cloud Functions (Blaze plan optional upgrade)**: `/functions/src/index.ts` provides server-side `createLabelBatch` and `redeemLabel` callables with App Check enforcement. Deploy with `firebase deploy --only functions` when upgrading to Blaze.
