> **Latest archive audit:** [ARCHIVE_AUDIT.md](ARCHIVE_AUDIT.md) records newer successful integration evidence. The older status and 403 results below are historical, not the latest status.

# Resolution 05 · Stop procrastinating

## Evidence collected locally

- [Sign in](assets/signin.png), [desktop overview](assets/desktop.png), [Telugu mobile overview](assets/mobile.png). Screenshots use a temporary test account and a two-topic TXT syllabus in a separate database. No live Sarvam success is depicted.
- npm run build completed. The bundle-size warning and Lucide directive notices are non-blocking. The TypeScript no-emit check passed.
- runtime\Scripts\python -m unittest -v passed all seven cases. test_flow.py covers opt-in scheduling, document actions, DOCX and malformed input, task updates and approvals, parent links, focus pause/resume, isolated accounts, local language rules and Telugu task execution. Each test begins with a fresh in-memory rate-limit counter.
- runtime\Scripts\python smoke.py starts a temporary local service on 8011, disables provider access and runs browser.mjs. It checks registration, sign-in, sign-out, reload persistence, TXT planning, focus controls, explicit completion, task edits, calendar modes, creation and confirmed deletion, memory updates, integration cards, theme changes, failure handling and the offline retry screen.
- Edge used default zoom. At 390×844 the test visited all 12 destinations in English, Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi and Odia. It checked the document language and horizontal overflow. English navigation was also checked at 1366×768, 1920×1080 and 820×1180. These tests do not establish linguistic accuracy or cover every button in each language.
- The Telugu text and syllabus produced four persisted blocks. The browser recording test uses a synthetic browser microphone in the isolated test only. No actual Telugu speech recognition or synthesis was verified.
- API health and both hashed frontend assets returned 200 on port 8000. The key was absent from the built frontend. Git ignores .env, the SQLite file and logs.

## External integration limits

One small EmbeddingGemma request confirmed HTTP 403 invalid_api_key_error with the configured credential. Earlier chat, translation and TTS checks also returned 403. There are zero confirmed live product successes. The app preserves local workflows and suppresses repeated invalid-credential attempts. Local document summaries are extracts, local question answers are matching passages, and deadline extraction is heuristic. Real-time progress samples the active graph node and fast steps may only appear in the receipt.

## Demo video checklist

- [ ] Replace the key locally. Verify 105B, translation, EmbeddingGemma, Vision, Saaras and Bulbul separately, with small inputs. Check the actual responses and permissions.
- [ ] Open AI Assistant. Attach a syllabus and speak “నాకు రేపు పరీక్ష ఉంది. ఇంకా చదవడం మొదలు పెట్టలేదు. నాకు ఒక ప్లాన్ తయారు చేయి.” Review the transcript and submit.
- [ ] Show the provider or local method, source references, Telugu reply, saved blocks, next action, risk score and execution timeline.
- [ ] Start focus, pause, resume, stop and explicitly complete a task. Reload to show persistence.
- [ ] Move a missed block using rescheduling. Show the original and revised schedule, analytics, calendar and memory.
- [ ] Capture an actual demo and verify the hosted URL only after approval. Record the public repository, submission and official score separately.

## Scoring

The [official event](https://www.sarvam.ai/year-end-hackathon) requires Sarvam usage and distinguishes leaderboard points from judging. No public submission, accepted product usage, public commits, judged quality or awarded points have been verified here. No numerical projection is justified.
