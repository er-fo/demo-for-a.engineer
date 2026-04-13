---
phase: 04-ai-brief-parsing-real-e2e-validation
plan: 03
subsystem: testing
tags: [anthropic, claude-sonnet-4-6, vitest, ai-parsing]
requires:
  - phase: 04-01
    provides: ParseBrief contract and AI brief state flow
provides:
  - Anthropic SDK parse adapter with pinned model configuration
  - Runtime parse service wiring used by UI parse flow
  - Credential-gated real E2E parsing suite and fixture diff guardrails
affects: [phase4, input-workspace, ai-validation]
tech-stack:
  added: [@anthropic-ai/sdk]
  patterns: [runtime service composition, credential-aware live-test skip, field-level fixture diffs]
key-files:
  created:
    - src/phase4/ai/anthropicParseClient.ts
    - src/phase4/ai/modelConfig.ts
    - tests/phase4/runtimeParseBackendWiring.test.ts
    - tests/phase4/realE2EParsing.test.ts
    - tests/phase4/promptFixtureQuality.test.ts
    - tests/phase4/fixtures/brief-fixtures.json
    - .env.example
  modified:
    - src/phase4/ai/parseBriefService.ts
    - src/App.tsx
    - package.json
    - package-lock.json
    - .gitignore
key-decisions:
  - "Pinned Claude Sonnet settings are centralized in modelConfig and reused by adapter/tests."
  - "Default fixture suite runs deterministically via mocked parse adapter unless explicitly opted into live mode."
patterns-established:
  - "Runtime parse service composes adapter once and is injected into InputWorkspace."
  - "Live AI tests are opt-in and non-failing without ANTHROPIC_API_KEY."
requirements-completed: [INPT-03, AIE2-01, AIE2-02]
duration: 3m
completed: 2026-04-13
---

# Phase 04 Plan 03: Real E2E and Fixture Validation Summary

**Anthropic-backed runtime parsing is now wired into the UI path with pinned Claude Sonnet 4.6 config, plus credential-gated live tests and deterministic fixture diff checks.**

## Performance

- **Duration:** 3m
- **Started:** 2026-04-13T20:03:42Z
- **Completed:** 2026-04-13T20:06:57Z
- **Tasks:** 3
- **Files modified:** 12

## Accomplishments
- Added failing RED scaffolds for runtime wiring, live E2E parsing, and fixture quality assertions.
- Implemented Anthropic parse adapter + model config and wired `runtimeParseBriefService` through `App`/`InputWorkspace`.
- Completed fixture guardrails with required-field assertions and explicit field-level diff diagnostics.

## Task Commits

1. **Task 1: Add failing real-E2E and fixture-quality test scaffolds** - `d927f92` (test)
2. **Task 2: Implement Anthropic parse client and wire parseBriefService runtime backend** - `d6181c3` (feat)
3. **Task 3: Green fixture quality assertions with explicit field-level diffs** - `7b6b1c7` (test)

## Files Created/Modified
- `src/phase4/ai/anthropicParseClient.ts` - Anthropic SDK transport and normalized parse result mapping.
- `src/phase4/ai/modelConfig.ts` - Pinned model id and parse parameters.
- `src/phase4/ai/parseBriefService.ts` - Runtime service composition delegating to Anthropic adapter.
- `src/App.tsx` - UI parse flow now uses `runtimeParseBriefService.parseBrief`.
- `tests/phase4/*.test.ts` - Runtime wiring, live credential-gated E2E, and fixture quality test coverage.
- `tests/phase4/fixtures/brief-fixtures.json` - Clean/partial/ambiguous brief corpus.

## Decisions Made
- Use `@anthropic-ai/sdk` directly in a thin adapter while preserving structured error output for existing UI fallback handling.
- Keep `npm test` deterministic and isolate live Anthropic validation under `npm run test:ai:e2e`.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed Vitest mock hoisting failure in runtime wiring test**
- **Found during:** Task 2 verification
- **Issue:** `ReferenceError` from mocked adapter function initialization order
- **Fix:** Switched mock setup to `vi.hoisted(...)`
- **Files modified:** `tests/phase4/runtimeParseBackendWiring.test.ts`
- **Verification:** `npm run test -- tests/phase4/runtimeParseBackendWiring.test.ts --reporter=dot`
- **Committed in:** `d6181c3`

**2. [Rule 3 - Blocking] Unblocked `.env.example` tracking**
- **Found during:** Task 2 commit prep
- **Issue:** `.env.*` gitignore pattern blocked required `.env.example` artifact
- **Fix:** Added `!.env.example` exception in `.gitignore`
- **Files modified:** `.gitignore`
- **Verification:** file staged and committed successfully
- **Committed in:** `d6181c3`

---

**Total deviations:** 2 auto-fixed (1 bug, 1 blocking)
**Impact on plan:** Both fixes were required for passing verification and delivering planned artifacts.

## Issues Encountered
None.

## User Setup Required
Add `ANTHROPIC_API_KEY` in local `.env` to run live parsing:
- `npm run test:ai:e2e`

## Next Phase Readiness
- Phase 4 requirements for live parsing validation and fixture guardrails are implemented.
- Ready for verification pass and milestone closeout.

## Self-Check: PASSED
- FOUND: `.planning/phases/04-ai-brief-parsing-real-e2e-validation/04-03-SUMMARY.md`
- FOUND: `d927f92`
- FOUND: `d6181c3`
- FOUND: `7b6b1c7`
