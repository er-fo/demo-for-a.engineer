# Phase 4: AI Brief Parsing & Real E2E Validation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in `04-CONTEXT.md`; this log preserves alternatives considered.

**Date:** 2026-04-13
**Phase:** 04-ai-brief-parsing-real-e2e-validation
**Areas discussed:** Parsing UX entry + trigger, Parsed-field review/edit UX, Fallback behavior, Real E2E + prompt fixtures

---

## Parsing UX entry + trigger

| Question | Options considered | Selected |
|---|---|---|
| Where should AI brief input live? | Third mode beside Sample/Manual; separate panel above form; modal before workspace; you decide | Third mode beside Sample/Manual |
| What triggers parsing? | Explicit Parse button; parse on blur; parse on textarea leave; you decide | Parse on blur |
| Persist parsed draft across mode switches? | Keep until explicit reset; clear on mode change; clear after first generate; you decide | Keep until explicit reset |
| Parsing in-progress behavior | Disable parse only + inline status; block whole workspace; allow concurrent parses; you decide | Disable parse only + inline status |

**User's choice:** Integrate AI as first-class mode while keeping existing mode persistence and lightweight in-progress UX.
**Notes:** Parse trigger specifically chosen as textarea blur (not explicit button).

---

## Parsed-field review/edit UX

| Question | Options considered | Selected |
|---|---|---|
| How to present parsed fields? | Populate existing editable form with source badges; separate read-only parse card; fill only missing fields; you decide | Populate existing editable form with source badges |
| Partial/low-confidence output behavior | Leave required fields blank with inline errors; silently default; reject entire parse; you decide | Leave missing required fields blank + inline errors |
| Re-parse overwrite policy | User edits win until explicit reset/overwrite; always overwrite; prompt field-by-field; you decide | User edits win |
| Generate gate behavior | Keep canonical validation gate unchanged; allow warnings-only generate; relaxed AI-only validation; you decide | Keep canonical validation gate unchanged |

**User's choice:** Reuse current manual editing surface; preserve strict schema gate and explicit user control over overrides.
**Notes:** No separate AI-specific output page requested.

---

## Fallback behavior

| Question | Options considered | Selected |
|---|---|---|
| Primary failure UX | Non-blocking inline banner + continue manual; blocking modal; silent sample fallback; you decide | Non-blocking inline banner + continue manual |
| Brief/error retention | Keep brief text + error details; clear text; keep text without details; you decide | Keep brief text + error details |
| Mode transition on failure | Auto-switch to manual while preserving AI state; stay in AI mode; switch to sample; you decide | Auto-switch to manual while preserving AI state |
| Retry strategy | Manual retry button only; auto-retry loop; disable retries for session; you decide | Manual retry only |

**User's choice:** Failure path must be transparent, non-blocking, and immediately recoverable via manual flow.
**Notes:** Explicitly no automatic retry loop.

---

## Real E2E + prompt fixtures

| Question | Options considered | Selected |
|---|---|---|
| How real AI tests run | Separate opt-in suite with credentials; always in default test run; no automated real tests; you decide | Separate opt-in suite with credentials |
| Missing-credential behavior | Skip with explicit reason; hard fail; silent skip; you decide | Skip with explicit reason |
| Fixture assertion strictness | Field-level schema checks + diff; JSON-only validity; raw snapshot; you decide | Field-level checks + explicit diff |
| Variance control | Pin model + parsing params; dynamic latest model; pin model only; you decide | Pin model + parsing params |

**User's choice:** Keep default deterministic tests fast/stable while adding explicit opt-in real AI validation.
**Notes:** Output-quality fixtures should be diagnostic, not opaque.

---

## the agent's Discretion

- Exact copy and visual treatment for AI/source badges, parse status line, and failure banner.
- Exact parse request cancellation/de-duplication handling around blur-triggered parse.
- Exact pinned parsing parameter values used by the real E2E harness.

## Deferred Ideas

None recorded.
