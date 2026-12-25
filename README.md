> **Latest archive audit:** [ARCHIVE_AUDIT.md](ARCHIVE_AUDIT.md) records newer successful integration evidence. The older status and 403 results below are historical, not the latest status.

# KaryaFlow AI
<img src="assets/logo.png" width="100" alt="KaryaFlow AI">

**From intention to action.** Resolution 05 · Stop Procrastinating

A student who has barely started can attach a syllabus and ask for a plan in Telugu. KaryaFlow reserves time, starts a timer on request, records explicit completions and can move missed work. Calendar blocks are internal. Email is draft only.

![Desktop demonstration](assets/desktop.png)
[Mobile demonstration](assets/mobile.png)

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

The next suggestion uses earliest open time then priority. Risk adds 20 per overdue block, 10 per open postponement, 5 per open item beyond three, 5 per late finish in the last ten recorded completed items, 5 per early stop in five recent timers and 30 for an urgent open item. It caps at 100 and resets when no work remains. Risk of 30 shortens focus to 10 minutes. Frequent late finishes shorten the usual 25 minutes to 20. These are scheduling heuristics. Timer minutes describe elapsed time only. Automatic moves stop after three delays. Automatic blocks use IST, normally 07–23 with five-minute gaps. Check deadlines and revised times manually.

## Sarvam integration and evidence
|Product|Implementation|Verification|
|---|---|---|
|105B|POST /v2/chat/completions for planning, answers and drafts|403|
|EmbeddingGemma 2|POST /v2/embeddings for ranking long upload chunks|403|
|Sarvam Translate v1|POST /translate for selected text and receipts|403|
|Bulbul v4-flash|POST /text-to-speech via speaker button|403|
|Saaras v4|POST /speech-to-text, microphone to WAV, review before submission|Live unverified|
|Document AI|SDK doc_ai.parse, poll, download Markdown|Live unverified|

See [official quickstart](https://docs.sarvam.ai/api/getting-started/quickstart), [embeddings](https://docs.sarvam.ai/api/token-factory/models/embeddinggemma-2), [Document AI](https://docs.sarvam.ai/doc-ai/getting-started/quickstart-api) and [pricing](https://docs.sarvam.ai/api/getting-started/pricing). The configured key was rejected. No paid subscriptions, telephony, cloning, dubbing, dedicated document translation or hosted evaluations are enabled. Verification is local. The UI labels fallback plans. Full reasoning, speech and generative answers require access. Generic local templates cover English assignments, interviews and drafts. Local exam planning uses keywords, syllabus lines and recall exercises.

|Language|Local exam test|Live reasoning / STT / translation / TTS|
|---|---|---|
|English|Passed|Unverified|
|Telugu|Passed|Unverified|
|Hindi|Passed|Unverified|
|Tamil|Passed|Unverified|
|Kannada|Passed|Unverified|
|Malayalam|Passed|Unverified|
|Bengali|Passed|Unverified|
|Marathi|Passed|Unverified|
|Gujarati|Passed|Unverified|
|Punjabi|Passed|Unverified|
|Odia|Passed|Unverified|

The local catalog in locale.ts has 150 entries per language, plus command prompts. The browser test visits every destination in each language. Native-speaker quality review is pending. User content and generated replies retain their original wording. PDF, TXT and DOCX uploads are capped at 5 MB. Local extraction uses plain text, pypdf or DOCX paragraphs. Scans require Vision. Four files are retained per user, limited to 24,000 characters each. The latest supplies up to four 1,200-character chunks. Source numbers refer to chunks. Remove sensitive documents before unrelated goals. Live commands and relevant context may leave the server. Treat generated results as suggestions. Document instructions are untrusted and model outputs cannot send, delete or mark work done.

## API and testing
GET /api/health, /api/state and /api/calendar. POST requests need X-Flow header set to 1. /api/auth accepts JSON name, password and register. Use the returned HttpOnly session cookie. /api/run accepts multipart payload containing JSON such as `{"op":"agent","text":"Prepare for an interview","lang":"en"}` and optional file. /api/listen accepts audio as file. /api/logout revokes the session.

```powershell
runtime\Scripts\python -m unittest -v
npm run build
runtime\Scripts\python smoke.py
runtime\Scripts\python probe.py
```
Smoke uses installed Edge and an isolated database. The optional probe sends small live requests and may use credits. On an invalid key the application suppresses further provider calls until the local .env changes. The ignored sarvam-rejected.log marker contains only the file modification time. For hosted environment variables restart after rotating the secret. The hub shows only observed account activity, and no historical counts are inferred. /api/stage reports the active graph node, while authenticated POST /api/check takes a product name as multipart form data. Saaras is tested with a user recording through /api/listen. The application stores the last 60 execution summaries separately from optional goal memory. Offline support covers the app shell only.

## Deployment
Build locally with `docker build -t karyaflow .`. Run behind TLS with `docker run --env-file .env -p 127.0.0.1:8000:8000 karyaflow` and set DATABASE_URL for persistent storage. Use a single always-on worker for the scheduler. After publishing approval, connect the repository as a Render Blueprint using render.yaml, supply both secrets and verify /api/health. Render serves the built client. For a separate Vercel frontend replace the sample hostname in vercel.json with the actual backend hostname before running `npx vercel --prod` after approval. No cross-origin clients are allowed by default.

Before public launch verify live APIs, review provider retention, limit public signups and paid usage, sandbox file processing, introduce migrations and backups, and configure trusted proxy rate limiting. The in-process limiter and JSON account snapshots are intended for a small demo. Docker, PostgreSQL, hosted CI and external deployment have not been tested here.


