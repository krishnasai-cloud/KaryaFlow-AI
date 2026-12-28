# KaryaFlow AI · Build status

## Visual redesign · 28 December 2026

Local release review only. See [design review](assets/design-review.html) and [admin overview](assets/admin.png). The same indigo, lavender and teal palette is used for the personal and administrator workspaces. The original logo, backend authorization and personal record boundaries remain in place.

- Passed 43 backend tests including administrator authorization, Vite production build and TypeScript no-emit. Nonblocking Lucide directive warnings remain.
- Edge passed login and registration visibility toggles including Enter, eleven mobile language tours, settings replay, all twelve standard pages and administration at widths 360, 390, 768, 1024 and 1440. Layout checks measured page-level horizontal overflow. The suite also covered chart selection, follow-up creation, offline recovery, dark theme persistence, admin search, feature filtering, eleven product cards and return to the personal workspace.
- During iteration a workflow data ordering bug broke language switching. Fixed before the successful full run. Tests use isolated accounts with provider access disabled. Real API calls, Docker, hosted Render and physical device installation were not repeated for the visual redesign. The earlier combined voice workflow failure remains open.
- New administrative copy and parts of the desk are English. Translation quality, every possible text length and all device/browser combinations have not been manually verified.

Run npm run build, then runtime\Scripts\python smoke.py to regenerate the current captures. The before folder is a fixed baseline.

## 28 December · Local release candidate

The Execution Desk and protected administration console are integrated locally. 43 backend tests, Vite, TypeScript, offline Edge, admin search and PostgreSQL restart checks passed. Nine live category checks succeeded. The combined Telugu voice and document flow still failed the 105B method assertion. Keep this demo path marked unresolved. Docker, hosted testing and full localization of the new panels remain outstanding.

See [architecture and demo](EXECUTION_DESK.md), [setup](README.md) and [evidence](HACKATHON_EVIDENCE.md). No push or deployment performed. Earlier status reports follow.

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

## Day 4 review · local only

Baseline already included server-enforced roles, LangGraph tools, quote validation, local bridge approvals, focus recovery and manual receipts. Changes add an install lifecycle, versioned shell cache, bounded activity windows, pagination, event summaries, schedule undo, file previews, dictation guards and a GitHub reminder regression.

Remaining work includes real Chrome and Android installation, intermittent Telugu diagnosis, full multilingual multi-goal review, universal preview and retry, comprehensive document sender and purpose extraction, reminder frequency and quiet hours, complete localization of new controls, broader administrator audit and trend reporting, and remote Voice Agents and Cowork verification. Existing English local multi-goal matching handles a limited vocabulary. The current workflow can still schedule directly. Undo covers edits and schedule moves only. No arbitrary code runner or email sender was added.
