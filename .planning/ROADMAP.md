# Roadmap: Project Brief -> Massing -> Engineering Summary

## Overview

Deliver a demo-ready flow where users can provide project intent, generate massing, inspect deterministic engineering outputs with traceability, optionally use AI brief parsing, and validate AI quality through real E2E tests.

## Phases

- [ ] **Phase 1: Structured Input Foundation** - Users can start from a sample or manual structured fields.
- [ ] **Phase 2: Deterministic Massing & Metrics Core** - System produces massing and core engineering metrics from structured inputs.
- [ ] **Phase 3: 3D Review & Engineering Summary UX** - Users can inspect geometry, traceability, and summary outputs in-app and export a report.
- [ ] **Phase 4: Optional AI Brief Parsing Flow** - Users can parse briefs with AI, review/edit results, and safely fall back to manual input.
- [ ] **Phase 5: AI Parsing Quality Validation** - Real API-backed E2E tests and prompt fixtures verify AI parsing reliability.

## Phase Details

### Phase 1: Structured Input Foundation
**Goal**: Users can initialize a project through a sample scenario or direct structured input.
**Depends on**: Nothing (first phase)
**Requirements**: INPT-01, INPT-02
**Success Criteria** (what must be TRUE):
  1. User can start the demo by selecting a predefined sample scenario.
  2. User can manually enter required structured parameters (project type, footprint, floors, floor-to-floor height, facade/material assumptions).
  3. Submitted structured inputs are retained as the active project input set for downstream generation.
**Plans**: TBD
**UI hint**: yes

### Phase 2: Deterministic Massing & Metrics Core
**Goal**: Structured inputs deterministically produce baseline building geometry quantities and engineering estimates.
**Depends on**: Phase 1
**Requirements**: MASS-01, METR-01, METR-02, METR-03, METR-04
**Success Criteria** (what must be TRUE):
  1. System generates a simple 3D building mass from the active structured input set.
  2. System returns gross floor area and gross volume values for the generated massing case.
  3. System returns facade/envelope estimate and rough material/embodied-carbon proxy estimate for the same case.
  4. Re-running the same inputs yields the same computed outputs.
**Plans**: TBD

### Phase 3: 3D Review & Engineering Summary UX
**Goal**: Users can review geometry and engineering outputs in a transparent summary experience and export results.
**Depends on**: Phase 2
**Requirements**: MASS-02, TRAC-01, RPRT-01, RPRT-02
**Success Criteria** (what must be TRUE):
  1. User can view generated building massing in a browser-based 3D scene.
  2. User can open each computed metric and inspect assumptions, units, and formula traceability.
  3. User can view a concise engineering summary panel suitable for stakeholder review.
  4. User can export a report artifact containing key inputs, outputs, assumptions, and formulas.
**Plans**: TBD
**UI hint**: yes

### Phase 4: Optional AI Brief Parsing Flow
**Goal**: Users can use AI parsing for brief intake without blocking completion when AI is unavailable or invalid.
**Depends on**: Phase 3
**Requirements**: INPT-03, INPT-04, AIE2-03
**Success Criteria** (what must be TRUE):
  1. User can submit a short natural-language brief and receive parsed structured fields using Claude Sonnet 4.6.
  2. User can review and edit parsed fields before generation.
  3. If parsing fails validation or service availability, user can continue via manual structured input and still complete the flow.
**Plans**: TBD
**UI hint**: yes

### Phase 5: AI Parsing Quality Validation
**Goal**: AI parsing quality is verifiable through repeatable real-environment tests and fixtures.
**Depends on**: Phase 4
**Requirements**: AIE2-01, AIE2-02
**Success Criteria** (what must be TRUE):
  1. With valid local Anthropic credentials, real end-to-end AI parsing tests execute and report pass/fail outcomes.
  2. Prompt-tuning fixtures run against expected structured-output targets and expose deviations for parsing quality checks.
**Plans**: TBD

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Structured Input Foundation | 0/TBD | Not started | - |
| 2. Deterministic Massing & Metrics Core | 0/TBD | Not started | - |
| 3. 3D Review & Engineering Summary UX | 0/TBD | Not started | - |
| 4. Optional AI Brief Parsing Flow | 0/TBD | Not started | - |
| 5. AI Parsing Quality Validation | 0/TBD | Not started | - |
