# Phase 3: 3D Review & Engineering Summary UX - Context

**Gathered:** 2026-04-12
**Status:** Ready for planning

<domain>
## Phase Boundary

Enable users to review generated massing in an interactive 3D scene, inspect deterministic metric traceability directly in the summary experience, and export a concise PDF engineering report that includes key inputs/outputs, caveats, formulas, and a single current-view snapshot.

</domain>

<decisions>
## Implementation Decisions

### 3D review interactions
- **D-01:** Default 3D navigation is **orbit controls with fit-to-model on load**.
- **D-02:** Geometry inspection uses **click-to-select**, showing a **right-side details panel** for the selected mass.
- **D-03:** Phase 3 includes **basic read-only dimensions** (width/depth/height) derived from deterministic mass data.
- **D-04:** **That Open is viewer-layer only** in this phase (scene setup/navigation/selection affordances); deterministic engineering calculations remain in the existing core.

### Traceability panel UX
- **D-05:** Metric traceability is accessed via **expandable metric rows in the summary panel** (inline, no separate page/modal by default).
- **D-06:** Expanded traceability shows **formula text, units, assumptions, caveat, and source input fields**.
- **D-07:** Each metric lists **required source input fields with current values and unit badges**.
- **D-08:** Metrics with caveats must show an **always-visible warning strip** (not hidden by default).

### Engineering summary layout
- **D-09:** Summary panel structure is **KPI cards at top** with **grouped metric sections below**.
- **D-10:** Phase 3 top KPIs are **Floor Area**, **Envelope Ratio**, and **Daylight Proxy**.
- **D-11:** Metric groups are organized by discipline: **Geometry**, **Envelope**, **Daylight**, using a consistent row pattern.
- **D-12:** Metric groups are **collapsed by default** and preserve user toggle state during the session.

### Report export format
- **D-13:** Phase 3 export output is a **single PDF engineering summary report**.
- **D-14:** The PDF includes **one snapshot of the current 3D view** near the top.
- **D-15:** Each metric in the PDF includes a **compact traceability block** (formula, inputs with values/units, caveat).
- **D-16:** Export naming uses **scenario-id + UTC timestamp** in filename; report footer includes app version.

### the agent's Discretion
- Exact UI component composition/styling details, as long as the locked interaction and information hierarchy above are preserved.
- Exact wording/microcopy for labels and helper text, provided semantic meaning and caveat visibility remain intact.
- Technical implementation choice for PDF generation and view snapshot capture, provided output stays deterministic and reproducible from current app state.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Scope and requirements
- `.planning/ROADMAP.md` — Phase 3 goal, dependencies, requirements, and success criteria.
- `.planning/REQUIREMENTS.md` — `MASS-02`, `MASS-03`, `TRAC-01`, `RPRT-01`, `RPRT-02` definitions and mapping.
- `.planning/PROJECT.md` — product constraints (deterministic transparency, selective That Open usage, browser-first delivery).

### Carry-forward constraints from prior phases
- `.planning/phases/01-product-contract-deterministic-core/01-CONTEXT.md` — locked deterministic scenario assumptions and exclusions.
- `.planning/phases/02-structured-input-massing-generation/02-CONTEXT.md` — input-flow constraints and deterministic generate gate behavior.
- `.planning/phases/02-structured-input-massing-generation/02-UI-SPEC.md` — interaction/copy/color/spacing constraints already approved for adjacent UI surfaces.

### Existing code surfaces to extend
- `src/phase2/massing/types.ts` — canonical massing descriptor and dimensions source for read-only geometry details.
- `src/phase2/massing/generateMassing.ts` — deterministic mass geometry generation contract.
- `src/phase2/components/MassingPreview.tsx` — current Three.js render surface to evolve for interactive Phase 3 review.
- `src/core/metrics/calculateDeterministicMetrics.ts` — deterministic metric pipeline entry point.
- `src/core/metrics/traceability.ts` — formula/assumption/unit/caveat metadata source for UI and report.
- `src/App.tsx` — top-level wiring between input flow, generated massing, and presentation surfaces.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/phase2/components/MassingPreview.tsx`: already renders deterministic mass geometry from `MassingDescriptor`.
- `src/phase2/massing/types.ts`: typed dimensions and metadata for geometry details panel.
- `src/core/metrics/calculateDeterministicMetrics.ts`: computes deterministic metrics + traceability in one typed result.
- `src/core/metrics/traceability.ts`: explicit formulas, assumptions, units, and caveat strings suitable for panel/report reuse.

### Established Patterns
- Deterministic computations remain in pure, typed core modules with schema validation at boundaries.
- React state is managed locally with explicit user actions (no hidden auto-generation loops).
- Testing style is requirement-oriented with focused Vitest suites under `tests/phase2/` and `tests/deterministic/`.

### Integration Points
- `App.tsx` currently owns active snapshot and generated massing; Phase 3 should extend this flow to also compute/persist summary payload and traceability data for panel + export.
- 3D selection state should connect massing scene interactions to the right-side details panel without changing deterministic generation rules.
- Report export should draw from the same active data model used by on-screen summary/traceability to avoid divergence.

</code_context>

<specifics>
## Specific Ideas

- Keep 3D interaction approachable: orbit/fit defaults and click-select details are the minimum viable inspection layer for this phase.
- Keep traceability visible by default where caveats exist; avoid hidden warning states.
- Keep exported artifact concise and stakeholder-friendly while preserving deterministic transparency.

</specifics>

<deferred>
## Deferred Ideas

- Interactive point-to-point measurement tools beyond basic read-only dimensions.
- Full-screen traceability pages or modal-heavy drilldown UX.
- Multi-snapshot or orthographic report exports.
- Combined PDF+JSON export mode.

</deferred>

---

*Phase: 03-3d-review-engineering-summary-ux*
*Context gathered: 2026-04-12*
