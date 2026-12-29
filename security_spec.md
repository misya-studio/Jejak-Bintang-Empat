# Security Specification — Komando Karier TNI

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: Every `UserProfile` (`/users/{userId}`), `CareerSave` (`/users/{userId}/careers/{careerId}`), and `CareerArchive` (`/users/{userId}/archives/{archiveId}`) belongs exclusively to `userId == request.auth.uid` with `request.auth.token.email_verified == true`. Non-admin cross-user reads or writes are strictly denied.
2. **Verified Admin Read-Only Access**: Only a verified admin (`request.auth.token.email_verified == true` AND either `request.auth.token.email == 'muhamadiqbalsyachjaya@gmail.com'` or an existing `/admins/{uid}` document) may list/read across `/users`, `careers`, and `archives` for the Admin Panel. The `/admins` collection is client-immutable (`create`, `update`, `delete` forbidden) so no user can self-promote.
3. **Master Gate Relational Sync**: A `CareerSave` or `CareerArchive` cannot exist unless the parent `/users/{userId}` document exists.
4. **Immutable Ownership & Timestamps**: `uid`, `ownerId`, `careerId`, `archiveId`, and `createdAt` are immutable once created. All `createdAt` and `updatedAt` fields must match server `request.time`.
5. **No JSON Strings & Bounded Arrays**: Game state (`campaign`) is stored as a native Map, and `history` is bounded (`<= 100` items). Every string validates `.size()`.
6. **Terminal State Integrity**: Once `CareerSave.statusGame` reaches `'MENANG'` or `'GAME_OVER'`, it cannot be altered in-place except by starting a fresh campaign (`turn == 1 && statusGame == 'BERJALAN'`). `CareerArchive` is create-once (`update` forbidden).

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Read/Write**: Read `/users/uid1` or list `/users` or write `/users/uid1/careers/active` with `request.auth == null`.
2. **Unverified Admin Email Spoof**: List `/users` or collectionGroup `careers` with `email == 'muhamadiqbalsyachjaya@gmail.com'` and `email_verified == false`.
3. **Non-Admin User Listing**: Regular verified user `uid2` attempts `list` on `/users`, collectionGroup `careers`, or collectionGroup `archives`.
4. **Self-Promotion to Admin**: Regular user writes `/admins/uid2` attempting to grant themselves admin privileges.
5. **Cross-User Profile Spoof**: User `uid2` writes `/users/uid1` or reads `/users/uid1` (PII leak test).
6. **UID Mismatch in Payload**: User `uid1` writes `/users/uid1` with `uid: "uid2"`.
7. **OwnerId Spoofing on CareerSave**: User `uid1` creates `/users/uid1/careers/active` with `ownerId: "uid2"`.
8. **Shadow Field Injection**: User `uid1` includes extra ghost key `"isAdmin": true` or `"role": "superadmin"` on create or update.
9. **ID Poisoning**: Write to `/users/uid1/careers/../../other` or a >128 char invalid ID string.
10. **Missing Master Parent**: Create `/users/uid1/careers/active` before `/users/uid1` exists.
11. **Client Timestamp Forgery**: Send `createdAt` or `updatedAt` different from `request.time`.
12. **Immutable Field / Terminal State Tampering**: Mutate `createdAt`, `ownerId`, a `CareerArchive`, or a finished `CareerSave` (non-reset update), or send unbounded payload (`playerName` > 80 chars / `history` > 100 items).
