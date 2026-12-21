# VISTARO Security Specification

## 1. Data Invariants
- Every private merchant document (`users/{uid}/shops/{shopId}/...`) must belong to `request.auth.uid` with verified email.
- Public Smart QR landing pages (`publicShops/{shopId}`) contain only customer-facing merchant info (never merchant email, WiFi passwords, or private batch records).
- Parcel label redemption tokens are hashed (SHA-256) before lookup in `publicRedemptions/{tokenHash}` so raw printed codes never double as database paths.
- Single-use parcel redemption is locked by creating an immutable document in `redemptionClaims/{tokenHash}` inside a Firestore transaction (`!exists` check enforced in both transaction and security rules).
- Stamp farming is blocked by deterministic document key `stampClaims/{buyerUid}_{shopId}_{YYYY-MM-DD}`.
- No client can alter another merchant's shop, offer, or batch, and no client can delete or overwrite an already-claimed redemption record.

## 2. Adversarial Scenarios Covered ("Dirty Dozen")
1. Unauthenticated write to `users/{uid}` -> DENIED
2. User A reading/updating User B's `users/{uid}/shops/{shopId}` -> DENIED
3. Shadow field injection (`isAdmin: true`) on `UserProfile` or `Shop` -> DENIED via `keys().hasOnly(...)`
4. Oversized string (>120 chars businessName, >128 chars ID) -> DENIED
5. Unverified email trying to create shop or claim label -> DENIED
6. Listing `publicShops` or `users` to scrape merchants -> DENIED (`allow list: if false`)
7. Re-redeeming an already claimed `tokenHash` -> DENIED (`allow update/delete: if false`, `!exists` on create)
8. Spoofing `buyerUid` in `redemptionClaims` -> DENIED (`data.buyerUid == request.auth.uid`)
9. Claiming two stamps on the same day for the same shop -> DENIED via deterministic `claimKey`
10. Modifying `ownerId` or `createdAt` during update -> DENIED (immutability check)
11. Creating a batch > 50 labels -> DENIED (`quantity <= 50`)
12. Uploading non-image or >2MB file to Storage -> DENIED
