# Phase 4: AI Brief Parsing & Real E2E Validation - Context

**Gathered:** 2026-04-13
**Status:** Ready for planning

<domain>
## Phase Boundary

Add an optional Claude Sonnet 4.6 brief-intake path that parses natural-language input into structured fields, allows user review/edit before generation, and preserves a reliable manual path whenever AI is unavailable or invalid.

</domain>

<decisions>
## Implementation Decisions

### Parsing flow integration
- **D-01:** Add a third start mode, **AI Brief**, alongside existing Sample/Manual modes.
- **D-02:** In AI Brief mode, parsing is triggered **automatically when the brief textarea loses focus**.
- **D-03:** Parsed and edited values persist across mode switches unless the user performs explicit reset.
- **D-04:** During parse requests, disable only the parse action; keep the existing form usable and show inline parse status with last-parse timestamp.

### Parsed-field review and validation
- **D-05:** Populate the existing editable form directly from AI output, with per-field badges distinguishing AI-parsed vs user-edited values.
- **D-06:** For partial/low-confidence output, leave missing required fields blank and continue with inline validation errors plus manual editing.
- **D-07:** User edits take precedence over subsequent parse results unless explicitly reset/overwritten by user action.
- **D-08:** Keep the existing generate gate unchanged: generation only proceeds through canonical schema validation.

### Failure fallback and retry behavior
- **D-09:** On AI failure/invalid parse, show a non-blocking inline error and continue in Manual flow with draft preserved.
- **D-10:** Retain original brief text and last parse error details for retry and manual reference.
- **D-11:** Auto-switch to Manual after failure while retaining AI Brief mode state for later retry.
- **D-12:** Retry is manual-only via Parse action; no automatic retry loop.

### Real E2E and prompt-fixture strategy
- **D-13:** Real AI parsing runs in a separate opt-in test suite/script.
- **D-14:** If Anthropic credentials are missing, real E2E tests skip with explicit reason and non-failing status.
- **D-15:** Prompt-tuning fixtures use strict field-level checks on required schema outputs and emit explicit diffs for deviations.
- **D-16:** Pin Claude Sonnet 4.6 model identifier and parsing parameters in the test harness to reduce variance.

### the agent's Discretion
- Exact UI presentation details for badges, status chips, and error copy.
- Exact blur-handling safeguards (debounce/cancellation behavior) as long as user choice and determinism constraints are preserved.
- Exact pinned parsing parameter values (for example temperature/top_p/tool settings) consistent with stable fixture behavior.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Scope and requirements
- `.planning/ROADMAP.md` — Phase 4 goal, requirement mapping, and success criteria.
- `.planning/REQUIREMENTS.md` — `INPT-03`, `INPT-04`, `AIE2-01`, `AIE2-02`, `AIE2-03` definitions.
- `.planning/PROJECT.md` — non-negotiables: deterministic core remains primary, AI optionality, local secret handling.
- `.planning/STATE.md` — current phase position and carry-forward project state.

### Carry-forward decisions
- `.planning/phases/01-product-contract-deterministic-core/01-CONTEXT.md` — AI remains out of deterministic core contract scope.
- `.planning/phases/02-structured-input-massing-generation/02-CONTEXT.md` — mode-switch persistence and canonical validation generate gate.
- `.planning/phases/03-3d-review-engineering-summary-ux/03-CONTEXT.md` — deterministic transparency/reporting constraints to preserve downstream.

### Existing implementation surfaces
- `src/App.tsx` — current top-level flow from input workspace to generated massing/Phase 3.
- `src/phase2/components/InputWorkspace.tsx` — existing sample/manual UX and generate/reset actions.
- `src/phase2/state/inputFlowState.ts` — mode transitions and explicit-reset state machine.
- `src/phase2/input/validateDraft.ts` — canonical validation gate behavior.
- `src/core/schema/canonicalInputSchema.ts` — strict structured schema contract.
- `src/phase2/samples/midRiseSample.ts` — sample prefill source.
- `src/phase3/components/Phase3Workspace.tsx` — downstream consumer of validated active snapshot.

### Existing test anchors
- `tests/phase2/inputStartFlow.test.ts` — mode behavior and reset expectations.
- `tests/phase2/manualInputValidation.test.ts` — validation and generate gate assertions.
- `package.json` — test script surface for adding opt-in real E2E command.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `InputWorkspace` already contains mode switching, editable form wiring, reset confirmation, and generate trigger.
- `inputFlowState` provides pure state transitions that already preserve draft values across mode changes.
- `validateDraft` and `canonicalInputSchema` already implement the strict generate gate and error shaping.
- Phase 2 sample helpers provide canonical prefill structure that can mirror AI-parse draft application.

### Established Patterns
- Canonical schema validation is the single source of truth before generation.
- Flow behavior favors explicit user actions and deterministic transitions.
- Requirement-driven Vitest suites encode behavior contracts directly against pure helpers.

### Integration Points
- Extend phase2 input mode/state contracts to include AI Brief mode and parse lifecycle metadata.
- Wire AI parse output into the same editable draft model consumed by existing validation and generate actions.
- Add real E2E + fixture suites without changing the default deterministic test baseline.

</code_context>

<specifics>
## Specific Ideas

- AI parsing stays an optional accelerant, never a blocker for completing the deterministic flow.
- Parse status should remain visible and lightweight (inline state, last parse timestamp).
- Prompt fixture failures should be actionable (field-level diffs, not opaque pass/fail).

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 04-ai-brief-parsing-real-e2e-validation*
*Context gathered: 2026-04-13*
