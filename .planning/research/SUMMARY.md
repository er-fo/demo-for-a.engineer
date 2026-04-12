# Project Research Summary

**Project:** Project Brief -> Massing -> Engineering Summary  
**Domain:** Browser-based AEC prototype for transparent early-stage engineering estimates  
**Researched:** 2026-04-12  
**Confidence:** MEDIUM-HIGH

## Executive Summary

This product is a narrowly scoped, browser-first AEC prototype that converts early project intent into simple building massing plus a transparent engineering summary. The research converges on a deterministic core (schema, units, formulas, assumptions) with optional AI only for brief parsing. Experts build this kind of tool by keeping computation auditable, geometry simple, and UX centered on trust (input -> model -> metric -> formula provenance).

Recommended approach: implement a strict canonical schema first, then deterministic quantity logic and traceability, then 3D visualization, then reporting UX, and only then Claude Sonnet 4.6 brief parsing through a thin backend plus real E2E validation. This preserves reliability and keeps AI additive rather than foundational while still making the AI layer a credible demo asset.

Key risks are strategic drift (chatbot/CAD toy perception), opaque outputs, and brittle AI parsing contaminating downstream metrics. Mitigate with a hard MVP contract, mandatory per-metric traceability, schema/range/unit validation with fail-closed parsing, and offline/manual fallback paths.

## Key Findings

### Recommended Stack

The stack is optimized for speed, transparency, and browser delivery: TypeScript + React/Vite + three.js with selective That Open usage for UI and visualization; Node backend only for secure LLM proxying; Zod for schema rigor; Zustand for lightweight state; Vitest/Playwright for deterministic and E2E validation.

**Core technologies:**
- **TypeScript 5.x**: shared typed domain contracts across parser, geometry, and metrics.
- **React 19 + Vite 8**: fast browser iteration for prototype delivery.
- **three.js + That Open Components / Components Front**: AEC-aligned browser 3D foundation for viewer-level BIM tooling.
- **Node.js 20+**: thin server boundary to protect Anthropic keys.
- **@anthropic-ai/sdk with Claude Sonnet 4.6 via thin backend adapter**: brief parsing and real E2E validation.
- **Zod 4.x**: strict schema/range/unit validation.
- **Vitest + Playwright**: deterministic formula correctness + AI parsing E2E checks.

### Where To Use That Open

Official That Open sources describe:

- **Open BIM Components** as a collection of BIM tools based on Three.js for browser-based 3D BIM applications, including features such as postproduction, dimensions, floorplan navigation, and DXF export.
- `@thatopen/components` as core functionality compatible with browser and Node.js environments.
- `@thatopen/components-front` as browser-only frontend functionality.
- **web-ifc** as a JavaScript library to read and write IFC files at native speeds.

That leads to a clear implementation boundary:

- **Use That Open in the viewer layer** for scene setup, camera/navigation helpers, interaction tooling, measurements, and BIM-style browser affordances.
- **Use web-ifc only where IFC handling becomes necessary**, such as optional future IFC import or inspection paths.
- **Do not use That Open as the source of engineering truth**. Canonical schema, assumptions, units, formulas, and quantity outputs must remain in our own deterministic domain layer.

This split preserves the AEC signal without letting viewer tooling dictate engineering logic.

### Expected Features

**Must have (table stakes):**
- Structured project input form (or sample scenario) with canonical fields.
- Browser-rendered massing from structured inputs.
- Deterministic GFA/volume/facade-envelope outputs.
- Visible assumptions + formulas per output.
- Concise engineering summary panel.

**Should have (competitive):**
- Optional NL brief parsing through a Claude Sonnet 4.6 backend adapter.
- Geometry-to-metric highlighting for inspectability.
- Rough material/embodied-carbon proxy.
- Prompt-tuning plus real E2E AI fixtures.

**Defer (v2+):**
- Full BIM authoring/editing and deep IFC workflows.
- Auth/collaboration/project management.
- Generic chatbot-style copilot UX.

### Architecture Approach

Use a modular architecture with a shared domain core and thin adapters: Input UI and optional parser adapter feed one canonical schema; schema drives both massing and quantity engines; viewer and report panels consume deterministic outputs with provenance. Architectural guardrails: never derive engineering quantities from viewer mesh state, keep AI replaceable/optional, require units/formulas/assumptions for every metric, and treat That Open as a viewer/integration layer rather than a quantity engine.

**Major components:**
1. **Input + schema layer** — canonical validated fields and unit handling.
2. **Massing + quantity engines** — deterministic geometry and calculations.
3. **Traceability + report UI** — transparent metric provenance.
4. **Optional parser backend adapter** — secure Claude integration and validation.

### Critical Pitfalls

1. **Strategic misalignment** (looks like CAD toy/chatbot) — enforce strict demo contract around engineering value chain.
2. **Scope creep to mini-BIM** — lock one scenario/one geometry strategy/one engineering layer for v1.
3. **Opaque metrics** — ship mandatory traceability contract (`inputs + defaults + formula + units + caveats`).
4. **AI parsing brittleness** — schema-constrained outputs, sanity checks, abstain/fallback, manual input first-class.
5. **Unit/CRS and performance failures** — canonical unit normalization, golden fixtures, explicit FPS/load budgets early.
6. **Viewer/domain coupling** — never let That Open scene state become the source for engineering quantities.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Product Contract + Deterministic Core
**Rationale:** Everything else depends on trusted schema, units, assumptions, and formulas.  
**Delivers:** Canonical input schema, assumptions registry, deterministic quantity engine, formula/unit tests.  
**Addresses:** Structured form, deterministic metrics, assumptions/formula visibility foundations.  
**Avoids:** Strategic misalignment, scope creep, opaque-output pitfall.

### Phase 2: Massing + Viewer Integration
**Rationale:** Geometry should consume stable canonical inputs and verified computation logic.  
**Delivers:** Simple massing generator, browser 3D viewer integration, geometry fixtures, perf baseline tests.  
**Uses:** React/Vite + three.js with selective That Open integration in the viewer layer.  
**Implements:** Massing engine + viewer adapter boundaries.  
**Avoids:** Unit/CRS mismatch and 3D performance collapse.

### Phase 3: Engineering Summary + Traceability UX
**Rationale:** Reporting credibility comes after deterministic outputs and geometry context are stable.  
**Delivers:** Summary panel, per-metric provenance display, geometry-to-metric linkage cues, disclaimers.  
**Addresses:** Core v1 demo narrative and trust UX.  
**Avoids:** “Magic number” UX and misuse risk.

### Phase 4: AI Parsing + Reliability Hardening
**Rationale:** AI is additive and should not destabilize v1 deterministic flow.  
**Delivers:** Thin backend Claude Sonnet 4.6 parser endpoint, validation/fail-closed path, real E2E fixtures, retry/backoff/fallback, offline demo mode, secret hygiene checks.  
**Addresses:** Differentiator features without making AI mandatory.  
**Avoids:** Parsing brittleness, API reliability/cost issues, key exposure.

### Phase Ordering Rationale

- Dependencies require schema/validation before massing, metrics, report, or AI.
- Architecture naturally groups deterministic domain core before adapters and optional AI.
- Risk-first ordering addresses highest-impact pitfalls (alignment, scope, trust) earliest.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 2:** If IFC-adjacent import is included, confirm unit/CRS handling and That Open coverage limits.
- **Phase 4:** Claude Sonnet 4.6 parsing reliability/cost controls and parser-eval methodology need explicit thresholds.

Phases with standard patterns (skip research-phase):
- **Phase 1:** Schema-driven deterministic compute core is well-understood and well-bounded.
- **Phase 3:** Report/traceability UX patterns are straightforward once provenance contracts exist.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Cohesive modern web stack with clear version guidance and rationale. |
| Features | MEDIUM-HIGH | Strong v1/v1.x split; some differentiators still need validation by time budget. |
| Architecture | MEDIUM-HIGH | Clear component boundaries and build order; implementation details remain to be tuned. |
| Pitfalls | MEDIUM | Good coverage and actionable controls; some external-source specifics require in-project verification. |

**Overall confidence:** MEDIUM-HIGH

### Gaps to Address

- **Embodied-carbon proxy method:** choose a simple, defensible baseline dataset and caveat language.
- **AI quality gates:** define exact acceptance thresholds for Claude Sonnet 4.6 parsing (field-level accuracy, stability across retries, abstain rules).
- **Performance budgets:** set target hardware and hard pass/fail thresholds before viewer scope expands.
- **IFC depth decision:** explicitly decide whether v1 includes import or stays generated-massing only.
- **That Open depth decision:** explicitly decide whether first release uses only viewer/navigation features or also includes optional IFC inspection helpers.

## Sources

### Primary (HIGH confidence)
- `.planning/PROJECT.md` — scope, constraints, and required workflow.
- `PRODUCT_DECISION.md` — product direction and domain alignment.
- `task.md`, `links.md` — implementation and context references.
- Anthropic API docs (`https://docs.anthropic.com/en/api/errors`) — reliability/error handling.
- buildingSMART IFC docs (`IfcUnitAssignment`, `IfcMapConversion`) — unit/CRS semantics.
- three.js performance manual — draw-call/object optimization guidance.

### Secondary (MEDIUM confidence)
- That Open IfcLoader docs — IFC conversion/configuration patterns and practical caveats.
- Anthropic guardrail consistency guidance — structured-output stability techniques.

### Tertiary (LOW confidence)
- None identified in current research set.

---
*Research completed: 2026-04-12*  
*Ready for roadmap: yes*
