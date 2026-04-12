# Requirements: Project Brief -> Massing -> Engineering Summary

**Defined:** 2026-04-12  
**Core Value:** Turn early building intent into inspectable geometry plus explicit engineering outputs with clear assumptions and formulas.

## v1 Requirements

### MVP Contract

- [x] **CNTR-01**: Team has one explicitly chosen demo scenario with fixed scope and documented exclusions
- [x] **CNTR-02**: Canonical input schema defines field names, units, defaults, and validation rules for the chosen scenario
- [x] **CNTR-03**: Each reported metric has documented formula traceability, assumptions, and caveat language

### Input

- [x] **INPT-01**: User can select a predefined sample project scenario to start the demo flow
- [x] **INPT-02**: User can enter structured building parameters (project type, footprint, floors, floor-to-floor height, facade/material assumptions)
- [ ] **INPT-03**: User can submit a short natural-language brief that is parsed into structured fields through Claude Sonnet 4.6
- [ ] **INPT-04**: User can review and edit AI-parsed fields before model generation

### Massing

- [x] **MASS-01**: System can generate a simple 3D building mass directly from structured inputs
- [ ] **MASS-02**: User can view generated massing in a browser-based 3D scene
- [ ] **MASS-03**: Viewer implementation can use That Open browser components where they improve navigation, interaction, or BIM-style scene handling without becoming the source of engineering calculations

### Engineering Metrics

- [x] **METR-01**: System can compute gross floor area from generated massing inputs
- [x] **METR-02**: System can compute gross volume from generated massing inputs
- [x] **METR-03**: System can compute facade/envelope estimate from generated massing inputs
- [x] **METR-04**: System can compute a rough material or embodied-carbon proxy estimate with explicit caveats

### Transparency & Reporting

- [ ] **TRAC-01**: For each computed output, user can inspect assumptions, units, and formula traceability
- [ ] **RPRT-01**: UI can present a concise engineering summary panel suitable for stakeholder review
- [ ] **RPRT-02**: User can export a concise report artifact capturing key inputs, outputs, assumptions, and formulas

### AI Quality & E2E

- [ ] **AIE2-01**: Project includes real end-to-end AI parsing tests using local Anthropic credentials and Claude Sonnet 4.6
- [ ] **AIE2-02**: Project includes prompt-tuning fixtures with expected structured-output targets for brief parsing quality checks
- [ ] **AIE2-03**: If AI parsing is unavailable or invalid, user can continue through the manual structured input path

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
| CNTR-01 | Phase 1 | Complete |
| CNTR-02 | Phase 1 | Complete |
| CNTR-03 | Phase 1 | Complete |
| INPT-01 | Phase 2 | Complete |
| INPT-02 | Phase 2 | Complete |
| INPT-03 | Phase 4 | Pending |
| INPT-04 | Phase 4 | Pending |
| MASS-01 | Phase 2 | Complete |
| MASS-02 | Phase 3 | Pending |
| MASS-03 | Phase 3 | Pending |
| METR-01 | Phase 1 | Complete |
| METR-02 | Phase 1 | Complete |
| METR-03 | Phase 1 | Complete |
| METR-04 | Phase 1 | Complete |
| TRAC-01 | Phase 3 | Pending |
| RPRT-01 | Phase 3 | Pending |
| RPRT-02 | Phase 3 | Pending |
| AIE2-01 | Phase 4 | Pending |
| AIE2-02 | Phase 4 | Pending |
| AIE2-03 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19
- Unmapped: 0

---
*Requirements defined: 2026-04-12*  
*Last updated: 2026-04-12 after roadmap tightening and Claude Sonnet 4.6 E2E scope confirmation*
