# Execution Desk — architecture and judge walkthrough

An original KaryaFlow implementation of useful task-execution patterns:
dependency graphs, follow-up tracking, exact source evidence, and completion
receipts. No competitor code or assets were used.

## Judge walkthrough

1. Sign in to a private workspace, or use the clearly labeled interactive
   sample on the onboarding/sign-in screen.
2. In the AI Assistant, create a plan; confirm the generated tasks and dates.
3. In Execution Desk, set prerequisites (e.g., gather data
   before writing a report). See the root blocker and the ready count.
4. Create a follow-up draft, set a check-in date, download it and record a real
   response manually. The system does not send it.
5. In Document intelligence, upload a sample TXT/PDF. Link an exact sentence
   to a task and confirm the date if ambiguous. Do not use personal data.
6. Finish a ready task with an honest evidence note. Observe the dependent task
   become ready, reload, and download the persisted receipt.

## Verification

```sh
python -m unittest test_execution_desk -v
python -m unittest -v
npm ci
npm run build
```

## Architecture

React guest state stays in the browser. Signed-in desk controls POST structured actions to /api/execution. The server resolves the session, checks the task belongs to its account, validates graph edges, exact excerpts and dates, then saves the revised account with optimistic concurrency. The LangGraph detection and scheduling nodes exclude blocked tasks. Execution validates readiness before focus, progress and completion. The administration endpoint reads a separate 30-day event table and account identifiers. Provider verification uses the administrator's own workspace.

See HACKATHON_EVIDENCE.md for the integrated checks and limitations.

## Limitations

Execution Desk form instructions are partly in English; task names, quotes and
notes preserve their original Unicode text. Follow-up drafts are English
templates with user-supplied text, not another provider integration.
Check-ins appear on the execution desk when due; there is no guaranteed
background notification or external delivery. Completion receipts record a
user attestation, not proof that an external service performed the action.
The guest example is isolated, in-memory and intentionally not a live model
demo. A date in a document must be explicitly linked, not inferred from a
document's context; only unambiguous ISO dates are automatically accepted.
Existing payment, account, provider credential and hosting settings are unchanged.

## Day 5 · Approval and recovery

1. Open Document Intelligence and upload a short notice. Try a line such as “Submit report by YYYY-MM-DD” with a real future date. Expand the matching source line, edit the title and choose a date printed there or explicitly leave it unset.
2. The server compares the current document hash and exact quote, validates the selected ISO date and proposes a schedule. Review task names, starts, priorities, durations and dates. Cancel to revise. The document remains available after cancellation.
3. Approve once within ten minutes, before any proposed block has ended. Approval uses stored slots, checks workspace state, then executes and verifies the saved records. A stale request may require cancellation and a fresh plan. Repeating the original request ID returns current state while retained in the deduplication window.
4. Inspect the calendar or Execution Desk. Undo is available for a reviewed schedule while its task, dependency and session state still match. History and usage counts remain. Follow-up drafts stay unsent.

The web composer and reschedule buttons send `review_plan=true`. The source form forces review independently. Direct legacy calls, simple task adds and existing automatic recovery can execute without this preview. Confirm the original source yourself. A date occurring in a quote does not establish its meaning. Evidence recognition scans up to 24 matching lines of at most 500 characters. It supports selected labels and action words. Relative dates and unlabeled obligations still require judgment.

## Passwordless judge workspace

POST /api/demo/login with the same-origin X-Flow header, no username and no password. Active logins are refused to prevent switching an existing account silently. Each start creates an unregistrable random internal identifier with no password and a hashed, expiring session token. Approval, undo and reset use the current session. Reset preserves the quota and expiration. Logout deletes only that temporary account. The periodic cleanup removes expired temporary records. Use separate browser contexts to test isolation. Run `runtime\Scripts\python verify_judge.py` against a built frontend for the isolated browser walkthrough.

## Legacy password-based local judge workspace · 29 December

The sample account is created by an operator using `runtime\Scripts\python create_demo.py <new-local-name>` only on a fresh local setup. This installation already has an account. The helper rejects hosted mode, nonlocal databases, reserved administrators and existing names. It generates a unique password, stores an Argon2 hash and writes the login once in a private ignored file. Restrict access to the runtime directory. Do not include it in a submission archive.

The judge marker is stored server-side. A new sign-in regenerates six clearly labeled sample tasks, a fictional notice, preferences and a draft follow-up through the scheduler and desk tools. No provider call is attributed to those samples. The previous session token is invalidated. Browser refresh preserves state. The demo reset endpoint accepts no target identifier and requires an authenticated demo session and X-Flow header. It retains the account and resets workspace content. Usage metrics persist. The demo is intended for sequential use.

The server requests preview for judge agent schedules and rescheduling even when the client omits the review flag. Destructive changes and connector proposals retain their own approval checks. Regular direct API operations and simple task changes can still execute without the schedule preview. The agent activity diagram reflects the latest trace and polled stage. The onboarding diagram is illustrative.
