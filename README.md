# Fine Arts Academy

A Canvas-inspired, single-student independent fine arts LMS. Eight courses, 96 weekly lessons, 192 independently checkable studio and reflection assignments.

## Run locally
Serve the repository root with `python3 -m http.server 8000` and open http://localhost:8000. No dependencies or build step.

## GitHub Pages
In Settings → Pages choose Deploy from a branch, main, / (root), then Save. Alternatively choose GitHub Actions if using the included Pages workflow. Do not configure both sources simultaneously.

## Student data
Enrollment, progress, notes and calendar entries remain in the current browser. The site is public; there is no login or cross-device synchronization. Export/import JSON backups in Student profile. Never commit private notes or backups to this public repository.

## Curriculum
Edit curriculum.js to add courses or resources. Retain existing course and week IDs and order to preserve progress. Each module has an original concise lesson, suggested resource, studio assignment and reflection. External resource access and book availability vary. This is independent study, not accredited university credit.

## Architecture
Plain HTML, CSS and JavaScript intentionally replace a React/Vite build for simple static hosting. Hash routing supports GitHub Pages deep links. No external runtime dependencies.
