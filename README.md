<div align="center">
  <img src="assets/logo.png" width="112" alt="KaryaFlow AI logo" />
  <h1>KaryaFlow AI</h1>
  <p><strong>From intention to action.</strong></p>
  <p>A multilingual agentic productivity workspace for turning everyday goals into manageable, verifiable actions.</p>
  <p><a href="https://karyaflow-589u.onrender.com"><strong>Open the app</strong></a> · <a href="#quick-start">Get started</a> · <a href="HACKATHON_EVIDENCE.md">Verification evidence</a> · <a href="BUILD_STATUS.md">Build status</a></p>
  <p><strong>Sarvam Year-End Hackathon 2026 · Resolution 05 — Stop Procrastinating</strong></p>
</div>

> **Day 5 · 29 December 2026 · Local WebGL build.** Local verification covers the changes below. Render served GitHub main at 1c43275 during the 29 December check. Its health probe passed after a transient homepage failure. **Try Judge Demo is local only** until the Day 5 changes are published and deployed.

| Automated tests | Language interfaces | Sarvam product categories | Persistence |
| :---: | :---: | :---: | :---: |
| **56 passed locally** | **11 checked in browser** | **8 live + 1 historical** | **Local PostgreSQL restart verified** |

The local Edge suites passed, including simultaneous demo sessions, approval, undo, admin access checks and responsive navigation. The three-goal student regression uses local planning. Voice Agents and Cowork passed local bridge checks only. See the [QA record](HACKATHON_EVIDENCE.md) for live provider results, planning limitations and release checks.

## Explore KaryaFlow AI in two minutes

KaryaFlow helps people who know what they need to finish but have trouble starting. Review an assignment deadline, choose a realistic time block, and recover a missed task without losing the original instruction. The same approach helps a job seeker prepare for interviews or a freelancer track a client review.

![Interactive productivity scene](assets/3d-welcome.png)

Choose **Try Judge Demo** below **Create account** or **Sign in**, or on the welcome screen. No password or registration is required. Each visit creates a separate temporary workspace with sample tasks, a document and a guided tour. A browser profile shares its session across tabs. Use separate profiles or private contexts for simultaneous judging. Refresh keeps the current workspace. Reset restores its sample content. Sign out deletes it and the session expires after 30 minutes even if left open. Use fictional information only.

[Create account](assets/3d-register.png) · [Judge sign-in](assets/3d-demo-signin.png) · [Sample workspace](assets/3d-dashboard.png)

On Render the same endpoint uses the configured PostgreSQL database. The database role must be able to create the demo_limits table on startup. No demo credentials or seeded account are required. Anonymous sessions do not appear in registration analytics. Limits are 100 demo starts per UTC hour, 24 provider operations per workspace and 120 provider operations per UTC hour across all temporary workspaces. A provider job can include multiple HTTP requests. These are abuse controls, not a monetary spend cap. The existing authenticated account controls still apply.

| Time | Demonstration |
|---|---|
| 0–15 s | Find the overdue sample assignment and the suggested first step. |
| 15–40 s | Choose **Try a goal** and submit the three-goal request. Compare the two definite deadlines with the project date that needs clarification. |
| 40–60 s | Review six proposed blocks and the method label. Approve, check the saved schedule, then use Execution Desk to undo. |
| 60–85 s | Open **Sample document**. Expand the submission line, choose its printed date, edit the title and approve the proposed block. |
| 85–105 s | Review the missed-task recovery option and unsent follow-up. Start a focus timer. |
| 105–120 s | Inspect activity, memory and analytics. Reset the sample workspace when finished. |

The English three-goal example uses local rules. The Telugu example is also available as text. Speech requires live access. Local fallback results are labeled. A timer, a draft or a scheduled block does not prove that an external responsibility was completed.

### Architecture and visuals

```mermaid
flowchart LR
  A[Voice or text] --> B[Supervisor] --> C[Document evidence] --> D[Delay detection]
  D --> E[Plan and schedule] --> F{Review required}
  F -->|Yes| G[Saved preview] --> H[Approve or cancel]
  H -->|Approved| I[Execution]
  F -->|Direct action| I
  I --> J[Verification and memory] --> K[SQL transaction and readback]
  K --> L[Receipt and scoped undo]
```

Three.js loads dynamically. The scene uses a perspective camera, lights and original geometry. Movement pauses offscreen, in hidden tabs and under reduced motion. The HTML controls remain usable without WebGL. Install the updated lockfile with `npm.cmd ci` on Windows before the first build. The Docker frontend stage includes the scene. The local account creator is deliberately excluded from the deployment image.

[Onboarding](assets/3d-chapter1.png) · [Judge overview](assets/3d-dashboard.png) · [Workflow](assets/3d-workflow.png) · [Document](assets/3d-document.png) · [Approval](assets/3d-approval.png) · [Dark](assets/3d-dark.png) · [Mobile](assets/3d-mobile.png)

## Day 4 · Resolution 05

A deadline buried in a message is easy to postpone. KaryaFlow helps the user find the source, schedule a first step and come back with evidence of what happened. The existing LangGraph workflow validates planned slots, checks dependencies and saves the workspace with a version check and database readback. A scheduled block is distinct from a user-confirmed completion.

Open Execution Desk after a task edit or reschedule to undo the latest change. The server checks a single-use identifier and the task, dependency and focus state before restoring the previous task list. Subsequent changes may invalidate undo. History and usage counts remain recorded. The CSV and Markdown previews use the current account's tasks. Keep exported files private.

Administrators land in Administration after sign-in and refresh Use Overview to enter the personal workspace and Administration to return.

Install from the toolbar when Chromium offers a prompt. Without an eligible event use the browser menu or Safari Share → Add to Home Screen. The offline shell cannot process private requests. Reconnect and retry. Close previous tabs to activate a waiting worker.

### Three-minute walkthrough

1. 0–35 seconds. Upload a non-sensitive assignment with an explicit future ISO due date. Ask for actions and compare the extracted line with the original.
2. 35–80 seconds. Review the action and confirm task creation. Open the calendar, then reload to demonstrate persistence.
3. 80–120 seconds. Edit a scheduled block. Open Execution Desk and undo it. Inspect the restored schedule and download the reviewed CSV.
4. 120–155 seconds. Prepare a reviewer follow-up. Show that it remains unsent. Record completion evidence only for work actually completed.
5. 155–180 seconds. Show the updated overview and agent activity. Explain what the server verified and what the user confirmed.

## The problem

Procrastination is often not a lack of goals. It is difficulty deciding where to start, estimating effort, resolving competing deadlines and recovering after a missed plan. A static to-do list leaves those decisions to the user; a chat response does not necessarily create any lasting action.

KaryaFlow AI addresses the hackathon challenge to build an agent that gets everyday tasks done for users. It helps students, job seekers, professionals and people managing daily responsibilities turn natural-language intentions into saved tasks, schedules, focused work and reviewable digital outputs.

## What KaryaFlow does

| Capability | How it helps |
|---|---|
| **Goal understanding** | Accepts natural-language, voice and document-assisted requests; separates supported intents and multiple goals. |
| **Procrastination intelligence** | Uses overdue work, urgency, postponements and focus history to explain delay risk and suggest a manageable next action. |
| **Adaptive planning** | Generates specific steps, priorities and independent deadlines for supported multi-goal scenarios, then reserves non-overlapping blocks. |
| **Agent execution** | Saves schedules, edits and reschedules tasks, provides focus timers, generates email drafts and exports calendar events. |
| **Document intelligence** | Extracts text, deadlines and actions from supported documents; lets users review suggested tasks before adding them. |
| **Personal memory** | Retains relevant goal history when enabled; excludes unrelated recent goals if semantic retrieval fails. |
| **Multilingual workspace** | Supports English and ten Indian language interfaces, language-aware quick actions, translation, speech input and read-aloud features. |
| **Installable PWA** | Responsive workspace with light/dark themes, startup feedback, a four-screen introduction and offline app-shell recovery. |

The agent owns supported **workspace actions**, not the completion of real-world work. Email is draft-only, calendar blocks are internal with ICS export, and the user explicitly records task completion. External or destructive actions must not be claimed as successful without verification and approval where needed.

## Day 3 highlights

- Branded startup splash with initialization feedback and a retry option.
- First-visit, four-screen onboarding in all eleven interface languages; replay available in Settings.
- General-purpose quick actions instead of a hardcoded Telugu exam shortcut.
- Improved mixed-goal planning, deadline extraction, scheduling and separate email intent handling.
- Language preservation when speaking or entering Telugu text.
- Relevant memory filtering and a review-and-add flow for document actions.
- Four additional automated regression tests, bringing the documented local suite to 23 passing cases.

## Product preview

![KaryaFlow AI desktop workspace](assets/desktop.png)

<table><tr><td align="center" width="50%"><strong>Mobile workspace</strong><br/><img src="assets/mobile.png" width="260" alt="Mobile KaryaFlow workspace"/></td><td align="center" width="50%"><strong>Sign in</strong><br/><img src="assets/signin.png" width="460" alt="KaryaFlow sign-in screen"/></td></tr></table>

The screenshots are from the repository’s local demonstration and verification workflow. They do not independently establish hosted Day 3 behavior or live provider success.

## Interface review · 28 December

Open [the local visual comparison](assets/design-review.html) in a browser with the adjacent screenshot folders intact. Choose a page and switch between paired and full-width views. Captures use isolated QA accounts and synthetic documents. Baselines and redesigned captures can have different dates, scroll positions, task states and viewport heights. The original registration image is named signin.png in the before folder.

[Onboarding](assets/tour.png) · [Create account](assets/register.png) · [Sign in](assets/signin.png) · [Overview](assets/screen-0.png) · [Assistant](assets/screen-5.png) · [Execution Desk](assets/screen-9.png) · [Focus](assets/screen-6.png) · [Administration](assets/admin.png) · [Dark administration](assets/admin-dark.png)

Start with the command composer. The next action, today's scheduled completion ratio, focus minutes and current delay risk come from the signed-in account. The daily ring counts completed tasks among tasks scheduled to start today in India. The weekly chart switches between completions, focus minutes grouped by session start day and postponements grouped by the task's current scheduled day. The latter is a snapshot, not a complete historical log of rescheduling events.

The assistant groups open tasks by stored deadline and shows the last recorded workflow beside the composer. Select a workflow stage to visit its workspace. Follow-up drafts and completion receipts remain in Execution Desk. Administrative feature bars show distinct accounts using each feature as a share of current registered accounts. The table supports both identifier search and a feature filter.

## A practical example

> I have an interview tomorrow, an assignment due Friday, and I need to email my professor.

1. The agent separates interview, assignment and email intents.
2. It produces specific tasks with independent deadlines and schedules conflict-free blocks.
3. It generates a reviewable email draft with placeholders rather than sending it.
4. The user chooses a task, starts a focus timer and records completion.
5. The agent verifies the saved state, identifies overdue work and records relevant history.

This mixed English scenario passed the documented local regression test: five actionable tasks, independent deadlines, no overlapping time blocks and a professor email draft. General multi-goal planning uses Sarvam when available; deterministic offline support covers selected intents.

## Architecture

```mermaid
flowchart LR
  UI["React + TypeScript PWA"] --> API["FastAPI"]
  API --> A["Supervisor"] --> B["Documents"] --> C["Delay detection"] --> D["Planning"] --> E["Scheduling"] --> F["Execution"] --> G["Verification"] --> H["Memory"]
  D <--> S["Sarvam AI"]
  H --> DB[("SQLAlchemy / PostgreSQL or SQLite")]
  DB --> A
  T["Opt-in schedule sweep"] --> A
```

The eight LangGraph nodes live in `core.py` and `engine.py`. Provider plans are constrained and validated with Pydantic. Local tools perform writes, and verification checks the resulting state. Per-user workspace revisions use optimistic concurrency and transaction read-back. Request IDs suppress replays with the same ID; submitting the same text as a fresh request can create a new plan. Runs resume from saved workspace state, not from a partially completed graph node.

**Technology stack:** React, TypeScript, Vite, FastAPI, Python, LangGraph, SQLAlchemy, PostgreSQL / SQLite, Sarvam APIs, service worker / PWA, Docker and Render.

### Procrastination Intelligence Engine

The engine combines overdue blocks, open postponements, deadline urgency, open workload, recent late completions, early timer stops and long tasks into a bounded 0–100 scheduling heuristic. It recommends shorter focus sessions when delay risk is high, ranks ready tasks by deadline, priority and delays, and avoids endlessly moving expired or repeatedly delayed tasks. This is not a clinical assessment; review generated schedules and deadlines.

## Sarvam AI integrations

The table records Day 3 **isolated live provider checks** from [HACKATHON_EVIDENCE.md](HACKATHON_EVIDENCE.md), not fabricated integration counters or a guarantee of availability in every account.

| Product | Application use | Day 3 evidence |
|---|---|---|
| Sarvam 105B | Intent and structured planning | Successful rerun; intermittent structured-output failures remain |
| Token Factory | Plan evaluation | Successful evaluation request |
| Sarvam Prism | Priority decisions | Successful decision request |
| Saaras | Voice transcription | Three successful transcriptions |
| Bulbul | Speech generation / read aloud | Three successful audio requests |
| Dictate | Structured notes | Three successful requests with isolated test data |
| Mayura / Sarvam Translate | Multilingual translation | Ten successful translation requests; Mayura not separately tested |
| Document AI | Vision / document extraction | Completed test Vision job |
| Content Studio | Dubbing | Completed test dubbing job; no human quality rating |
| Voice Agents | Optional approval bridge | Local bridge only; external workspace verification pending |
| Cowork | Optional approval bridge | Local bridge only; external connector verification pending |

Nine product categories have observed live successes, including overlapping model infrastructure. Voice Agents and Cowork are **not** counted as verified external integrations. The integration panel shows only requests observed for the current account; individual session failures and untested cards remain possible.

## Language support

English · తెలుగు (Telugu) · हिन्दी (Hindi) · தமிழ் (Tamil) · ಕನ್ನಡ (Kannada) · മലയാളം (Malayalam) · বাংলা (Bengali) · मराठी (Marathi) · ગુજરાતી (Gujarati) · ਪੰਜਾਬੀ (Punjabi) · ଓଡ଼ିଆ (Odia).

The local catalog in `locale.ts` has 150 entries per language, plus command prompts. The mobile browser onboarding and navigation checks covered all eleven interfaces. Native-speaker copy review is pending. User-generated content retains its original wording, and detected speech language does not silently change the interface language.

## Quick start

**Prerequisites:** Python 3.14, Node.js 26, npm and Git (the versions used by the documented project workflow).

Clone and build from PowerShell:

```powershell
git clone https://github.com/krishnasai-cloud/KaryaFlow-AI.git
cd KaryaFlow-AI
python -m venv runtime
runtime\Scripts\python -m pip install -r requirements.txt
npm ci
npm run build
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Edit `.env` locally and add your own `SARVAM_API_KEY` for live AI features. Leave it blank to use the available local rules. Never commit real credentials or prefix a secret with `VITE_`. The local database defaults to SQLite.

```powershell
runtime\Scripts\python deployment.py
```

Open `http://127.0.0.1:8000`. Use a private browser window to experience first-visit onboarding. For frontend development, run `npm run dev` alongside the backend on port 8000.

## Workspace guide

| Workspace | What to try |
|---|---|
| Overview / AI Assistant | Enter a real goal or use a localized quick action; inspect the next action and execution result. |
| My Tasks / Calendar | Switch between month, week and day views, review deadlines, edit time blocks, record completion, or download an ICS calendar export. |
| Focus Studio | Start, pause, resume or stop a focus session. Timers persist on the server. Breaks use the current browser session. Timers never automatically complete a task. |
| Document Intelligence | Upload a small supported file, preview extracted text, inspect excerpts, keywords, dates or a study plan, select Action items and confirm individual additions. |
| Memory Explorer / Analytics | Inspect and manage saved goals; see the local risk calculation and task activity. |
| Agent Activity / Execution Desk | Review execution timings, approvals and receipts. Manage prerequisites, prepare follow-ups and export tasks. |
| Administration | Inspect usage and run authorized integration checks, which may consume credits. |
| Settings / Install App | Switch language or theme, replay onboarding, control memory, enable supported auto-recovery and install the PWA where available. |

## Execution Desk and Administration · 28 December 2026

[Guest example](assets/guest.png) · [Execution Desk](assets/execution-desk.png) · [Administration](assets/admin.png) · [Walkthrough](EXECUTION_DESK.md)

For Resolution 05, the next recommended action must be feasible. Set prerequisites on the Execution Desk. The server rejects cycles and prevents blocked starts, completion and overdue recovery until prerequisites are complete. Prepare a follow-up draft, track a check-in and record a real reply. Nothing is sent externally. Finish with evidence to download a user-confirmed receipt. The plan and calendar exports are available on the desk. Assistant replies and reports can be saved as text.

Try the fictional example from onboarding or sign-in without creating an account. For a real demo, create “Collect project requirements” and “Write proposal”. Block the second on the first. Upload a TXT notice with a future ISO date. In the desk, link an exact excerpt, prepare a draft and complete the first task with a genuine note. Reload to show the unlocked second task and persisted receipt. In Documents, review each proposed action before adding it. An exact action line matching the current document can retain its source excerpt. Link dates separately and confirm ambiguous dates manually.

### Administrator configuration

No default administrator exists. First verify control of a previously registered account. Keep KARYA_ADMIN_USERS blank until then. Set this backend-only variable to the exact existing username or comma-separated verified usernames and restart. Locally use the ignored .env file. On the existing Render service use Environment after approval. Never use a display name supplied by someone else. Public registration rejects reserved names, including case variants. Clear the variable and restart to revoke access. Verify /api/admin returns 403 with a standard session and 200 with the authorized account.

The Administration route combines aggregate usage, masked identifiers and provider tests for the administrator's own workspace. Users retain speech, translation, uploads and audio translation after read-aloud. Raw provider counters and /api/check are restricted. Do not use private user content for verification.

### Data and runtime

React → FastAPI session → LangGraph or validated Execution Desk action → optimistic account update and usage events in one SQL transaction. The existing accounts table retains user work. The new usage_events table records account identifier, category, timestamp and count. No task text, voice, document content, passwords or prompts are stored in analytics. Identifiers containing @ are masked in admin responses. Separate personal records are governed by their existing workspace controls.

Analytics collection begins with deployment. Registration creates a signed-in session. Active means recorded feature activity within the indicated period. Daily bars count feature events, which can include several outcomes from one request. These counts do not measure concurrent presence. Queries exclude records older than 30 days. A minute sweep deletes expired events while the process is running. The administrator table is intended for a small demo population. Admin activity windows cover IST calendar days. Task counters count events in the window, including subsequently removed tasks. Registration and language collection start with this revision. Language counts cover successful agent commands and the failure counter covers handled workflow HTTP errors. Provider timing covers the most recent measured API call for each supported card.

## Verification and testing

Day 4 passed 47 backend tests, the production build, TypeScript validation and the Edge smoke suite. See [Day 4 evidence](HACKATHON_EVIDENCE.md) and [remaining work](BUILD_STATUS.md).

| Check | Day 3 documented result |
|---|---|
| Python automated regression suite | 23 passed (offline/local) |
| React production build and TypeScript | Passed |
| Edge browser smoke testing | Passed: mobile and desktop navigation, onboarding, authentication, focus and offline recovery |
| Eleven language interfaces | Browser checks passed; linguistic accuracy not independently established |
| PostgreSQL 17.12 persistence | Local restart verification passed |
| Live provider checks | Nine categories with successful requests; intermittent 105B failures documented |
| Docker container execution / hosted Day 3 smoke test | Pending as of the Day 3 report |

```powershell
runtime\Scripts\python -m unittest -v
npm run build
runtime\Scripts\python smoke.py
```

The smoke script uses an isolated database and installed Edge with provider access disabled.

The optional `runtime\Scripts\python probe.py` probe checks 105B, embeddings, translation and speech synthesis. For end-to-end provider checks, run `runtime\Scripts\python live_products.py audio` followed by translate, listen, dictate, vision, memory, matrix, recheck and studio as separate arguments in separate runs. Run these in an isolated checkout with test data. They write local fixtures and use provider credits. See the [Sarvam quickstart](https://docs.sarvam.ai/api/getting-started/quickstart). The `verify_*.mjs` scripts can also consume credits.

## Deployment on Render

Before publishing, review the files and back up PostgreSQL. Keep one Render instance and the existing database. The database role needs CREATE TABLE and CREATE INDEX permissions at first startup. Keep the Dockerfile and root build context. No new service is required. Check /api/health, both roles, task persistence and the date of the latest provider evidence after redeploying.

**Existing service:** [karyaflow-589u.onrender.com](https://karyaflow-589u.onrender.com). The Docker image serves the React production build and FastAPI together. Render provides `PORT`; the production launcher runs a single worker and uses persistent PostgreSQL.

Use the existing service and database. Preserve the private runtime settings:

| Variable | Configuration |
|---|---|
| `SARVAM_API_KEY` | Existing private Sarvam credential |
| `DATABASE_URL` | Existing PostgreSQL connection (private) |
| `KARYA_ENV` | `production` |
| `SECURE_COOKIE` | `1` |
| `PORT` | Value supplied by Render |

The repository has manual deployment configured. Deploy the reviewed commit using the [Render deployment workflow](https://render.com/docs/deploys), then confirm `/api/health` returns HTTP 200 with `ready: true`, verify HTTPS sign-in, create a test task, reload and check persistence. Do not create a second service or database for this update.

The free instance can sleep, so autonomous background recovery cannot run continuously. The splash is displayed only after the frontend loads, not during the hosting provider’s cold start. Free PostgreSQL has a limited lifetime; back up data before expiry. See [Render free tier limitations](https://render.com/docs/free).

## Security and responsible use

- Password hashing, HttpOnly sessions, secure cookies in production and per-user database isolation.
- Structured planner output validation, request deduplication, and confirmation for destructive actions.
- File upload restrictions: PDF, TXT, PNG, JPEG and DOCX up to 5 MB; four retained files per account. Local extraction reads plain text, PDF text through pypdf or DOCX paragraphs. Scans require Vision. Each file retains up to 24,000 characters. Source numbers identify up to four 1,200-character chunks from the latest document.
- Uploaded document instructions are treated as untrusted data. Commands, audio, documents and relevant context may be transmitted to Sarvam for provider-backed features. Remove sensitive documents before unrelated goals. Model outputs cannot send messages, delete tasks or mark work done.
- API credentials are server-side. Local account/IP rate controls limit selected requests; the per-account hosted provider-triggering action cap is 60 per hour and resets on restart. One action may invoke multiple upstream requests.
- This is a hackathon prototype, not hardened production software for broad public access. Review registrations, API credit exposure, uploaded information and backups before wider release.

## API overview

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | Readiness |
| `POST /api/auth` | Register or sign in using name, password and register flag |
| `GET /api/state` | Authenticated workspace state |
| `POST /api/run` | Multipart JSON payload and optional document |
| `GET /api/stage` | Active graph node |
| `GET /api/calendar` | Calendar export |
| `POST /api/listen` | Audio input |
| `POST /api/check` | Administrator-triggered integration verification |
| `POST /api/logout` | Revoke session |

POST requests use `X-Flow: 1`; authenticated operations use the returned HttpOnly session cookie. Example agent payload: `{"op":"agent","text":"Prepare for an interview","lang":"en"}`.

## Build journey

| Day | Deliverables |
|---|---|
| Day 1 — 25 Dec | Core multilingual productivity workspace, agent workflow and integrations |
| Day 2 — 26 Dec | Adaptive scheduling, PWA recovery, testing and deployment readiness; Render service launched |
| Day 3 — 27 Dec | Onboarding, general-purpose quick actions, multilingual multi-goal planning, memory and document actions; local verification completed |
| Day 4 — 28 Dec | Execution Desk, schedule undo, exports, administrator analytics, voice workflow verification and PWA improvements |
| Day 5 — 29 Dec | Interactive Three.js scenes, review checkpoints, document evidence, work preferences and scoped judge demonstration |

**Next:** hosted verification after approval, investigate intermittent provider failures, expand deterministic multi-goal support, validate physical-device installation, and configure authorized external Voice Agents / Cowork connectors if access is available.

See [detailed evidence](HACKATHON_EVIDENCE.md), [build status](BUILD_STATUS.md) and [archive audit](ARCHIVE_AUDIT.md) for supporting records.

## Project limitations

The agent cannot send emails, complete physical tasks, guarantee generated deadlines or run continuously when a free hosting instance is asleep. Offline support covers the app shell and selected local rules, not offline access to all provider features. Native translation review, physical device checks, external connector verification and fully hosted Day 3 end-to-end tests are outstanding. Intermittent 105B structured-output failures may require retrying or a clearly labelled local fallback. Review important outputs before relying on them.

## Optional voice and workspace connectors

The [Voice Agents API tool](https://docs.sarvam.ai/voice-agents/build/tools/https-tool) can call a private HTTP integration. For Cowork, first confirm the workspace supports an appropriate connector. The [Managed Agents custom API](https://docs.sarvam.ai/managed-agents/features/custom-apis) is a separate documented interface and does not establish Cowork access.

For one trusted workspace per connector, set KARYA_VOICE_USER and KARYA_VOICE_TOKEN or KARYA_COWORK_USER and KARYA_COWORK_TOKEN privately. Use an existing account name and a distinct random token of at least 32 characters. Use POST /api/bridge/voice or /api/bridge/cowork over HTTPS with X-Flow set to 1, Authorization set to Bearer followed by the connector token, and JSON content type. Store auth in the connector's credential vault. Never use the Sarvam provider key as a bridge token. Restrict access to the account owner because review shares task titles and scheduling data.

Send `{"action":"review"}` to inspect current work. Send `{"action":"study","goal":"Prepare for the exam"}` to queue an approval. The other actions are task and reschedule. Verify the pending item in KaryaFlow and approve or cancel it. Only count the product after a genuine authorized provider round trip.

## Previous deployment notes

The Northflank instructions below are historical preparation, not the active deployment configuration. Use the existing Render service above.

<details>
<summary>Historical Northflank sandbox guide</summary>

## Northflank Developer Sandbox (historical alternative)

This is a single-origin application. The Node 26 build stage compiles the React PWA. The unprivileged Python 3.14 stage serves the resulting dist directory and FastAPI routes together. No separate frontend service, persistent filesystem or cron is required.

### Local preflight

With Docker available, run `docker build --pull -t karyaflow:local .`. Supply a disposable PostgreSQL URL reachable from inside Docker and the Sarvam credential privately through the parent environment. Run `docker run --rm -p 127.0.0.1:8000:8000 -e DATABASE_URL -e SARVAM_API_KEY karyaflow:local`. Check `http://127.0.0.1:8000/api/health`. Use HTTPS to verify production login.

### After explicit deployment approval

1. Review and publish only intended files to a connected repository. Choose [Sandbox Free](https://northflank.com/pricing) and a project named karyaflow. This application needs one of two service slots and the one available addon. Use only resources displayed at zero cost. Stop if a paid plan, storage upgrade or additional purchase is required.
2. Add [PostgreSQL](https://northflank.com/docs/v1/application/databases-and-persistence/deploy-databases-on-northflank/deploy-postgresql-on-northflank) named karyaflow-db, version 17 if available. Use the included compute and disk, one instance, no public networking. Keep the generated database name, credentials and connection parameters. Wait for readiness.
3. Create a runtime secret group. Link the addon’s internal POSTGRES_URI under the alias DATABASE_URL. Add SARVAM_API_KEY as a private runtime secret. Include KARYA_ENV=production, SECURE_COOKIE=1 and PORT=8000. Scope the group to the application service. Never pass secrets to Vite, Docker build arguments or source control.
4. Create a **Combined Service** named karyaflow from the reviewed branch. Select [Dockerfile](https://northflank.com/docs/v1/application/build/build-with-a-dockerfile), file /Dockerfile, context /, final stage, free build and runtime resources, one instance. Use the group above. Leave command and arguments empty to run python deployment.py. This starts one Uvicorn worker for engine:app on 0.0.0.0 with PORT defaulting to 8000. Disable automatic releases if manual approval is needed.
5. Set one [public HTTP port](https://northflank.com/docs/v1/application/network/configure-ports) named http, internal port 8000 with platform HTTPS. Set HTTP readiness to GET /api/health on 8000, initial delay 45s, interval 30s, timeout 5s and failure threshold 3. Confirm zero cost before creating. Service creation may start a build immediately.
6. Verify HTTPS root, HTTP 200 and {"ready":true} at /api/health, then register a test account. Add a task, restart and confirm it persists. Inspect CPU, memory and restart counts while uploading a small syllabus. Reduce workload or stop if limits are exceeded. The published resource counts alone cannot certify RAM or CPU fit.
7. Tables are initialized automatically. Existing SQLite accounts are not copied. Back up and plan data migration separately. Keep one scheduler instance. Use HTTPS and review registration, provider credit limits and backups before wider access.

</details>

---

<div align="center">
  <p><strong>Built by Krishnasai Allu</strong></p>
  <p><a href="https://github.com/krishnasai-cloud">GitHub profile</a> · <a href="https://www.sarvam.ai/year-end-hackathon">Sarvam Year-End Hackathon</a></p>
  <p>From intention to action.</p>
</div>
