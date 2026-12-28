# Resolution 05 · Stop procrastinating

## 28 December · Local release checks

Integrated the applicable changes from [draft PR 1](https://github.com/krishnasai-cloud/KaryaFlow-AI/pull/1), head 3f025d4, with local main. No remote branch was merged. The local Dockerfile was reconciled manually, including the Docker context allowlist.

- PASSED · 43 Python tests covering account isolation, reserved names, 401/403, grant and revocation, analytics expiry, task dependencies, cycle rejection, exact quotes, date confirmation, follow-ups, receipts, existing multilingual scheduling and rate controls.
- PASSED · Vite production build and TypeScript no-emit check. Lucide module directive warnings remained. Edge smoke exercised guest completion, all eleven mobile tours, signup, language switching, task planning, settings replay, calendar, follow-up draft, dark mode, PWA offline fallback and returning login. A separate, temporary admin account verified analytics search, 11 product cards and personal workspace return.
- PASSED · Local PostgreSQL 17.12 on port 50791 served FastAPI health, React and authenticated state across two starts. Standard analytics access returned 403. After granting the temporary user admin access on restart, the persisted task creation count was one. Production cookie attributes checked locally with manual replay.
- LIVE · Isolated synthetic fixtures returned three Bulbul successes, ten translations, three Saaras transcriptions, three Dictate successes, one completed Vision job and one completed Content Studio job. Memory mode reported one success each for embeddings, 105B, Prism and Token Factory. The separate 105B browser test passed with a standard account. These are nine overlapping requested product categories. No official Voice Agents or Cowork round trip.
- FAILED initially · Combined Telugu voice and document browser flow failed an assertion. A retry with explicit Telugu selection passed the transcript assertions but failed the 105B method assertion. The previous fixture contained an expired date. A final retry with a future date also failed at verify_voice.mjs line 59. The combined flow remains unresolved. Individual API results do not prove end-to-end success.
- NOT TESTED · Docker image startup, hosted Render, physical installation, real microphone hardware and native language review. New desk labels are partially translated. Guest instructions, admin labels, several desk forms and draft templates remain English.

Screenshots show isolated test accounts and actual test activity, not production adoption. [Guest](assets/guest.png) · [Execution Desk](assets/execution-desk.png) · [Follow-up](assets/follow-up.png) · [Admin](assets/admin.png)

## Day 3 · 27 December 2026

Isolated live checks used the server credential and synthetic samples. The results below are separate from offline regression tests. No production accounts were used.

| Product | Interface and feature | Observed result |
|---|---|---|
| 105B | POST /v2/chat/completions, validated plan | Initial memory run rejected two responses and initial browser assertion failed. Diagnostic memory rerun and separate browser rerun passed, including saved tasks and HTTP 200 card. Intermittent failure remains. |
| Token Factory | POST /v2/chat/completions, plan review | One successful review on memory rerun |
| Prism | POST /v2/systemone, priority decisions | One successful decision on memory rerun |
| Saaras | POST /speech-to-text, transcription | Three successful requests on generated WAVs |
| Bulbul | POST /text-to-speech, read aloud | Three successful audio requests |
| Dictate | POST /v2/dictate, structured notes | Three successful requests |
| Translate | POST /translate, multilingual output | Ten successful translations. Mayura not separately tested |
| Document AI | Sarvam SDK doc_ai, syllabus text | One completed Vision job on a test image |
| Content Studio | /dubbing/jobs, English to Hindi | Completed job. No human quality rating |
| Voice Agents | [API tool](https://docs.sarvam.ai/voice-agents/build/tools/https-tool) | Local bridge only. Requires authorized workspace, configured HTTPS tool, X-Flow header and private per-owner bearer token |
| Cowork | [Custom connector](https://docs.sarvam.ai/changelog/2026/11/30) | Requires authorized workspace, compatible connector server, authentication and agent attachment. The local REST bridge alone does not verify connector compatibility |

Nine categories with successful live evidence, including overlapping model infrastructure. The full paid language matrix and live voice browser journey were not repeated. Offline Edge used synthetic microphone input and a disabled provider. No mocked provider success counted.

The Edge suite exercised startup visibility with ordinary motion, four tour pages in eleven languages at mobile width, registration, English quick prompt, explicit Telugu selection, syllabus planning, navigation, focus, completion, settings replay, sign-out, returning sign-in and offline recovery. TypeScript and Vite passed. PostgreSQL 17.12 passed on port 59196 across two local production-mode starts with health, frontend, cookie attributes and persisted state. No hosted verification, physical install, Docker build or native copy review.

Demo suggestion · First launch, then a mixed interview/assignment/email goal. Show the execution receipt, draft and calendar. Review a document action before adding it, start focus and explicitly record completion. Use a test account and omit private information.

Final offline suite · 23 passed, including multi-goal deadlines, email intent, document review, missing semantic recall and language preservation.

## Evidence collected locally

- [Sign in](assets/signin.png), [desktop overview](assets/desktop.png), [Telugu mobile overview](assets/mobile.png). Screenshots use a temporary test account and a two-topic TXT syllabus in a separate database. No live Sarvam success is depicted.
- npm run build completed. The bundle-size warning and Lucide directive notices are non-blocking. The TypeScript no-emit check passed.
- runtime\Scripts\python -m unittest -v passed all 19 cases. test_flow.py covers opt-in scheduling, document actions, DOCX and malformed input, task updates and approvals, parent links, focus pause/resume, isolated accounts, local language rules and Telugu task execution. Each test begins with a fresh in-memory rate-limit counter.
- runtime\Scripts\python smoke.py starts a temporary local service on 8011, disables provider access and runs browser.mjs. It checks registration, sign-in, sign-out, reload persistence, TXT planning, focus controls, explicit completion, task edits, calendar modes, creation and confirmed deletion, memory updates, integration cards, theme changes, failure handling and the offline retry screen.
- Edge used default zoom. At 390×844 the test visited all 12 destinations in English, Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi and Odia. It checked the document language and horizontal overflow. English navigation was also checked at 1366×768, 1920×1080 and 820×1180. These tests do not establish linguistic accuracy or cover every button in each language.
- The Telugu text and syllabus produced four persisted blocks. The browser recording test uses a synthetic browser microphone in the isolated test only. The offline browser test does not verify a live microphone.
- API health and both hashed frontend assets returned 200 on port 8000. The key was absent from the built frontend. Git ignores .env, the SQLite file and logs.

## Provider evidence · 26 December 2026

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

Earlier isolated live run with synthetic test inputs, before the Northflank edits. The probe returned HTTP 200 for v2/chat/completions, v2/embeddings, translate and text-to-speech. All nine live_products.py modes exited zero. The recheck counters nevertheless included five successful and two failed 105B attempts. The aggregate output does not identify the reason for those two failures. Both verify_105b.mjs and verify_voice.mjs exited zero. No paid rerun was performed for the Northflank edits. The bridge tests used temporary local tokens and no external workspace.

**Product feedback.** The difference between run exit status and individual request outcomes matters. A provider request ID and structured validation reason alongside the final status would make multilingual retries easier to diagnose. Asynchronous Vision and Studio testing also benefits from recording terminal job state separately from request acceptance.

## Northflank preparation

- PASSED · 19 unittest cases, React production build, TypeScript, Edge smoke, manifest icon dimensions and Dockerfile parse. No matches in a targeted scan of two reachable commits. This is a limited pattern scan.
- PASSED · Production configuration on local PostgreSQL 17.12, dynamic port 64342. Both starts served the frontend, authenticated and checked Secure, HttpOnly and SameSite=Strict attributes. The task and automatic scheduling preference survived restart. Local test used HTTP with manual cookie replay. Actual HTTPS remains unverified.
- FAILED · Two earlier individual 105B recheck attempts. No outstanding failure in the current offline suite.
- BLOCKED BY CREDENTIALS / ACCESS · Voice Agents and Cowork external round trips require workspace setup and an approved reachable endpoint.
- NOT TESTED · Container execution (Docker absent), hosted CI, Northflank resource fit, physical PWA installation and native review of every label.

## Demo video checklist

- [ ] Prepare a TXT syllabus with Algebra and Geometry on separate lines. Sign in to a fresh demo account and select Telugu.
- [ ] Open AI Assistant. Attach a syllabus and speak “నాకు రేపు పరీక్ష ఉంది. ఇంకా చదవడం మొదలు పెట్టలేదు. నాకు ఒక ప్లాన్ తయారు చేయి.” Review the transcript and submit.
- [ ] Show the provider or local method, source references, Telugu reply, saved blocks, next action, risk score and execution timeline.
- [ ] Start focus, pause, resume, stop and explicitly complete a task. Reload to show persistence.
- [ ] Move a missed block using rescheduling. Compare the suggested focus length and the next task before and after recovery. Show the original and revised schedule, analytics, calendar and memory.
- [ ] Capture an actual demo and verify the hosted URL only after approval. Record the public repository, submission and official score separately.

## Scoring

The [official event](https://www.sarvam.ai/year-end-hackathon) requires Sarvam usage and distinguishes leaderboard points from judging. No public submission, accepted product usage, public commits, judged quality or awarded points have been verified here. No numerical projection is justified.

## Day 4 · 28 December · local QA

The initial suite passed 43 tests. The revised suite passed 47, including the three-goal GitHub request, risk increments, rejected silent Dictate audio, exact restoration and replay rejection. Existing tests also exercised document quote binding, ambiguity, account isolation, reserved registration and admin API restrictions. TypeScript validation and the production build completed. The build warned about bundle size and Lucide module directives.

One isolated live Edge rerun of verify_voice.mjs passed using a synthesized QA WAV, generated syllabus image with a future date and a temporary SQLite database. Assertions covered Telugu recognition, manually selecting Telugu, Sarvam Vision source, Sarvam 105B method, at least two scheduled IDs, Bulbul audio and a task visible after reload. [Live QA capture](assets/day4-voice.png). This run preceded the final frontend edits. Previous failures remain unexplained. This did not test physical microphone quality, automatic language switching or a multi-goal Telugu recording.

### Provider reference review

- [Token Factory](https://docs.sarvam.ai/api/token-factory), [105B](https://docs.sarvam.ai/api/token-factory/models/sarvam-105b) and [Prism](https://docs.sarvam.ai/api/token-factory/models/sarvam-prism) cover inference and decision support.
- [Saaras](https://docs.sarvam.ai/api/api-guides-tutorials/models/saaras), [Bulbul](https://docs.sarvam.ai/api/api-guides-tutorials/models/bulbul), [Dictate](https://docs.sarvam.ai/api/api-guides-tutorials/dictate/overview), [Mayura](https://docs.sarvam.ai/api/api-guides-tutorials/models/mayura) and [Document AI](https://docs.sarvam.ai/doc-ai/translate/overview) have separate capabilities. A Vision result alone does not establish a Document AI batch job.
- [Content Studio dubbing](https://docs.sarvam.ai/creative/api/dubbing/overview) requires a real dubbing job. Study planning does not count.
- [Voice Agents tools](https://docs.sarvam.ai/voice-agents/build/tools/https-tool) and [Cowork](https://docs.sarvam.ai/cowork/use-cases/overview) require authorized workspace setup. Where an HTTPS connector is available, bind each bridge to one trusted account as documented in README, use distinct bearer secrets of at least 32 characters and POST {"action":"review"} to /api/bridge/voice or /api/bridge/cowork. Review may include pending task details. Approve that disclosure before connecting. Configure daily scheduling only in an authorized workspace that supports it. Neither remote connector was verified here.

### Final production bundle · Edge smoke suite

smoke.py exited 0. The suite covered 11 onboarding languages, registration, credential errors, task persistence, calendar controls, focus, Execution Desk, CSV and Markdown download names and nonempty previews, and light and dark screens. Layout checks included widths of 360, 390, 768, 1024 and 1440 pixels. A temporary administrator verified landing, refresh, account search, seven-day selection, 11 cards, workspace return and logout. Anonymous access after logout returned 401 and regular access to admin returned 403. No personal administrator password was used.

Edge registered the service worker and recovered from an offline reload. Synthetic beforeinstallprompt and appinstalled events exercised dismissal, acceptance and installed UI. [Simulated state](assets/install-simulated.png) is not evidence of an OS installation.

[Previous overview](assets/before/screen-0.png) · [Updated overview](assets/screen-0.png) · [Previous admin](assets/before/admin.png) · [Updated admin](assets/admin.png) · [Dark admin](assets/admin-dark.png) · [Assistant](assets/screen-5.png) · [Follow-up](assets/follow-up.png) · [Mobile](assets/compact-0.png)
