<div align="center">
  <img src="assets/logo.png" width="112" alt="KaryaFlow AI logo" />
  <h1>KaryaFlow AI</h1>
  <p><strong>From intention to action.</strong></p>
  <p>A multilingual agentic productivity workspace for turning everyday goals into manageable, verifiable actions.</p>
  <p><a href="https://karyaflow-589u.onrender.com"><strong>Open the app</strong></a> · <a href="#quick-start">Get started</a> · <a href="HACKATHON_EVIDENCE.md">Verification evidence</a> · <a href="BUILD_STATUS.md">Build status</a></p>
  <p><strong>Sarvam Year-End Hackathon 2026 · Resolution 05 — Stop Procrastinating</strong></p>
</div>

---

> **Day 3 release candidate — 27 December 2026.** Source code is published on GitHub. The existing Render service was last verified on the Day 2 commit; redeploy the reviewed Day 3 code and verify the hosted user journey before claiming the new release is live.

| Automated tests | Language interfaces | Sarvam product categories | Persistence |
| :---: | :---: | :---: | :---: |
| **23 passing locally** | **11 checked in browser** | **9 with live success evidence** | **Local PostgreSQL restart verified** |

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

The mobile browser onboarding and navigation checks covered all eleven interfaces. Native-speaker copy review is pending. User-generated content retains its original wording, and detected speech language does not silently change the interface language.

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
| My Tasks / Calendar | Review deadlines, edit time blocks, record completion, or download an ICS calendar export. |
| Focus Studio | Start, pause, resume or stop a focus session. Timers never automatically complete a task. |
| Document Intelligence | Upload a small supported file, select Action items and confirm individual additions. |
| Memory Explorer / Analytics | Inspect and manage saved goals; see the local risk calculation and task activity. |
| Agent Activity / Integrations | Review actual execution receipts and initiate provider checks. Checks may consume credits. |
| Settings / Install App | Switch language or theme, replay onboarding, control memory, enable supported auto-recovery and install the PWA where available. |

## Verification and testing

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

The smoke script uses an isolated database and installed Edge with provider access disabled. Optional live checks such as `probe.py`, `live_products.py` and the `verify_*.mjs` scripts can use API credits; run them with isolated test data and consult [the evidence log](HACKATHON_EVIDENCE.md) for their scope.

## Deployment on Render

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
- File upload restrictions: PDF, TXT, PNG, JPEG and DOCX up to 5 MB; four retained files per account, with bounded extracted text and context.
- Uploaded document instructions are treated as untrusted data. Commands, audio, documents and relevant context may be transmitted to Sarvam for provider-backed features.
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
| `POST /api/check` | User-triggered integration verification |
| `POST /api/logout` | Revoke session |

POST requests use `X-Flow: 1`; authenticated operations use the returned HttpOnly session cookie. Example agent payload: `{"op":"agent","text":"Prepare for an interview","lang":"en"}`.

## Build journey

| Day | Deliverables |
|---|---|
| Day 1 — 25 Dec | Core multilingual productivity workspace, agent workflow and integrations |
| Day 2 — 26 Dec | Adaptive scheduling, PWA recovery, testing and deployment readiness; Render service launched |
| Day 3 — 27 Dec | Onboarding, general-purpose quick actions, multilingual multi-goal planning, memory and document actions; local verification completed |

**Next:** hosted Day 3 verification, investigate intermittent provider failures, expand deterministic multi-goal support, validate physical-device installation, and configure authorized external Voice Agents / Cowork connectors if access is available.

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


## Execution Desk (proposed enhancement)

The Execution Desk under **My tasks** brings task dependencies, root-blocker
triage, explicit check-ins, source-linked deadlines and user-confirmed
completion receipts into the existing agent workspace.

- Choose prerequisites for a task. Cycles and other-account IDs are rejected;
  blocked tasks are excluded from next-task recommendations and overdue
  rescheduling, and the API rejects attempts to complete or start them.
- Prepare an editable-by-input follow-up text with an explicit check-in date;
  download the draft, and record a response once received. No email or call is
  automatically made, and a draft does not count as a sent message.
- Link a task to a verbatim excerpt from an uploaded document. A single explicit
  ISO date can be extracted; other dates require user confirmation, and dates
  inconsistent with the schedule are rejected.
- Complete an unblocked task with evidence text and download a receipt.
  Receipts are user-confirmed, not independently verified external outcomes.
- A no-account interactive sample demonstrates prerequisite resolution; it is
  fictional, uses no live AI calls, and never changes a real workspace.

Read [Execution Desk evidence and limits](EXECUTION_DESK.md) for test commands
and the review checklist. The existing Sarvam-powered assistant and document
extraction remain the inputs to this workflow.
