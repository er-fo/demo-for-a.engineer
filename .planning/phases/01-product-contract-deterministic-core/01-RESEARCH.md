# Phase 1: Product Contract & Deterministic Core - Research

**Researched:** 2026-04-12  
**Confidence:** High for scope/contracts, Medium for implementation stack (no app code yet)

## Scope anchors from context + requirements

- Lock one **mid-rise residential** reference scenario.
- Use one **rectangular single-mass** baseline with uniform floor-to-floor height.
- Keep scope to **one-building deterministic baseline**; exclude site/urban context.
- Keep AI parsing **out of Phase 1 contract scope**.

Phase-1 requirements to satisfy in planning: `CNTR-01`, `CNTR-02`, `CNTR-03`, `METR-01`, `METR-02`, `METR-03`, `METR-04`.

## Recommended implementation approach

1. **Contract-first artifact**
   - Create a written, versioned contract for scenario boundary and explicit exclusions.
   - Define assumptions registry and caveat language template per metric.
2. **Canonical schema as single source of truth**
   - One typed schema for field names, units, defaults, and validation rules.
   - Enforce unit suffixes and deterministic defaults.
3. **Deterministic metric module**
   - Separate pure formula functions for GFA, volume, envelope/facade estimate, and proxy estimate.
   - Add traceability metadata (formula, units, assumptions, caveats) adjacent to each metric.
4. **Fixture-driven reproducibility**
   - Golden fixture inputs + expected outputs.
   - Re-run tests to ensure same input yields same output.

## Risks and mitigations

- **Scope drift:** prevent by keeping explicit exclusions in contract file.
- **Unit mismatch:** prevent with canonical schema + strict validation.
- **Formula drift:** prevent with fixture regression tests and frozen constants.
- **False confidence from AI path:** avoid by excluding AI dependencies in Phase 1 acceptance.

## Validation Architecture

### Test strategy
- Add deterministic unit tests for each requirement:
  - `CNTR-01`: scenario lock + exclusion checks
  - `CNTR-02`: schema fields/units/defaults/validation
  - `CNTR-03`: formula traceability metadata presence/shape
  - `METR-01..04`: formula correctness against fixtures and deterministic reruns

### Verification cadence
- Run targeted deterministic tests per task change.
- Run full deterministic suite before phase verification.

## Canonical refs to carry into planning

- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.planning/PROJECT.md`
- `.planning/phases/01-product-contract-deterministic-core/01-CONTEXT.md`
- `copilot-instructions.md`
