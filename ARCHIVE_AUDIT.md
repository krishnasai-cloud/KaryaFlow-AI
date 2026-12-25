# Archive audit — 25 December 2026

This is a source-only clean copy of the supplied archive. No live requests were made during this audit. Counts below are historical records from the supplied SQLite databases, not independent API retests or organizer awards.

| Capability | Recorded successful requests (both databases) | Recorded languages |
|---|---:|---|
| Sarvam 105B | 14 | English + ten Indian languages |
| Token Factory | 13 | English + ten Indian languages |
| Prism | 12 | Not recorded |
| Saaras | 12 | English + ten Indian languages |
| Bulbul | 12 | English + ten Indian languages |
| Dictate | 3 | English, Hindi, Telugu |
| Translate | 13 | Ten Indian languages |
| Vision / Document AI | 2 | English, Telugu |
| Content Studio | 1 | Hindi |
| Embeddings | 14 | Not recorded; do not count separately without eligibility confirmation |

Nine candidate products have recorded success; Embeddings is an additional capability, not counted separately. Voice Agents and Cowork have local bridge code but no recorded live product success. Content Studio also recorded two failures; 105B six and Translate one. Some audio tests used generated speech, not a physical microphone. Native-language quality and all product eligibility remain unverified.

Potential product score: 60 for nine independently accepted products. With Building (30), ten accepted languages (20), daily commit (5), README (5), five approved posts (20), feedback (10), and hypothetical quality 40, total would be 190. With Shipped instead, 210; adding live link and demo, 230. Actual awarded score unknown.

Removed from this copy: dependency environments, node_modules, Git history, build output, caches, local editor settings, credentials, databases, logs, duplicate logo, unused preview. Retained source, lockfiles, deployment configuration, test scripts, synthetic QA audio and syllabus fixtures needed by tests, and screenshots. No empty regular source files found. Original archive remains unchanged. Do not publish original archive. Rotate the API key because the original archive contained it. Recreate .env locally from .env.example. Do not copy the original databases into a public repository.

Fresh setup: create a Python virtual environment, install requirements.txt, npm ci, npm run build, then python -m uvicorn engine:app --host 127.0.0.1 --port 8000. No full runtime or live test was performed during this archive audit.
