# KaryaFlow AI · Build status

## Day 3 local release candidate

KaryaFlow now turns mixed interview, assignment and email goals into dated tasks and a reviewable draft. The launch tour and quick actions follow the selected language. Document suggestions require explicit addition. The current target is the existing Render service. No deployment was performed.

23 offline Python tests passed after correcting email intent precedence. Production build, TypeScript, Edge and local PostgreSQL passed. Nine live product categories returned successes, with intermittent 105B failures documented in HACKATHON_EVIDENCE.md. Voice Agents and Cowork remain unverified externally. Earlier release notes below are historical.

## Local release
- The FastAPI service serves the Vite production build at http://127.0.0.1:8000. The health route, JS and CSS returned HTTP 200. An unauthenticated workflow-stage read returned 401.
- Existing accounts and tasks use the original SQLAlchemy store. New fields use backward-compatible defaults. No database reset or migration was needed.
- Added live node reporting, execution receipts, subtask links, task progress, document selection, goal deletion, pause and resume, connection checks and credential rejection handling.
- Redesigned the 12 navigation destinations. Localized controls, startup, alerts and error states use a shared catalog. The app uses a light default with optional dark mode and a local variable font.
- Production build, TypeScript, 19 Python tests and the Edge smoke run passed. See HACKATHON_EVIDENCE.md for scope.

## Day 2 · Northflank preflight

The production launcher uses one worker, PORT 8000 by default and a bounded PostgreSQL pool. Tested the health route, frontend, secure cookie attributes and restart persistence on local PostgreSQL 17. The dashboard retains the existing UI. Timed recovery skips expired deadlines and records conflicts. English and ten Indian language layouts passed Edge checks. Hindi and Telugu syllabus workflows passed in local mode.

Nine product categories have prior live results, including two failed 105B requests during a recheck. Voice Agents and Cowork have only local approval bridge tests. See [evidence and demo](HACKATHON_EVIDENCE.md). The GitHub workflow contains a future Docker smoke check. Neither the container nor the Northflank runtime has been tested here. No publication, paid infrastructure or hosting changes. Review [deployment instructions](README.md#northflank-developer-sandbox) before release.
