# Requirements: Project Brief -> Massing -> Engineering Summary

**Defined:** 2026-04-12  
**Core Value:** Turn early building intent into inspectable geometry plus explicit engineering outputs with clear assumptions and formulas.

## v1 Requirements

### Input

- [ ] **INPT-01**: User can select a predefined sample project scenario to start the demo flow
- [ ] **INPT-02**: User can enter structured building parameters (project type, footprint, floors, floor-to-floor height, facade/material assumptions)
- [ ] **INPT-03**: User can submit a short natural-language brief that is parsed into structured fields using Claude Sonnet 4.6
- [ ] **INPT-04**: User can review and edit AI-parsed fields before model generation

### Massing

- [ ] **MASS-01**: System can generate a simple 3D building mass directly from structured inputs
- [ ] **MASS-02**: User can view generated massing in a browser-based 3D scene

### Engineering Metrics

- [ ] **METR-01**: System can compute gross floor area from generated massing inputs
- [ ] **METR-02**: System can compute gross volume from generated massing inputs
- [ ] **METR-03**: System can compute facade/envelope estimate from generated massing inputs
- [ ] **METR-04**: System can compute a rough material or embodied-carbon proxy estimate with explicit caveats

### Transparency & Reporting

- [ ] **TRAC-01**: For each computed output, user can inspect assumptions, units, and formula traceability
- [ ] **RPRT-01**: UI can present a concise engineering summary panel suitable for stakeholder review
- [ ] **RPRT-02**: User can export a concise report artifact capturing key inputs, outputs, assumptions, and formulas

### AI Quality & E2E

- [ ] **AIE2-01**: Project includes real end-to-end AI parsing tests using Anthropic API credentials from local environment
- [ ] **AIE2-02**: Project includes prompt-tuning fixtures with expected structured-output targets for brief parsing quality checks
- [ ] **AIE2-03**: If AI parsing fails validation or availability, user can continue through manual structured input path

## v2 Requirements

### Model-Aware UX

- **MUX-01**: User can highlight which geometric elements drive each reported metric
- **MUX-02**: User can compare two scenarios side by side in one summary view

### Interoperability

- **INTP-01**: User can import one IFC sample model as an optional geometry source
- **INTP-02**: System can normalize imported unit metadata for quantity consistency checks

## Out of Scope

| Feature | Reason |
|---------|--------|
| Full BIM authoring/editing workflows | Too broad for pre-internship prototype scope |
| Fusion-first implementation | Misaligned with AEC/browser signal required for this artifact |
| Multi-user/auth/file management | Not needed for core proof-of-value demo |
| Generic chatbot copilot | Weakens engineering transparency and strategic clarity |
| Deep production IFC interoperability | High complexity relative to v1 demo goals |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| INPT-01 | Phase 1 | Pending |
| INPT-02 | Phase 1 | Pending |
| INPT-03 | Phase 4 | Pending |
| INPT-04 | Phase 4 | Pending |
| MASS-01 | Phase 2 | Pending |
| MASS-02 | Phase 3 | Pending |
| METR-01 | Phase 2 | Pending |
| METR-02 | Phase 2 | Pending |
| METR-03 | Phase 2 | Pending |
| METR-04 | Phase 2 | Pending |
| TRAC-01 | Phase 3 | Pending |
| RPRT-01 | Phase 3 | Pending |
| RPRT-02 | Phase 3 | Pending |
| AIE2-01 | Phase 5 | Pending |
| AIE2-02 | Phase 5 | Pending |
| AIE2-03 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 16 total
- Mapped to phases: 16
- Unmapped: 0

---
*Requirements defined: 2026-04-12*  
*Last updated: 2026-04-12 after roadmap phase mapping*
