# Architecture Research

**Domain:** Browser-based AEC prototype (Project Brief -> Massing -> Engineering Summary)  
**Researched:** 2026-04-12  
**Confidence:** Medium-high

## Recommended Architecture

1. Browser app (React) for input, 3D visualization, and report panel.
2. Shared domain core for schema validation, massing generation, quantity calculations, and traceability.
3. Thin backend endpoint for optional Claude parsing to keep API key server-side.
4. Local scenario persistence for MVP reproducibility.

## Component Boundaries

| Component | Responsibility |
|---|---|
| Input UI | Structured form + optional free-text brief |
| Brief parser adapter | Claude call + structured output validation |
| Schema layer | Canonical input/output and unit validation |
| Massing engine | Generate simple geometry from canonical inputs |
| Viewer adapter | Render massing in browser with That Open/three |
| Quantity engine | Deterministic calculations and assumptions usage |
| Traceability layer | Formula + assumptions provenance per output |
| Report panel | Present outputs and traceability transparently |

## Data Flow

1. User provides structured input (or optional free-text brief).
2. If free-text is used, parser returns schema-validated fields.
3. Canonical fields feed both massing and quantity engines.
4. Viewer renders geometry; report panel displays computed outputs.
5. Each output includes assumptions, formulas, and unit/context trace.

## Build Order (roadmap hints)

1. Schema + units + assumptions registry
2. Deterministic quantity engine + tests
3. Massing generation
4. 3D viewer integration
5. Report + traceability UI
6. Optional AI parsing and E2E prompt-tuning harness

## Architectural Rules

- Single canonical schema across parser, geometry, and calculations.
- Do not compute engineering quantities from viewer mesh state.
- AI parsing is optional and replaceable; manual structured input always works.
- Every reported metric must expose formula, assumptions, and units.

## Source Inputs

- `.planning/PROJECT.md`
- `PRODUCT_DECISION.md`
- `task.md`
- `links.md`

---
*Architecture research for roadmap phase decomposition*
