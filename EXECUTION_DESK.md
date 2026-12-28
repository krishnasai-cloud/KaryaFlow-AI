# Execution Desk — proposed review branch

An original KaryaFlow implementation of useful task-execution patterns:
dependency graphs, follow-up tracking, exact source evidence, and completion
receipts. No competitor code or assets were used.

## Judge walkthrough (after integration builds)

1. Sign in to a private workspace, or use the clearly labeled interactive
   sample on the onboarding/sign-in screen.
2. In the AI Assistant, create a plan; confirm the generated tasks and dates.
3. Under My tasks > Execution desk, set prerequisites (e.g., gather data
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

Local verification for this branch: **16/16 deterministic unit tests passed**,
Python syntax compilation passed and both TSX source files parsed using
Prettier. Two authenticated API integration tests were added to test_flow.py;
the full test suite, production bundle, browser smoke suite and live Sarvam
integration have **not been run** in the current environment (runtime
dependencies unavailable). Run CI and inspect the result before merging.

## Limitations

Execution Desk controls are currently in English; task names, quotes and
notes preserve their original Unicode text. Follow-up drafts are English
templates with user-supplied text, not another provider integration.
Check-ins appear on the execution desk when due; there is no guaranteed
background notification or external delivery. Completion receipts record a
user attestation, not proof that an external service performed the action.
The guest example is isolated, in-memory and intentionally not a live model
demo. A date in a document must be explicitly linked, not inferred from a
document's context; only unambiguous ISO dates are automatically accepted.
Existing payment, account, provider credential and hosting settings are unchanged.
