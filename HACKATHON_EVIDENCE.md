# Resolution 05 · Stop procrastinating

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
