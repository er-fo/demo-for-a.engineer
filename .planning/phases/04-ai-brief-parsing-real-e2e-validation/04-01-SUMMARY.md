---
phase: 04-ai-brief-parsing-real-e2e-validation
plan: 01
subsystem: ui
tags: [ai-brief, state-machine, vitest, typescript]
requires:
  - phase: 02-structured-input-massing-generation
    provides: pure input mode/draft/reset state transitions and canonical draft contracts
provides:
  - AI brief parse lifecycle contracts and deterministic state transitions
  - user-edit-wins parsed-draft merge helper with whitelist field policy
  - regression tests for parse lifecycle, fallback, and manual-retry behavior
affects: [04-02, 04-03, input-workspace]
tech-stack:
  added: []
  patterns: [parse-lifecycle-state-machine, user-edit-wins-merge]
key-files:
  created:
    - src/phase4/ai/types.ts
    - src/phase4/ai/mergeParsedDraft.ts
    - src/phase4/ai/parseBriefService.ts
    - tests/phase4/briefParsingFlow.test.ts
    - tests/phase4/fallbackFlow.test.ts
  modified:
    - src/phase2/contracts/inputFlow.ts
    - src/phase2/state/inputFlowState.ts
key-decisions:
  - "Track parse lifecycle metadata directly in InputFlowState to keep transitions deterministic and testable."
  - "Use top-level canonical-field whitelist merge with user source ownership to prevent unintended AI overwrite."
patterns-established:
  - "AI parse transitions are pure helpers: start -> success/error -> optional clear."
  - "Manual user edits set per-field source=user and are preserved unless overwriteUserEdits is true."
requirements-completed: [INPT-03, AIE2-03]
duration: 3min
completed: 2026-04-13
---

# Phase 4 Plan 1: Define AI Brief contracts, parse lifecycle transitions, and merge/fallback core tests Summary

**AI Brief state contracts now include deterministic parse lifecycle and manual-fallback metadata with user-edit-protected parse merging.**

## Performance

- **Duration:** 3 min
- **Started:** 2026-04-13T19:49:25Z
- **Completed:** 2026-04-13T19:52:21Z
- **Tasks:** 3
- **Files modified:** 7

## Accomplishments
- Added RED-first regression tests for D-02/D-04/D-07 and D-09..D-12 parse/fallback behavior.
- Extended Phase 2 input contracts/state for `ai-brief` mode with parse status, timestamps, brief text, and error details.
- Implemented reusable parsed-draft merge helper and parse service boundary contract for later UI and adapter wiring.

## Task Commits

Each task was committed atomically:

1. **Task 1: Add Phase 4 state/merge regression scaffolds first** - `a40f608` (test)
2. **Task 2: Extend input contracts and pure state machine for AI Brief mode** - `038df30` (feat)
3. **Task 3: Implement user-edit-wins merge helper and parse service boundary** - `5e3fbb7` (feat)

## Files Created/Modified
- `tests/phase4/briefParsingFlow.test.ts` - Parse lifecycle + user-edit precedence regression coverage.
- `tests/phase4/fallbackFlow.test.ts` - Failure fallback, error persistence, and manual retry-only behavior.
- `src/phase2/contracts/inputFlow.ts` - Added `ai-brief` as first-class input mode.
- `src/phase2/state/inputFlowState.ts` - Added parse lifecycle transitions and fallback behavior.
- `src/phase4/ai/types.ts` - Shared parse lifecycle and error/source typing.
- `src/phase4/ai/mergeParsedDraft.ts` - Whitelisted merge utility preserving user-owned fields.
- `src/phase4/ai/parseBriefService.ts` - Typed parse service interface with explicit success/error result channel.

## Decisions Made
- Kept parse lifecycle metadata in core input state to ensure deterministic transitions independent from generate validation.
- Moved merge policy into a dedicated helper module so UI/adapter layers can reuse user-edit precedence consistently.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
None.

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Phase 4 Plan 02 can now wire AI Brief UI against stable parse lifecycle transitions and merge semantics.
- Phase 4 Plan 03 can attach real parse transport to the `parseBrief` service boundary without changing state contracts.

## Self-Check: PASSED
- Found summary file: `.planning/phases/04-ai-brief-parsing-real-e2e-validation/04-01-SUMMARY.md`
- Found task commit: `a40f608`
- Found task commit: `038df30`
- Found task commit: `5e3fbb7`
