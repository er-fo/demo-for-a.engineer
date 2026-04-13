# Roadmap: Project Brief -> Massing -> Engineering Summary

## Overview

Deliver a production-ready first release where users can provide tightly scoped project input, generate deterministic massing, inspect engineering outputs with traceability, export a concise review artifact, render the 3D review layer with selectively used That Open tooling, and validate real Claude Sonnet 4.6 brief parsing through end-to-end tests without making AI the product core.

## Phases

- [x] **Phase 1: Product Contract & Deterministic Core** - Lock the exact release scenario, canonical schema, assumptions, and formulas. (completed 2026-04-12)
- [x] **Phase 2: Structured Input & Massing Generation** - Users can start from a sample or manual fields and produce deterministic massing. (completed 2026-04-12)
- [x] **Phase 3: 3D Review & Engineering Summary UX** - Users can inspect geometry, traceability, and export a concise report artifact. (completed 2026-04-12)
- [ ] **Phase 4: Optional AI Brief Parsing** - Users can parse briefs with AI, review/edit results, and safely fall back to manual input.

## Phase Details

### Phase 1: Product Contract & Deterministic Core
**Goal**: The product has a locked release contract, canonical input schema, assumptions registry, and deterministic metric formulas.
**Depends on**: Nothing (first phase)
**Requirements**: CNTR-01, CNTR-02, CNTR-03, METR-01, METR-02, METR-03, METR-04
**Success Criteria** (what must be TRUE):
  1. Team has one explicitly chosen demo scenario with fixed scope and clear exclusions.
  2. Canonical input schema is defined with field names, units, defaults, and validation rules.
  3. Each reported metric has an explicit formula, units, assumptions, and caveat language.
  4. Deterministic metric fixtures exist and re-running the same inputs yields the same outputs.
**Plans**: 2 plans
Plans:
- [ ] 01-01-PLAN.md — Bootstrap deterministic validation workspace and lock Phase 1 scenario/schema contract.
- [ ] 01-02-PLAN.md — Implement deterministic metric formulas with full traceability metadata and fixtures.

### Phase 2: Structured Input & Massing Generation
**Goal**: Users can initialize the chosen scenario through samples or manual fields and produce deterministic massing from canonical inputs.
**Depends on**: Phase 1
**Requirements**: INPT-01, INPT-02, MASS-01
**Success Criteria** (what must be TRUE):
  1. User can start the demo by selecting the predefined sample scenario.
  2. User can manually enter required structured parameters for the chosen scenario.
  3. Submitted inputs are validated against the canonical schema and retained as the active project input set.
  4. System generates a simple 3D building mass from the active structured input set.
**Plans**: 3 plans
Plans:
- [x] 02-01-PLAN.md — Bootstrap Phase 2 browser/runtime, interface contracts, and requirement test scaffolds. (completed 2026-04-12)
- [ ] 02-02-PLAN.md — Implement sample/manual structured-input flow with canonical validation and explicit generate gate.
- [ ] 02-03-PLAN.md — Implement deterministic massing generation and Three.js preview wiring from validated inputs.
**UI hint**: yes
**Implementation note**: This phase may use basic Three.js-only generated geometry first. That Open integration belongs where it adds browser BIM/viewer value, not where it would blur deterministic domain logic.

### Phase 3: 3D Review & Engineering Summary UX
**Goal**: Users can review geometry and deterministic engineering outputs in a transparent summary experience and export results.
**Depends on**: Phase 2
**Requirements**: MASS-02, TRAC-01, RPRT-01, RPRT-02
**Success Criteria** (what must be TRUE):
  1. User can view generated building massing in a browser-based 3D scene.
  2. User can open each computed metric and inspect assumptions, units, and formula traceability.
  3. User can view a concise engineering summary panel suitable for stakeholder review.
  4. User can export a report artifact containing key inputs, outputs, assumptions, and formulas.
**Plans**: 3 plans
Plans:
- [x] 04-01-PLAN.md — Define AI Brief contracts, parse lifecycle state transitions, and merge/fallback core tests.
- [x] 04-02-PLAN.md — Implement AI Brief workspace UX (blur parse, review/edit badges, fallback/retry) with canonical gate preserved.
- [x] 04-03-PLAN.md — Add Anthropic adapter plus opt-in real E2E and prompt-fixture quality suites.
**UI hint**: yes
**Implementation note**: This is the main place to use That Open Components or Components Front for scene setup, navigation, selection, measurements, and BIM-style viewer affordances if they improve clarity.

### Phase 4: AI Brief Parsing & Real E2E Validation
**Goal**: Users can use Claude Sonnet 4.6 for brief intake, validate the parser through real end-to-end tests, and still complete the flow if AI is unavailable or invalid.
**Depends on**: Phase 3
**Requirements**: INPT-03, INPT-04, AIE2-01, AIE2-02, AIE2-03
**Success Criteria** (what must be TRUE):
  1. User can submit a short natural-language brief and receive parsed structured fields through Claude Sonnet 4.6.
  2. User can review and edit parsed fields before generation.
  3. If parsing fails validation or service availability, user can continue via manual structured input and still complete the flow.
  4. With valid local Anthropic credentials, real end-to-end AI parsing tests execute and report pass/fail outcomes.
  5. Prompt-tuning fixtures run against expected structured-output targets and expose deviations for parsing quality checks.
**Plans**: TBD
**UI hint**: yes

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Product Contract & Deterministic Core | 2/2 | Complete    | 2026-04-12 |
| 2. Structured Input & Massing Generation | 3/3 | Complete    | 2026-04-12 |
| 3. 3D Review & Engineering Summary UX | 3/3 | Complete    | 2026-04-12 |
| 4. AI Brief Parsing & Real E2E Validation | 0/TBD | Not started | - |
