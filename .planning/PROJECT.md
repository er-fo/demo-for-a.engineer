# Project Brief -> Massing -> Engineering Summary

## What This Is

This is a browser-based pre-internship prototype that turns a small amount of early building/project input into a simple 3D building representation and a transparent engineering summary. It is designed to demonstrate a plausible product extension from AI-assisted engineering calculations and reporting into model-aware building workflows. The deterministic geometry-and-metrics flow is the product core, and real Claude Sonnet 4.6 brief parsing with end-to-end validation is an important proof layer on top of it. The target audience is internal reviewers at A.Engineer who need a concrete, technically credible, tightly scoped artifact.

## Core Value

Turn early building intent into inspectable geometry plus explicit engineering outputs with clear assumptions and formulas.

## Current State

- ✅ Milestone **v1.0** shipped on 2026-04-13.
- Archived milestone records:
  - `.planning/milestones/v1.0-ROADMAP.md`
  - `.planning/milestones/v1.0-REQUIREMENTS.md`
- Milestone summary: `.planning/MILESTONES.md`

## Next Milestone Goals

- Define the next requirement set and success criteria for post-v1 enhancements.
- Prioritize model-aware UX and interoperability follow-up items (v2 requirement candidates).
- Start planning with `/gsd-new-milestone`.

## Requirements

### Validated

- [x] **Phase 1 validated (2026-04-12):** Product contract and deterministic core established for one locked scenario (`CNTR-01`, `CNTR-02`, `CNTR-03`, `METR-01`, `METR-02`, `METR-03`, `METR-04`).
- [x] Deterministic metric engine and traceability metadata now exist as executable, tested artifacts under `src/core/` and `tests/deterministic/`.
- [x] **Phase 2 validated (2026-04-12):** Structured input + deterministic massing flow implemented (`INPT-01`, `INPT-02`, `MASS-01`) with browser UX and automated tests.
- [x] **Phase 3 validated (2026-04-12):** 3D review, metric traceability panel, and report export flow implemented (`MASS-02`, `MASS-03`, `TRAC-01`, `RPRT-01`, `RPRT-02`).
- [x] **Phase 4 validated (2026-04-13):** Optional AI brief parsing and quality validation layer implemented with non-blocking fallback (`INPT-03`, `INPT-04`, `AIE2-01`, `AIE2-02`, `AIE2-03`).

### Active

- [x] User can start from either a sample scenario or a short structured project brief
- [x] System can parse a short natural-language project brief into structured fields through a Claude Sonnet 4.6-backed parsing step
- [x] System can generate a simple browser-rendered 3D building mass from structured inputs
- [x] System can compute gross floor area, gross volume, and facade/envelope estimates from massing inputs
- [x] System can produce a rough material-quantity or embodied-carbon proxy estimate
- [x] User can inspect assumptions and formulas behind each computed output
- [x] UI can present a concise engineering summary panel suitable for demo/reporting
- [x] Project includes real E2E AI test fixtures for prompt tuning and output quality checks on Claude Sonnet 4.6 brief parsing

### Out of Scope

- Full BIM authoring workflows — too large for a pre-internship prototype
- Fusion-first CAD implementation — sends manufacturing signal instead of AEC engineering signal
- Generic AI chatbot experience — weak technical credibility without concrete engineering outputs
- Multi-user/auth/file management features — not needed for core demo story
- Complex IFC editing and production-grade interoperability — beyond v1 scope and timeline
- Multi-discipline engineering depth — prototype focuses on one narrow scenario

## Context

- The artifact is explicitly a pre-internship proof piece to make both candidate fit and product direction legible to stakeholders
- Company context emphasizes civil engineering calculations, visualizations, reporting, transparency, and verification
- Product opportunity is the missing bridge between early project intent, geometric context, and engineering outputs
- Existing direction and references point toward browser-based AEC tooling (That Open, web-ifc), with deterministic and inspectable computation logic
- Claude Sonnet 4.6 brief parsing is a meaningful proof layer and must never block the deterministic core flow
- Phase 4 complete: AI Brief mode now parses via pinned Claude Sonnet 4.6 configuration with explicit fallback to manual flow.

## Constraints

- **Scope**: Narrow single-scenario first release — must be finishable quickly and still be production-ready in implementation quality
- **Domain alignment**: Building/AEC context — avoid manufacturing/product-CAD framing
- **Transparency**: Deterministic formulas and explicit assumptions — no opaque black-box calculations
- **Technical surface**: Browser-first 3D + report workflow — no heavy desktop dependency
- **AEC tooling**: Use That Open selectively for viewer and BIM-adjacent browser tooling, not as the source of engineering truth
- **Stability**: AI parsing is optional and removable — reliability and clarity take priority
- **Secrets handling**: Anthropic API key stays in local `.env` only and must not be committed

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Build a browser-based prototype instead of a Fusion-first demo | Aligns with A.Engineer context and AEC model-aware workflow signal | Active |
| Focus on “Project Brief -> Massing -> Engineering Summary” flow | Directly covers the identified gap between early input, geometry, and engineering outputs | Active |
| Use deterministic engineering formulas with visible assumptions | Preserves transparency, credibility, and auditability in demo outputs | Active |
| Keep scope to one polished scenario and one engineering layer | Maximizes chance of completion and clear stakeholder narrative | Active |
| Treat AI brief parsing as optional enhancement, not prototype core | Prevents parsing work from dominating a demo whose value comes from model-aware engineering outputs | Active |
| Keep real Claude Sonnet 4.6 E2E parsing tests in scope | Strengthens the demo by proving the system can handle real brief intake under actual model behavior, not just mocked parsing | Active |
| Use That Open selectively in the viewer layer | It is well aligned for browser-based BIM applications, but engineering quantities must still come from our canonical schema and deterministic formulas | Active |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check -> still the right priority?
3. Audit Out of Scope -> reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-13 after v1.0 milestone completion*
