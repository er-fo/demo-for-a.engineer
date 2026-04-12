---
phase: 01-product-contract-deterministic-core
plan: 02
subsystem: testing
tags: [typescript, vitest, deterministic-metrics, traceability]
requires: []
provides:
  - Deterministic METR-01..04 formula engine with reproducible outputs
  - Fixture-backed regression coverage for metrics and rerun equality
  - Per-metric formula/assumption/units/caveat traceability registry
affects: [deterministic-core, phase-1-metrics, reporting-traceability]
tech-stack:
  added: []
  patterns: [pure-formulas, fixture-regression, traceability-registry, tdd-red-green]
key-files:
  created:
    - src/core/metrics/types.ts
    - src/core/metrics/formulas.ts
    - src/core/metrics/traceability.ts
    - src/core/metrics/calculateDeterministicMetrics.ts
    - tests/deterministic/fixtures/metricFixtures.ts
    - tests/deterministic/metrics.test.ts
    - tests/deterministic/traceability.test.ts
  modified:
    - src/core/metrics/calculateDeterministicMetrics.ts
key-decisions:
  - "Use square-footprint perimeter approximation for deterministic envelope estimates from area-only canonical inputs."
  - "Return formula traceability alongside metrics so downstream summaries can expose assumptions and caveats."
patterns-established:
  - "Metrics are computed through pure deterministic functions and fixture-locked expected values."
  - "Each TDD task follows test-first commits before implementation commits."
requirements-completed: [CNTR-03, METR-01, METR-02, METR-03, METR-04]
duration: 3min
completed: 2026-04-12
---

# Phase 1 Plan 2: Deterministic metric engine summary

**Deterministic GFA/volume/envelope/proxy computation now ships with fixture-backed reproducibility tests and full per-metric traceability metadata.**

## Performance

- **Duration:** 3 min
- **Started:** 2026-04-12T17:28:57Z
- **Completed:** 2026-04-12T17:31:28Z
- **Tasks:** 3
- **Files modified:** 7

## Accomplishments
- Added typed deterministic metric contracts and fixed golden fixtures for METR-01..04.
- Implemented pure formula functions and canonical-input orchestration with stable rerun output equality.
- Added complete traceability registry with explicit proxy "rough estimate" caveat coverage.

## Task Commits

1. **Task 1: Define metric interfaces and deterministic fixtures** - `b86ea2c` (feat)
2. **Task 2: Implement deterministic formulas for METR-01 through METR-04** - `fcc2e38` (test), `91fe626` (feat)
3. **Task 3: Add formula traceability metadata and caveat coverage** - `2c0c503` (test), `f874ab7` (feat)

## Files Created/Modified
- `src/core/metrics/types.ts` - Shared metric and traceability type contracts.
- `tests/deterministic/fixtures/metricFixtures.ts` - Canonical fixture input with locked expected outputs.
- `tests/deterministic/metrics.test.ts` - METR-01..04 deterministic behavior and rerun-equality tests.
- `src/core/metrics/formulas.ts` - Pure deterministic formula implementations.
- `src/core/metrics/calculateDeterministicMetrics.ts` - Canonical-input validation + composed metric output.
- `src/core/metrics/traceability.ts` - Formula/assumption/unit/caveat metadata per metric.
- `tests/deterministic/traceability.test.ts` - CNTR-03 metadata completeness and proxy caveat enforcement.

## Decisions Made
- Use fixed material-intensity constants keyed by `materialProxy` to keep proxy estimates reproducible.
- Validate calculator input through `canonicalInputSchema.parse` at runtime boundary before formula execution.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- Deterministic metric core and traceability contracts are ready for UI/report consumption in downstream phases.
- Phase 1 requirements for metric correctness and caveat transparency are now test-enforced.

## Self-Check: PASSED
