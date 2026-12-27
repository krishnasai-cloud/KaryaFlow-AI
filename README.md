# KaryaFlow AI
<img src="assets/logo.png" width="100" alt="KaryaFlow AI">

**From intention to action.** Resolution 05 · Stop Procrastinating

Students often lose time deciding what to study first and rebuilding missed schedules. KaryaFlow turns goals into scheduled work while leaving completion under user control.

**Stack** · React, TypeScript, Vite, FastAPI, LangGraph, SQLAlchemy, PostgreSQL or local SQLite, Sarvam APIs and a PWA service worker.

A student who has barely started can attach a syllabus and ask for a plan in Telugu. KaryaFlow reserves time, starts a timer on request, records explicit completions and can move missed work. Calendar blocks are internal. Email is draft only.

![Desktop demonstration](assets/desktop.png)
[Mobile demonstration](assets/mobile.png)

## Day 3 · Resolution 05

Students, job seekers and professionals can describe a goal, review saved time blocks, start a focus timer and explicitly record completion. The four-screen introduction can be replayed in Settings. Quick prompts use the chosen interface language. A recording's detected language never silently overrides it.

Try “I have an interview tomorrow, an assignment due Friday, and I need to email my professor.” The local English planner handles that combination, schedules individual deadlines and supplies an editable-by-copy draft with placeholders. It cannot send mail. Open Calendar for an ICS export. In Documents choose Action items, review the extracted lines and confirm individual additions. The AI can make mistakes. Check titles and dates before relying on them.

The existing LangGraph workflow validates plans before execution, verifies resulting slots and stores per-user activity. General planning uses Sarvam when enabled. Local rules cover selected intents and provide limited multilingual support. Request IDs suppress repeated submissions with the same ID. Submitting the same text as a fresh request can create another plan. When semantic lookup fails, unrelated recent goals are excluded. Risk includes five points per open block of at least 45 minutes, capped at 15 additional points. It is a scheduling heuristic.

### Existing Render service

Use the current Docker web service and its existing PostgreSQL database. Do not apply the historical Northflank guide or create another Blueprint. Verify the connected branch and auto-deploy setting before publishing any changes. Keep DATABASE_URL and SARVAM_API_KEY private, KARYA_ENV=production and SECURE_COOKIE=1. Keep one instance and the Dockerfile start command. deployment.py runs engine:app on 0.0.0.0 using PORT (local default 8000).

After approval, select the reviewed commit in [Render Manual Deploy](https://render.com/docs/deploys). Confirm /api/health returns HTTP 200 with ready true, then check the HTTPS session, a test task after reload and the integration panel. The [free service can sleep](https://render.com/docs/free), so missed-work recovery cannot run continuously. The splash appears only once the frontend can load. Use the retry button if session initialization fails.

See [Day 3 verification](HACKATHON_EVIDENCE.md) for live checks and limitations.

## Workspace guide

The light-first layout uses locally hosted Inter, a collapsible sidebar, mobile navigation and a saved theme. Overview combines daily progress, upcoming work, a real seven-day completion chart and activity. AI Assistant keeps a searchable goal history in Memory Explorer. My Tasks supports parent tasks, priorities, filtering, sorting and status changes. Dragging to Completed records completion. Overdue is computed from the scheduled end. Edit the time to move an overdue task forward.

Calendar provides a monthly picker, a week of daily agendas and a single-day agenda. Focus Studio stores custom timers, pauses and resumes on the server. Breaks use the current browser session. Starting a timer never completes a task. Document Intelligence previews extracted text and provides local excerpt, keyword, date and study-plan tools. Analytics explains the local risk calculation. Agent Activity displays recent executions, timings and approval outcomes. Sarvam Integrations provides user-triggered checks. Install App uses the browser prompt when available.

[Sign-in screenshot](assets/signin.png) · [Build status](BUILD_STATUS.md) · [Verification and demo](HACKATHON_EVIDENCE.md)

## Start on Windows
Use Python 3.14 and Node 26. From the project root in PowerShell, skip environment creation and installs if using the prepared runtime.

```powershell
python -m venv runtime
runtime\Scripts\python -m pip install -r requirements.txt
npm ci
npm run build
runtime\Scripts\python -m uvicorn engine:app --host 127.0.0.1 --port 8000
```

Open http://127.0.0.1:8000 and register. For frontend development run `npm run dev` alongside the API. The Vite proxy uses port 8000. Only use trusted local networks during development.

Set SARVAM_API_KEY in the backend .env and restart for live features. Leave blank for local rules. Never use a VITE_ prefix for credentials. DATABASE_URL defaults to sqlite:///flow.db. Production expects a persistent PostgreSQL URL starting with postgresql:// and SECURE_COOKIE=1 over HTTPS.

## Workflow
```mermaid
flowchart LR
 UI[React PWA] --> API[FastAPI]
 API --> Supervisor --> Document --> Detection --> Planning --> Scheduling --> Execution --> Evaluation --> Memory
 Memory --> DB[(SQLAlchemy)]
 DB --> Supervisor
 Timer[Opt-in minute sweep] --> Supervisor
```
The eight LangGraph nodes are specialized functions in core.py and engine.py. Planning uses constrained Pydantic outputs. Local tools own all writes. Graph results and revisions are saved per user with optimistic concurrency and transaction read-back. Runs restart from saved workspace state, without mid-node recovery. Deletions require a stored nonce and confirmation. Memory retains 30 goals, retrieves the three most recent and can be edited, cleared or disabled. Task records and the latest execution remain operational state.

Ready tasks are ranked by deadline, priority and delays. Future tasks use earliest start. A deadline within six hours adds 15 risk points. Risk adds 20 per overdue block, 10 per open postponement, 5 per open item beyond three, 5 per late finish in the last ten recorded completed items, 5 per early stop in five recent timers and 30 for an urgent open item. It caps at 100 and resets when no work remains. Risk of 30 shortens focus to 10 minutes. Frequent late finishes shorten the usual 25 minutes to 20. These are scheduling heuristics. Timer minutes describe elapsed time only. Automatic moves stop after three delays. Automatic blocks use IST, normally 07–23 with five-minute gaps. Check deadlines and revised times manually.

## Sarvam integration and evidence

| Product | Day 2 evidence |
|---|---|
| Sarvam 105B | Live planning and browser task verification passed. Two additional recheck calls failed. |
| Token Factory | Live model evaluation returned validated content. |
| Sarvam Prism | Live decisions returned answers. |
| Saaras | Live transcription of generated audio passed. |
| Bulbul | Speech generation produced audio. |
| Dictate | Three live dictations succeeded. |
| Sarvam Translate | Ten translation requests succeeded. Mayura was not separately tested. |
| Document AI | Vision completed the test syllabus job. |
| Content Studio | The test dubbing job completed. |
| Voice Agents | Local bridge passed. Provider workspace connection unverified. |
| Cowork | Local bridge passed. Workspace connector unverified. |

Nine requested product categories have live evidence from the earlier Day 2 run. Token Factory includes several model APIs, so the categories overlap. No claim of nine independent platforms or new leaderboard credits is implied.

Use the Sarvam Integrations panel to inspect observed requests for the current account. The optional `runtime\Scripts\python probe.py` probe checks 105B, embeddings, translation and speech synthesis. For end-to-end provider checks, run `runtime\Scripts\python live_products.py audio` followed by translate, listen, dictate, vision, memory, matrix, recheck and studio as separate arguments in separate runs. Run these in an isolated checkout with test data. They write local fixtures and use provider credits. See the [Sarvam quickstart](https://docs.sarvam.ai/api/getting-started/quickstart).

The local catalog in locale.ts has 150 entries per language, plus command prompts. The browser test visits every destination in each language. Native-speaker quality review is pending. User content and generated replies retain their original wording. PDF, TXT, PNG, JPEG and DOCX uploads are capped at 5 MB. Local extraction uses plain text, pypdf or DOCX paragraphs. Scans require Vision. Four files are retained per user, limited to 24,000 characters each. The latest supplies up to four 1,200-character chunks. Source numbers refer to chunks. Remove sensitive documents before unrelated goals. Live commands and relevant context may leave the server. Treat generated results as suggestions. Document instructions are untrusted and model outputs cannot send, delete or mark work done.

## API and testing
GET /api/health, /api/state and /api/calendar. POST requests need X-Flow header set to 1. /api/auth accepts JSON name, password and register. Use the returned HttpOnly session cookie. /api/run accepts multipart payload containing JSON such as `{"op":"agent","text":"Prepare for an interview","lang":"en"}` and optional file. /api/listen accepts audio as file. /api/logout revokes the session.

```powershell
runtime\Scripts\python -m unittest -v
npm run build
runtime\Scripts\python smoke.py
```
Smoke uses installed Edge and an isolated database. The optional `runtime\Scripts\python probe.py` probe sends small live requests and may use credits. On an invalid key the application suppresses further provider calls until the local .env changes. The ignored sarvam-rejected.log marker contains only the file modification time. For hosted environment variables restart after rotating the secret. The hub shows only observed account activity, and no historical counts are inferred. /api/stage reports the active graph node, while authenticated POST /api/check takes a product name as multipart form data. Saaras is tested with a user recording through /api/listen. The application stores the last 60 execution summaries separately from optional goal memory. Offline support covers the app shell only.

## Historical Day 2 alternative · Northflank Developer Sandbox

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

### Optional voice and workspace connections

The [Voice Agents API tool](https://docs.sarvam.ai/voice-agents/build/tools/https-tool) can call a private HTTP integration. For Cowork, first confirm the workspace supports an appropriate connector. The [Managed Agents custom API](https://docs.sarvam.ai/managed-agents/features/custom-apis) is a separate documented interface and does not establish Cowork access.

For one trusted workspace per connector, set KARYA_VOICE_USER and KARYA_VOICE_TOKEN or KARYA_COWORK_USER and KARYA_COWORK_TOKEN privately. Use an existing account name and a distinct random token of at least 32 characters. Use POST /api/bridge/voice or /api/bridge/cowork over HTTPS with X-Flow set to 1, Authorization set to Bearer followed by the connector token, and JSON content type. Store auth in the connector's credential vault. Never use the Sarvam provider key as a bridge token. Restrict access to the account owner because review shares task titles and scheduling data.

Send `{"action":"review"}` to inspect current work. Send `{"action":"study","goal":"Prepare for the exam"}` to queue an approval. The other actions are task and reschedule. Verify the pending item in KaryaFlow and approve or cancel it. Only count the product after a genuine authorized provider round trip.

## Day 2 results and limits

The scheduler now skips infeasible deadlines while recovering other overdue work, records deadline conflicts and recommends short sessions after repeated stops. Telugu and Hindi local exam plans use the syllabus and resolve tomorrow in IST. Hidden tabs pause state and graph polling. The worker reuses cached versioned assets and excludes private API responses.

See [test evidence](HACKATHON_EVIDENCE.md) and [release notes](BUILD_STATUS.md). Browser checks cover navigation and layout, with native copy review and physical-device installation still pending. Local rate controls include IP limits and a per-account cap of 60 hosted provider-triggering actions per hour across selected routes. This cap resets on process restart and does not limit the number of upstream calls within each action. Public registration, file processing and paid API exposure need additional controls before broad release.
