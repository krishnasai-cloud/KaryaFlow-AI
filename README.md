<div align="center">
  <img src="assets/logo.png" width="96" alt="KaryaFlow AI logo" />
  <h1>KaryaFlow AI</h1>
  <h3>From intention to action.</h3>
  <p>A multilingual, agentic productivity workspace that turns overwhelming goals into practical, reviewable and verifiable actions.</p>
  <p><strong>Sarvam AI Year-End Hackathon 2026 · Resolution 05 — Stop Procrastinating</strong></p>
  <p>
    <a href="https://youtu.be/qAoC2BCYFOU"><img alt="Watch final project video" src="https://img.shields.io/badge/WATCH_FINAL_VIDEO-FF0000?style=for-the-badge&logo=youtube&logoColor=white" /></a>
    <a href="https://karyaflow-589u.onrender.com"><img alt="Launch live demo" src="https://img.shields.io/badge/LAUNCH_LIVE_DEMO-5146BE?style=for-the-badge&logo=render&logoColor=white" /></a>
    <a href="#two-minute-judge-demo"><img alt="Judge demo guide" src="https://img.shields.io/badge/JUDGE_DEMO-NO_PASSWORD-008F91?style=for-the-badge" /></a>
    <a href="HACKATHON_EVIDENCE.md"><img alt="QA and provider evidence" src="https://img.shields.io/badge/QA_%26_EVIDENCE-182136?style=for-the-badge" /></a>
  </p>
  <a href="https://karyaflow-589u.onrender.com"><img src="assets/3d-welcome.png" width="100%" alt="Actual KaryaFlow AI home with the interactive purple and teal 3D assistant orb, calendar, checklist, clock and microphone" /></a>
  <p><em>Click the actual project screenshot to explore the interactive Three.js experience.</em></p>
  <p><a href="#final-working-project-video--judge-showcase">Final video</a> · <a href="#the-product">Product</a> · <a href="#two-minute-judge-demo">Judge demo</a> · <a href="#visual-experience">Gallery</a> · <a href="#agent-architecture">Architecture</a> · <a href="#sarvam-ai-integrations">Sarvam</a> · <a href="#quick-start">Setup</a> · <a href="#verification">Verification</a></p>
</div>

## Final working project video — Judge showcase

<div align="center">
  <a href="https://youtu.be/qAoC2BCYFOU"><img src="https://img.youtube.com/vi/qAoC2BCYFOU/hqdefault.jpg" width="720" alt="Watch the final KaryaFlow AI project demonstration on YouTube" /></a>
  <p><a href="https://youtu.be/qAoC2BCYFOU"><img src="https://img.shields.io/badge/WATCH_FINAL_DEMO-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch final demo on YouTube" /></a></p>
  <p><strong>Dear judges, start here to see KaryaFlow AI in action.</strong></p>
</div>

Discover how KaryaFlow AI transforms everyday responsibilities into actionable plans through multilingual agentic intelligence, human-approved execution, focus tools and productivity tracking.

**Watch the [final working project video](https://youtu.be/qAoC2BCYFOU), then experience the [live application](https://karyaflow-589u.onrender.com) using Try Judge Demo — no credentials required.**

| Automated backend QA | Language interfaces | Sarvam evidence | Hosted release |
| :---: | :---: | :---: | :---: |
| **56 tests passed** (local) | **11** browser-checked | **8 live + 1 historical** category | **Live · `f92b7c2`** |

> **Day 5 · 29 December 2026.** The final application release was published to GitHub and deployed on Render. A subsequent public smoke check returned HTTP 200 for the homepage, health endpoint, JS/CSS, PWA manifest, passwordless demo login and authenticated workspace state with six tasks. Unauthenticated state correctly returned 401. These are HTTP/API checks, not a complete hosted browser or provider test.

## The product

People often know what they need to finish, but competing deadlines, uncertainty about where to start and missed plans create friction. Static task lists organize responsibilities; chat answers often stop before creating a lasting action.

**KaryaFlow AI closes that gap:** describe your goals, preview a realistic plan, approve supported actions, verify what changed in your workspace and recover from delays. It is built for students, job seekers, professionals, freelancers and everyday productivity.

| If you are… | Say something like… | KaryaFlow helps you… |
|---|---|---|
| A student | “I have an assignment tomorrow and an exam in two days.” | Prioritize each deadline and schedule focused study blocks. |
| A job seeker | “Prepare me for an interview next week.” | Break preparation into practical steps; clarify missing dates. |
| A professional | “I need to finish my report and follow up with a reviewer.” | Plan a manageable next step and prepare an unsent follow-up draft. |
| A freelancer | “Help me recover a missed client task.” | Suggest a revised schedule; preserve prerequisites and allow scoped undo. |

### What makes it agentic?

The assistant does not merely return a checklist. LangGraph orchestrates intent, document evidence, delay detection, planning, scheduling, execution, verification and memory. Supported review flows save a preview before approval; verified workspace writes produce a receipt. A draft, timer or schedule is **not** proof of external work being complete.

<p align="center"><img src="assets/3d-workflow.png" width="100%" alt="AI Assistant with agent execution workflow" /></p>

## Two-minute judge demo

<div align="center">
  <a href="https://karyaflow-589u.onrender.com"><img alt="Open judge demo" src="https://img.shields.io/badge/OPEN_KARYAFLOW_AI-START_DEMO-6246EA?style=for-the-badge&logoColor=white" /></a>
  <p><strong>No registration. No password. No administrator credentials.</strong></p>
</div>

1. Open the [live application](https://karyaflow-589u.onrender.com) in a private browser window. A cold start may take extra time.
2. Choose **Try Judge Demo** on Welcome, Sign in or Create account.
3. Explore the isolated sample workspace and follow the built-in guided walkthrough.

<table>
  <tr>
    <td width="50%" align="center"><strong>Sign in · Judge Demo</strong><br/><img src="assets/3d-demo-signin.png" width="100%" alt="Passwordless Try Judge Demo below sign-in" /></td>
    <td width="50%" align="center"><strong>Create account · Judge Demo</strong><br/><img src="assets/3d-register.png" width="100%" alt="Registration page with judge access" /></td>
  </tr>
</table>

![Sample judge dashboard with navigation, next suggested action, delay risk and guided controls](assets/3d-dashboard.png)

| Time | What to demonstrate | What to observe |
|---|---|---|
| 0–15s | Open the dashboard | Seeded assignment, delay risk and next best action. |
| 15–40s | Select **Try a goal** | Multiple goals, distinct deadlines and a date that needs clarification. |
| 40–60s | Preview → Approve → Undo | Six locally planned blocks, saved state and scoped restoration. |
| 60–85s | Open **Sample document** | Original source excerpt, confirmed date, editable title and task creation. |
| 85–105s | Recover missed work and start focus | Revised schedule, unsent follow-up and timer. |
| 105–120s | Open activity, memory and analytics | Receipts, progress and saved context; reset when finished. |

> Demo workspaces use synthetic sample data and expire after 30 minutes. Refresh preserves the current session; Reset Demo restores samples, and sign-out deletes the temporary workspace. Use separate browser profiles or private contexts for simultaneous sessions. Please do not enter private information. The sample three-goal scenario uses labelled local rules; live provider access may vary.

## Visual experience

Five interactive onboarding chapters explain the problem, daily scenarios, agent workflow, languages and demo. The original purple-and-teal assistant is rendered with Three.js geometry, lights, materials and a perspective camera. The scene is lazy-loaded; movement pauses offscreen, in hidden tabs and with reduced-motion preference. HTML controls and fallback visuals remain usable without WebGL.

<table>
  <tr>
    <td width="50%" align="center"><strong>01 · The problem</strong><br/><img src="assets/3d-chapter1.png" width="100%" alt="3D onboarding chapter about procrastination" /></td>
    <td width="50%" align="center"><strong>02 · Everyday use cases</strong><br/><img src="assets/3d-chapter2.png" width="100%" alt="3D everyday scenarios" /></td>
  </tr>
  <tr>
    <td align="center"><strong>03 · Agent workflow</strong><br/><img src="assets/3d-chapter3.png" width="100%" alt="3D explanation of the agent workflow" /></td>
    <td align="center"><strong>04 · Multilingual experience</strong><br/><img src="assets/3d-chapter4.png" width="100%" alt="Multilingual onboarding" /></td>
  </tr>
</table>

<details>
<summary><strong>Explore chapter 5 and the visual redesign timeline</strong></summary>

![Guided sample workspace onboarding](assets/3d-chapter5.png)

| Earlier visual design | Immersive 3D redesign |
| :---: | :---: |
| [Welcome](assets/pre-webgl/tour.png) | [3D welcome](assets/3d-welcome.png) |
| [Dashboard](assets/pre-webgl/screen-0.png) | [Judge dashboard](assets/3d-dashboard.png) |
| [Assistant](assets/pre-webgl/screen-5.png) | [Agent workflow](assets/3d-workflow.png) |
| [Mobile](assets/pre-webgl/compact-0.png) | [3D mobile](assets/3d-judge-mobile.png) |

</details>

<table>
  <tr>
    <td width="64%" align="center"><strong>Dark theme</strong><br/><img src="assets/3d-dark.png" width="100%" alt="KaryaFlow AI dark theme" /></td>
    <td width="36%" align="center"><strong>Mobile</strong><br/><img src="assets/3d-judge-mobile.png" width="260" alt="Responsive mobile judge workspace" /></td>
  </tr>
</table>

All gallery images are repository captures of the actual application in sample QA workspaces, not production usage statistics or concept mockups. The interactive 3D experience runs in the live app; GitHub displays static screenshots.

## Workspace capabilities

| Workspace | What you can do |
|---|---|
| **Overview** | See the next best action, today’s tasks, focus, delay risk and weekly progress. |
| **AI Assistant** | Enter goals by text or supported speech, attach documents, generate plans and review proposed actions. |
| **My Tasks** | Create, edit, prioritize and explicitly complete tasks. |
| **Execution Desk** | Review approvals and receipts, manage prerequisites, recover schedules, prepare follow-up drafts, export and undo supported edits. |
| **Calendar** | View day, week and month schedules; export ICS events. |
| **Focus Studio** | Start, pause, resume or stop focus sessions. Timers never automatically complete tasks. |
| **Document Intelligence** | Extract text and relevant actions, review exact source excerpts, confirm deadlines and add selected tasks. |
| **Memory Explorer** | Inspect and manage relevant saved goals and preferences. |
| **Analytics** | Review completions, focus and postponement activity. |
| **Agent Activity** | Inspect the recorded workflow and execution timing. |
| **Settings** | Change language/theme, manage working hours, focus length, quiet hours, memory and opt-in check-ins. |
| **Install App** | Install the responsive PWA where supported; recover the app shell offline. |
| **Administration** (authorized only) | Inspect aggregate usage, masked identifiers and provider checks. |

### Document intelligence → verified execution

<table>
  <tr>
    <td width="50%" align="center"><strong>Read the source</strong><br/><img src="assets/3d-document.png" width="100%" alt="Document intelligence with original source excerpt" /></td>
    <td width="50%" align="center"><strong>Review before acting</strong><br/><img src="assets/3d-approval.png" width="100%" alt="Schedule proposal awaiting approval" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Execution Desk</strong><br/><img src="assets/execution-desk.png" width="100%" alt="Task execution desk with receipts and follow-ups" /></td>
    <td align="center"><strong>Prerequisites and evidence controls</strong><br/><img src="assets/3d-receipt.png" width="100%" alt="Execution Desk with prerequisite, follow-up, source deadline and finish-with-evidence controls" /></td>
  </tr>
</table>

The agent treats uploaded content as untrusted data. For supported document actions it retains source evidence, validates the document hash and asks the user to confirm dates. A planned task is distinct from actual completion. Approvals expire and reject replay; undo applies only to supported schedule changes and can be invalidated by later edits.

### Procrastination intelligence

The bounded 0–100 delay-risk heuristic considers overdue blocks, deadline urgency, workload, postponements, timer stops and late completions. It ranks ready tasks, suggests smaller focus sessions when useful and avoids repeatedly shifting expired or blocked work. It is a productivity heuristic, not a medical assessment.

## Agent architecture

```mermaid
flowchart TD
    U["Text / voice / documents"] --> UI["React + TypeScript + Three.js PWA"]
    UI --> API["FastAPI · authenticated session"]
    API --> S["Supervisor · understand intent"]
    S --> DOC["Document evidence"]
    DOC --> RISK["Delay detection"]
    RISK --> PLAN["Plan and schedule"]
    PLAN <--> SAR["Sarvam AI · structured output"]
    PLAN --> REVIEW{"Review required?"}
    REVIEW -->|Yes| PRE["Saved preview"]
    PRE --> APPROVAL{"User approves?"}
    APPROVAL -->|No| STOP["Cancel · no proposed write"]
    APPROVAL -->|Yes| EXEC["Execute supported action"]
    REVIEW -->|Direct supported action| EXEC
    EXEC --> VERIFY["Verify and remember"]
    VERIFY --> DB[("SQLAlchemy · PostgreSQL / SQLite")]
    DB --> RECEIPT["Readback · receipt · scoped undo"]
    DB --> S
    BRIDGE["Private Voice / Cowork bridge"] --> API
    classDef front fill:#5146be,stroke:#9b8dff,color:#fff;
    classDef ai fill:#195e70,stroke:#25c2ca,color:#fff;
    classDef data fill:#253047,stroke:#8798bc,color:#fff;
    class UI,S,PLAN,PRE front;
    class SAR,VERIFY,RECEIPT ai;
    class API,DB,BRIDGE data;
```

The eight LangGraph nodes are implemented in `core.py` and `engine.py`. Pydantic validates structured plans; local tools perform supported operations. Optimistic workspace revisions, transactions and readback help verify saved state. Request identifiers suppress replays of the same ID, not all future requests with identical text. Runs resume from stored workspace state, not an arbitrary graph checkpoint.

### Technology stack

<div align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-182136?style=for-the-badge&logo=threedotjs&logoColor=white" />
  <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img alt="LangGraph" src="https://img.shields.io/badge/LangGraph-5146BE?style=for-the-badge" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img alt="Sarvam AI" src="https://img.shields.io/badge/Sarvam_AI-8B5CF6?style=for-the-badge" />
</div>

| Layer | Implementation |
|---|---|
| Interface | React, TypeScript, Vite, Three.js, Tailwind CSS, Lucide, Recharts |
| Backend | Python, FastAPI, LangGraph, Pydantic, SQLAlchemy |
| Intelligence | Sarvam AI models and APIs; labelled deterministic fallback for selected intents |
| Storage | Local SQLite; hosted PostgreSQL |
| Delivery | PWA/service worker, Docker, Render |
| Verification | Python unittest, TypeScript, Playwright / Edge |

## Sarvam AI integrations

The table distinguishes actual provider responses from local bridge tests and historical evidence. Categories overlap (Token Factory includes model APIs). The latest evidence uses synthetic samples; it is not a claim of perfect human-language accuracy or uninterrupted provider access.

| Product | What it adds | Documented evidence |
|---|---|---|
| Sarvam 105B | Intent understanding and structured planning | Live HTTP 200; approved saved blocks; a task-count mismatch and intermittent failures documented |
| Token Factory | Model-backed plan review | Live successful evaluation |
| Prism | Priority decisions | Live successful decisions |
| Saaras | Speech-to-text | Live Telugu synthetic audio transcription; intermittent subsequent timeouts |
| Bulbul | Read-aloud / speech synthesis | Live audio response |
| Dictate | Structured dictation | Live Hindi synthetic audio transcription; intermittent subsequent timeouts |
| Mayura / Translate | Multilingual translation | Live Telugu-to-English request |
| Document AI | Vision and document extraction | Live completed synthetic document job |
| Content Studio | Dubbing | Historical completed English-to-Hindi job; not rerun on final day |
| Voice Agents | Private productivity coach bridge | Local review, proposal, approval and storage verified; hosted provider round trip pending |
| Cowork | Private productivity workspace bridge | Local review, proposal, approval and storage verified; hosted provider round trip pending |

See [detailed provider evidence and test scope](HACKATHON_EVIDENCE.md) and the [Sarvam documentation](https://docs.sarvam.ai/). No mocked provider results are counted as live successes. Provider requests may consume credits.

### Language support

| | | |
|---|---|---|
| English | తెలుగు · Telugu | हिन्दी · Hindi |
| தமிழ் · Tamil | ಕನ್ನಡ · Kannada | മലയാളം · Malayalam |
| বাংলা · Bengali | मराठी · Marathi | ગુજરાતી · Gujarati |
| ਪੰਜਾਬੀ · Punjabi | ଓଡ଼ିଆ · Odia | |

Eleven interface languages passed browser navigation checks. `locale.ts` provides the local catalog. Some newer settings, administration and demo guidance remain English; native-speaker review is pending. User-generated wording is preserved, and detected speech language does not silently switch the interface language.

## Quick start

**Prerequisites:** Git, Python 3.14, Node.js 26 and npm (the documented development versions).

```powershell
git clone https://github.com/krishnasai-cloud/KaryaFlow-AI.git
cd KaryaFlow-AI
python -m venv runtime
runtime\Scripts\python -m pip install -r requirements.txt
npm ci
npm run build
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Edit the ignored `.env` file to supply your own `SARVAM_API_KEY` for live features. Leave it blank to use available local rules. Do not commit secrets or prefix them with `VITE_`. The local database defaults to SQLite.

```powershell
runtime\Scripts\python deployment.py
```

Open **http://127.0.0.1:8000**. For a separate Vite frontend development server, run `npm run dev` alongside the backend on port 8000.

<details>
<summary><strong>Configuration and production deployment</strong></summary>

The existing Render service runs the Docker-built React frontend and FastAPI backend on a single origin. Render supplies the port; the production launcher uses one worker and persistent PostgreSQL. The repository has manual deployment configured.

| Environment variable | Purpose |
|---|---|
| `SARVAM_API_KEY` | Private provider credential |
| `DATABASE_URL` | Private PostgreSQL connection (SQLite default locally) |
| `KARYA_ENV` | Set to `production` in production |
| `SECURE_COOKIE` | Set to `1` under production HTTPS |
| `PORT` | Render-supplied port |
| `KARYA_ADMIN_USERS` | Verified existing usernames, comma-separated; blank disables administration |
| `KARYA_VOICE_USER`, `KARYA_VOICE_TOKEN` | Optional private bridge account and distinct bearer secret |
| `KARYA_COWORK_USER`, `KARYA_COWORK_TOKEN` | Optional private bridge account and distinct bearer secret |

Keep credentials in private environment configuration. Use the existing service and database, back up PostgreSQL, and ensure the database role can create required tables and indexes at startup. Deploy reviewed application changes, then verify `/api/health`, HTTPS login and persistence. Do not create an additional service just for a README change.

The free instance may sleep; background recovery cannot operate continuously while it is asleep. Free PostgreSQL has a limited lifetime. Back up before expiry.

</details>

<details>
<summary><strong>Private Voice Agents and Cowork setup</strong></summary>

The bridges are privately scoped to one trusted KaryaFlow account per connector. Keep them away from public callers and personal accounts. Use separate fresh random secrets of at least 32 characters; store them in your provider credential vault, never in the repository.

| Bridge | HTTP endpoint |
|---|---|
| Voice Agents | `POST /api/bridge/voice` |
| Cowork | `POST /api/bridge/cowork` |

Configure HTTPS, `Authorization: Bearer <private-connector-token>`, `X-Flow: 1` and `Content-Type: application/json`. Use an authorized existing account, and check the external workspace supports the HTTP tool before attaching it. These REST bridges are not MCP servers.

```json
{"action":"review"}
```

To propose a study plan:

```json
{"action":"study","goal":"Prepare for the exam"}
```

Supported actions are `review`, `task`, `study`, `reschedule`. Task and study require a nonblank goal of up to 240 characters. Proposals return `awaiting_user_approval`; approve or cancel in the matched KaryaFlow account. Verify saved state before claiming success. Local review/proposal/approval tests passed for independent synthetic test accounts. Hosted accounts and live authorized external invocations still need verification.

[Voice Agents HTTP tools](https://docs.sarvam.ai/voice-agents/build/tools/https-tool) · [Cowork connector reference](https://docs.sarvam.ai/changelog/2026/11/30)

</details>

<details>
<summary><strong>API and project structure</strong></summary>

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | Readiness |
| `POST /api/auth` | Sign in or register |
| `POST /api/demo/login` | Create isolated temporary judge workspace |
| `GET /api/state` | Authenticated workspace state |
| `POST /api/run` | Multipart JSON payload and optional document |
| `GET /api/stage` | Active agent node |
| `GET /api/calendar` | Calendar export |
| `POST /api/listen` | Voice input |
| `POST /api/check` | Authorized integration verification |
| `POST /api/logout` | Revoke session |

POST requests use `X-Flow: 1` where required, and authenticated app operations use the HttpOnly session cookie. Example agent payload: `{"op":"agent","text":"Prepare for an interview","lang":"en"}`.

```text
KaryaFlow-AI/
├── main.tsx              # React workspace and authentication
├── universe.ts           # Original Three.js scene
├── style.css             # Responsive visual design
├── locale.ts             # Multilingual catalog
├── core.py               # Agent orchestration and planning
├── engine.py             # FastAPI, sessions and persistence
├── execution_desk.py     # Reviews, receipts and execution tools
├── products.py           # Sarvam product integrations
├── deployment.py         # Runtime launcher
├── create_demo.py        # Local legacy demo account helper
├── Dockerfile            # Production build and runtime
├── render.yaml           # Render blueprint
├── assets/              # Real UI screenshots and branding
├── test_flow.py          # Regression tests
├── smoke.py              # Isolated browser smoke runner
├── verify_judge.py       # Judge verification runner
└── HACKATHON_EVIDENCE.md  # Detailed verification history
```

</details>

## Verification

| Check | Status | Scope |
|---|---|---|
| Backend regression | **56 passed** | Local final suite, 0 failures |
| TypeScript / production Vite build | **Passed** | Local final build; nonblocking warnings remain |
| Edge WebGL and judge walkthrough | **Passed** | Local automation with synthetic data and SwiftShader |
| Responsive layout | **Passed** | 360, 390, 768, 1024 and 1440 px checks |
| PostgreSQL restart persistence | **Passed** | Local production-mode PostgreSQL 17.12 |
| Render deployment | **Live** | Application release `f92b7c2`, Dec 29, 2026 |
| Public health / frontend assets | **Passed** | HTTP 200; health `{"ready":true}` |
| Public authentication protection | **Passed** | Unauthenticated state HTTP 401 |
| Public judge login / sample state | **Passed** | HTTP 200 and six seeded tasks |
| Live provider operations | **Mixed** | See evidence above; failures and scope retained |
| Physical PWA install / human speech | **Pending** | Simulated install events and synthetic audio tested only |

```powershell
runtime\Scripts\python -m unittest -v
npm run build
runtime\Scripts\python smoke.py
runtime\Scripts\python verify_judge.py
```

Smoke tests use isolated data, installed Edge and disabled provider access. Optional live `probe.py`, `live_products.py` and `verify_*.mjs` runs may consume provider credits; only use test data. The full hosted browser workflow and live external connector calls remain separate checks.

[Full QA history](HACKATHON_EVIDENCE.md) · [Earlier build status](BUILD_STATUS.md) · [Execution Desk guide](EXECUTION_DESK.md) · [Archive audit](ARCHIVE_AUDIT.md)

## Security and limitations

- Server-side API keys, hashed passwords, HttpOnly session cookies, production secure cookies and per-account workspace isolation. No default administrator credentials. Verify an existing account before granting admin access.
- Judge sessions are isolated temporary workspaces. Limits include 100 demo starts per UTC hour, 24 provider operations per workspace and 120 provider operations per UTC hour globally. These are abuse controls, not a spend cap; one operation may issue multiple requests.
- Uploads: PDF, TXT, PNG, JPEG and DOCX up to 5 MB, four retained files per account and up to 24,000 characters per file. Scans require Vision. Provider-backed features can transmit relevant text, audio or documents to Sarvam. Avoid sensitive content.
- Provider output validation, explicit approval in supported preview flows and scoped undo. Some direct supported API actions do not use a preview. Not all real-world tasks can be automatically performed; emails remain drafts, calendar events are internal/ICS exports and task completion is user-confirmed.
- In-app check-ins need the workspace to be open. Offline support covers the app shell and selected rules, not all live AI functions. Intermittent structured-output errors may use a labelled local fallback. Some translated controls, physical installation and native speech quality remain unverified.
- This is a hackathon prototype, not hardened production software. Review credits, user privacy, security, retention and backups before broader rollout.

<details>
<summary><strong>Administration and analytics details</strong></summary>

![Authorized administration overview](assets/admin.png)

Public registration rejects reserved names; administration must be explicitly authorized against verified existing accounts. Standard sessions receive HTTP 403 for admin APIs. Analytics record account identifier, category, timestamp and count rather than task text, voice, documents, passwords or prompts. Identifiers containing @ are masked in admin responses; recorded feature events are not simultaneous active-user counts. Queries exclude records older than 30 days and the running process sweeps expired events. See [Execution Desk](EXECUTION_DESK.md) and previous records for further details.

</details>

## Five days of building

| Day | Milestone |
|---|---|
| Day 1 · Dec 25 | Core multilingual productivity workspace and agent workflow |
| Day 2 · Dec 26 | Adaptive scheduling, PWA recovery and initial provider testing |
| Day 3 · Dec 27 | Multi-goal planning, onboarding, memory and document actions |
| Day 4 · Dec 28 | Execution Desk, receipts, scoped undo, administration and PostgreSQL verification |
| Day 5 · Dec 29 | Original Three.js scenes, isolated judge demo, final QA and public production release |

---

<div align="center">
  <img src="assets/logo.png" width="68" alt="KaryaFlow AI" />
  <h3>From intention to action.</h3>
  <p><strong>Built by Krishnasai Allu</strong> · B.Tech Artificial Intelligence</p>
  <p><a href="https://github.com/krishnasai-cloud">Developer profile</a> · <a href="https://www.sarvam.ai/year-end-hackathon">Sarvam Year-End Hackathon</a> · <a href="https://karyaflow-589u.onrender.com">Try KaryaFlow AI</a></p>
</div>
