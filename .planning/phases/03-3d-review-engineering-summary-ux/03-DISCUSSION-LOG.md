# Phase 3: 3D Review & Engineering Summary UX - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-12T18:45:13Z
**Phase:** 03-3d-review-engineering-summary-ux
**Areas discussed:** 3D review interactions, Traceability panel UX, Engineering summary layout, Report export format

---

## 3D review interactions

| Option | Description | Selected |
|--------|-------------|----------|
| Orbit controls with fit-to-model on load (Recommended) | Familiar inspection flow with immediate framing of generated geometry. | ✓ |
| Fly/first-person navigation | Navigation model optimized for walkthroughs rather than quick review. | |
| Fixed isometric viewpoints only | Simpler controls but limited inspection flexibility. | |

**User's choice:** Orbit controls with fit-to-model on load  
**Notes:** Locked as default navigation model for Phase 3.

| Option | Description | Selected |
|--------|-------------|----------|
| Click to select mass and show right-side details panel (Recommended) | Persistent selection state with inspectable details. | ✓ |
| Hover-only tooltip details, no persistent selection | Faster glance behavior but weaker auditability. | |
| No selection state; details only in summary panel | Simplest implementation but disconnects scene inspection from details. | |

**User's choice:** Click to select mass and show right-side details panel  
**Notes:** Selection must drive a dedicated details panel.

| Option | Description | Selected |
|--------|-------------|----------|
| Basic read-only dimensions (width/depth/height) from deterministic mass data (Recommended) | Transparent, low-risk geometry inspection aligned with deterministic scope. | ✓ |
| Interactive point-to-point measurement tool | Richer capability with higher UX and implementation complexity. | |
| No measurement display in this phase | Defers geometric dimension transparency. | |

**User's choice:** Basic read-only dimensions (width/depth/height) from deterministic mass data  
**Notes:** Measurement tooling beyond read-only dimensions is deferred.

| Option | Description | Selected |
|--------|-------------|----------|
| Use That Open for viewer setup/navigation only; keep engineering calculations in existing deterministic core (Recommended) | Preserves deterministic calculation authority while using viewer tooling where helpful. | ✓ |
| Deep That Open integration for both viewing and engineering metrics | Risks coupling engineering truth to viewer stack. | |
| Skip That Open entirely and stay pure Three.js | Removes potential viewer affordance benefits called out in roadmap note. | |

**User's choice:** Use That Open for viewer setup/navigation only; keep engineering calculations in existing deterministic core  
**Notes:** That Open remains optional/limited to viewer concerns in Phase 3.

---

## Traceability panel UX

| Option | Description | Selected |
|--------|-------------|----------|
| Expandable metric rows in summary panel with inline details (Recommended) | Keeps traceability near metrics without navigation jumps. | ✓ |
| Separate modal per metric | Focused view but higher interaction friction. | |
| Dedicated full-page traceability view | Strong depth but larger scope than needed for this phase. | |

**User's choice:** Expandable metric rows in summary panel with inline details  
**Notes:** No dedicated traceability page required in this phase.

| Option | Description | Selected |
|--------|-------------|----------|
| Formula text + units + assumptions + caveat + source input fields (Recommended) | Full transparency contract in one place. | ✓ |
| Formula + final value only | Omits key audit context. | |
| Assumptions/caveat only | Lacks explicit formula and input linkage. | |

**User's choice:** Formula text + units + assumptions + caveat + source input fields  
**Notes:** This depth is required whenever a metric row is expanded.

| Option | Description | Selected |
|--------|-------------|----------|
| Show each metric’s required input fields with current values and unit badges (Recommended) | Makes metric provenance explicit and review-friendly. | ✓ |
| List only field names without values | Reduced clarity for stakeholder review/export consistency. | |
| No explicit linkage; rely on formula text | Weak traceability and harder debugging. | |

**User's choice:** Show each metric’s required input fields with current values and unit badges  
**Notes:** Value+unit linkage is part of minimum Phase 3 traceability.

| Option | Description | Selected |
|--------|-------------|----------|
| Always-visible warning strip for each metric that has caveats (Recommended) | Prevents caveat information from being hidden. | ✓ |
| Collapsible caveat section hidden by default | Risks missing critical cautionary context. | |
| Only include caveats in exported report | Leaves in-app review under-informed. | |

**User's choice:** Always-visible warning strip for each metric that has caveats  
**Notes:** Caveat prominence is mandatory in the UI.

---

## Engineering summary layout

| Option | Description | Selected |
|--------|-------------|----------|
| KPI cards at top, grouped metric sections below (Recommended) | Scannable summary-first layout with drilldown below. | ✓ |
| Single long table of all metrics | Dense but less hierarchy for quick review. | |
| Tabbed sections (Loads, Geometry, Envelope) | More structure but extra navigation overhead. | |

**User's choice:** KPI cards at top, grouped metric sections below  
**Notes:** Top-level hierarchy is fixed for Phase 3 summary UI.

| Option | Description | Selected |
|--------|-------------|----------|
| Three KPIs: Floor Area, Envelope Ratio, Daylight Proxy (Recommended) | Balanced high-signal overview for stakeholder review. | ✓ |
| Five KPIs including structural and cost proxies | Larger scope than needed for Phase 3. | |
| One KPI only with full details below | Too little headline context. | |

**User's choice:** Three KPIs: Floor Area, Envelope Ratio, Daylight Proxy  
**Notes:** KPI count and content are explicitly locked.

| Option | Description | Selected |
|--------|-------------|----------|
| By discipline: Geometry, Envelope, Daylight with consistent row pattern (Recommended) | Predictable grouping aligned with engineering review mental model. | ✓ |
| Alphabetically by metric name | Easy sort but semantically weaker grouping. | |
| By source input field dependency | Optimized for implementation tracing, less clear for reviews. | |

**User's choice:** By discipline: Geometry, Envelope, Daylight with consistent row pattern  
**Notes:** Discipline grouping chosen for readability and consistency.

| Option | Description | Selected |
|--------|-------------|----------|
| Collapsed groups by default, preserve user toggle state during session (Recommended) | Reduces initial cognitive load while respecting user inspection flow. | ✓ |
| All groups expanded by default | Potentially noisy on first render. | |
| Only first group expanded by default | Mixed default state without explicit rationale. | |

**User's choice:** Collapsed groups by default, preserve user toggle state during session  
**Notes:** Session-level toggle persistence is required.

---

## Report export format

| Option | Description | Selected |
|--------|-------------|----------|
| Single PDF engineering summary report (Recommended) | Clear deliverable format for stakeholder sharing. | ✓ |
| JSON-only machine-readable export | Useful for systems integration but not best for reviewers. | |
| Both PDF and JSON in one action | Broadens output scope beyond immediate phase need. | |

**User's choice:** Single PDF engineering summary report  
**Notes:** Export scope remains intentionally narrow in Phase 3.

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, include one current-view snapshot near the top (Recommended) | Adds visual context directly tied to reviewed geometry. | ✓ |
| No, metrics-only text report | Omits direct visual grounding. | |
| Include multiple orthographic snapshots | Stronger coverage but higher complexity and report bloat. | |

**User's choice:** Yes, include one current-view snapshot near the top  
**Notes:** Exactly one snapshot is sufficient for Phase 3.

| Option | Description | Selected |
|--------|-------------|----------|
| Compact traceability block: formula, inputs with values/units, caveat (Recommended) | Preserves transparency while keeping report concise. | ✓ |
| Full expanded UI detail verbatim | Too verbose for concise stakeholder artifact. | |
| Final values only without traceability | Fails transparency requirements. | |

**User's choice:** Compact traceability block: formula, inputs with values/units, caveat  
**Notes:** Report should mirror core traceability contract in compact form.

| Option | Description | Selected |
|--------|-------------|----------|
| scenario-id + UTC timestamp in filename; include app version in footer (Recommended) | Improves auditability and reproducibility of exported artifacts. | ✓ |
| User-entered custom filename only | Weakens deterministic naming and traceability. | |
| Incremental local counter (report-1, report-2) | Less informative and harder to correlate to scenario state. | |

**User's choice:** scenario-id + UTC timestamp in filename; include app version in footer  
**Notes:** Version metadata is required in exported report footer.

---

## the agent's Discretion

- Exact UI composition details for summary and selection panels.
- Exact choice of PDF generation/snapshot capture implementation libraries.

## Deferred Ideas

- Interactive point-to-point measurement tool.
- Multi-snapshot (orthographic) export variants.
- JSON export mode.
