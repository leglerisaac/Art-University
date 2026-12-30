# Fine Arts Academy

A Canvas-inspired, single-student independent fine arts LMS. Ten courses, 120 weekly lessons, 240 independently checkable studio and reflection assignments.

## Run locally
Serve the repository root with `python3 -m http.server 8000` and open http://localhost:8000. No dependencies or build step.

## GitHub Pages
In Settings → Pages choose Deploy from a branch, main, / (root), then Save. Alternatively choose GitHub Actions if using the included Pages workflow. Do not configure both sources simultaneously.

## Student data
Guest enrollment, progress, notes and calendar entries remain in the current browser. Signed-in profiles synchronize small study records to Cloud Firestore once the database and rules are configured. Firebase Google sign-in is optional and requires project configuration. Signed-in profiles use a local key derived from the Firebase project ID and UID; the original guest data remains under its existing key. Account → Copy guest progress explicitly replaces the signed-in local profile after confirmation, leaving guest data unchanged. Local storage is not secure against anyone with access to the browser. Firestore synchronization is implemented; artwork uploads do not exist yet. Export/import JSON backups in Student profile. Never commit private notes or backups to this public repository.

## Curriculum
Edit curriculum.js to add courses or resources. Retain existing course and week IDs and order to preserve progress. Each module has an original concise lesson, a curated sequence of specific video lessons, guided studio steps, deliverables, a self-check and a reflection prompt. ART 203 Graphic Design and Visual Communication and ART 204 Typography and Letterform Design are 12-week design electives; assignments can be completed using free design tools. External resource access and book availability vary. This is independent study, not accredited university credit.

## Architecture
Plain HTML, CSS and JavaScript intentionally replace a React/Vite build for simple static hosting. Hash routing supports GitHub Pages deep links. Firebase Authentication uses the modular SDK from Google's CDN only when configured. The rest of the site has no external runtime dependencies.

## Configure Firebase Google sign-in (Phase 1)

1. Create a project at https://console.firebase.google.com/ (or open the existing project).
2. Register a Web app under Project settings → General → Your apps. Firebase Hosting is not needed.
3. Open Authentication → Get started → Sign-in method, enable Google, choose the requested support email, and save.
4. Under Authentication → Settings → Authorized domains, add `leglerisaac.github.io` (hostname only; no path). For development, authorize localhost separately if needed.
5. Replace the null value in `firebase-config.js` with the exact public Firebase web app configuration from Project settings. Do not paste a service-account private key, OAuth client secret or Admin SDK credentials into the repository.
6. Commit to main and check the GitHub Pages Actions deployment. Visit https://leglerisaac.github.io/Art-University/ and open Account. Use Sign in with Google; permit the popup if blocked.
7. Verify sign-in, reload, sign-out, account switching and guest progress preservation. Guest mode remains available if Firebase is missing or fails to initialize.

Authentication is not a paywall: course content on this public static website remains public. Signed-in study records synchronize to the user's private Firestore document when the Phase 2 database is configured. Firebase's SDK manages the authentication session; the app does not save passwords or tokens in its own storage.

Next phases (not implemented): a home-server HTTPS API that verifies Firebase ID tokens server-side, authorizes file ownership and enforces input/file validation, quotas and upload limits; private file storage and backups; portfolio generation.

Documentation: https://firebase.google.com/docs/auth/web/google-signin

## Phase 2: Firestore synchronization

In Firebase Console for art-university-29055, choose Build → Firestore Database → Create database (Standard edition, default database ID, production mode). Choose the location carefully, as it cannot be changed for the database. Open Rules, replace the default rules with the contents of firestore.rules, and click Publish. Do not use test mode or open all reads/writes. If the project already has rules for unrelated applications, integrate the narrowly scoped match with those rules rather than replacing them blindly.

The website uses a single private snapshot document at users/{uid}/study/state. The document contains a schema version, monotonically increasing revision, serialized study record and server timestamp. Firestore rules deny unauthenticated and cross-user access, listing and deletion, and reject unexpected envelope fields, oversized payloads and out-of-order revisions. The client validates the inner record and enforces a 600,000 UTF-8 byte limit; no artwork or large binary data belongs in this database. Rules validate the envelope, not each field inside the serialized JSON. Before adding assessed grades or instructor permissions, use dedicated validated documents with server-authoritative fields.

Sign in, open Account, and look for the sync status. The initial sync creates a cloud snapshot from the signed-in local profile if none exists. To transfer older guest progress use Copy guest progress with confirmation. Later edits are cached locally first, debounced and saved through a Firestore transaction. Sync also runs at sign-in, on reconnect, on window focus, and via Sync now. Offline edits remain local and can be synchronized after connectivity returns; sign out does not delete local cached work. Concurrent divergent edits pause synchronization; export a backup and explicitly choose which version to keep. No automatic cross-device merge is performed. This design is suitable for small personal study records; split into separate documents if the curriculum or written submissions grow beyond the snapshot limit.

Verification after publishing rules: sign in on two browsers using the same account, enroll and check off an assignment, wait for Synced to Firestore, then use Sync now on the second browser. Check notes/settings, undo completion, offline reconnect, conflict handling, and a different Google account. In the Firebase Rules Playground verify own UID get succeeds, another UID get fails, unauthenticated get fails, and list/delete fail. Keep the rules in this repository in sync with deployed rules. The GitHub Pages workflow does not deploy Firebase rules or create the database.

No service-account credentials are required for this phase. Home server file storage and uploads remain intentionally unimplemented.
