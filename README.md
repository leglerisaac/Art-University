# Fine Arts Academy

A Canvas-inspired, single-student independent fine arts LMS. Eight courses, 96 weekly lessons, 192 independently checkable studio and reflection assignments.

## Run locally
Serve the repository root with `python3 -m http.server 8000` and open http://localhost:8000. No dependencies or build step.

## GitHub Pages
In Settings → Pages choose Deploy from a branch, main, / (root), then Save. Alternatively choose GitHub Actions if using the included Pages workflow. Do not configure both sources simultaneously.

## Student data
Enrollment, progress, notes and calendar entries remain in the current browser. Firebase Google sign-in is optional and requires project configuration. Signed-in profiles use a local key derived from the Firebase project ID and UID; the original guest data remains under its existing key. Account → Copy guest progress explicitly replaces the signed-in local profile after confirmation, leaving guest data unchanged. Local storage is not secure against anyone with access to the browser. No Firestore synchronization or artwork uploads exist yet. Export/import JSON backups in Student profile. Never commit private notes or backups to this public repository.

## Curriculum
Edit curriculum.js to add courses or resources. Retain existing course and week IDs and order to preserve progress. Each module has an original concise lesson, suggested resource, studio assignment and reflection. External resource access and book availability vary. This is independent study, not accredited university credit.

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

Authentication is not a paywall: course content on this public static website remains public. The current implementation does not send course records to Firebase; only Google account authentication is integrated. Firebase's SDK manages the authentication session; the app does not save passwords or tokens in its own storage.

Next phases (not implemented): Firestore user-scoped records with restrictive security rules; a home-server HTTPS API that verifies Firebase ID tokens server-side, authorizes file ownership and enforces input/file validation, quotas and upload limits; private file storage and backups; portfolio generation.

Documentation: https://firebase.google.com/docs/auth/web/google-signin
