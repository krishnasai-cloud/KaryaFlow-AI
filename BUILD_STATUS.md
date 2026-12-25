> **Latest archive audit:** [ARCHIVE_AUDIT.md](ARCHIVE_AUDIT.md) records newer successful integration evidence. The older status and 403 results below are historical, not the latest status.

# KaryaFlow AI · Build status

## Local release
- The FastAPI service serves the Vite production build at http://127.0.0.1:8000. The health route, JS and CSS returned HTTP 200. An unauthenticated workflow-stage read returned 401.
- Existing accounts and tasks use the original SQLAlchemy store. New fields use backward-compatible defaults. No database reset or migration was needed.
- Added live node reporting, execution receipts, subtask links, task progress, document selection, goal deletion, pause and resume, connection checks and credential rejection handling.
- Redesigned the 12 navigation destinations. Localized controls, startup, alerts and error states use a shared catalog. The app uses a light default with optional dark mode and a local variable font.
- Production build, TypeScript, seven Python tests and the Edge smoke run passed. See HACKATHON_EVIDENCE.md for scope.

## Release constraints
The provider rejected the project key. No live integration is marked verified. Keep the key private, replace SARVAM_API_KEY in .env and use the hub to test the relevant product once. Never commit the key or raw documents.

This is a local MVP. Native-language copy, real speech, provider billing and permissions, hosted PostgreSQL, Docker, CI, HTTPS cookies, PWA installation on physical devices, accessibility with assistive technology and load limits need separate review. Browser zoom was the default in a new Edge context. The JS bundle is about 715 kB before compression. Review code splitting before public rollout.

The one-process scheduler requires an always-on service. Separately deployed Vercel hosting requires replacing the placeholder rewrite destination with the actual HTTPS API hostname. Public release still needs operator approval, abuse controls and backups. No remote push or deployment performed.
