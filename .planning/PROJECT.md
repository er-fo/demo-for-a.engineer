# Project Brief -> Massing -> Engineering Summary

## What This Is

This is a browser-based pre-internship prototype that turns a small amount of early building/project input into a simple 3D building representation and a transparent engineering summary. It is designed to demonstrate a plausible product extension from AI-assisted engineering calculations and reporting into model-aware building workflows. It also includes real end-to-end AI testing and prompt tuning with Claude Sonnet 4.6 for the brief-to-structured-input step. The target audience is internal reviewers at A.Engineer who need a concrete, technically credible, tightly scoped artifact.

## Core Value

Turn early building intent into inspectable geometry plus explicit engineering outputs with clear assumptions and formulas.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] User can start from either a sample scenario or a short structured project brief
- [ ] System can optionally parse a short natural-language project brief into structured fields using Claude Sonnet 4.6
- [ ] System can generate a simple browser-rendered 3D building mass from structured inputs
- [ ] System can compute gross floor area, gross volume, and facade/envelope estimates from massing inputs
- [ ] System can produce a rough material-quantity or embodied-carbon proxy estimate
- [ ] User can inspect assumptions and formulas behind each computed output
- [ ] UI can present a concise engineering summary panel suitable for demo/reporting
- [ ] Project includes real E2E AI test fixtures for prompt tuning and output quality checks on brief parsing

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
- Prompt quality for natural-language brief parsing is part of scope and is validated through real API-backed E2E tests

## Constraints

- **Scope**: Narrow single-scenario MVP — must be finishable quickly and demo-ready
- **Domain alignment**: Building/AEC context — avoid manufacturing/product-CAD framing
- **Transparency**: Deterministic formulas and explicit assumptions — no opaque black-box calculations
- **Technical surface**: Browser-first 3D + report workflow — no heavy desktop dependency
- **Stability**: AI parsing is optional and removable — reliability and clarity take priority
- **Secrets handling**: Anthropic API key stays in local `.env` only and must not be committed

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Build a browser-based prototype instead of a Fusion-first demo | Aligns with A.Engineer context and AEC model-aware workflow signal | — Pending |
| Focus on “Project Brief -> Massing -> Engineering Summary” flow | Directly covers the identified gap between early input, geometry, and engineering outputs | — Pending |
| Use deterministic engineering formulas with visible assumptions | Preserves transparency, credibility, and auditability in demo outputs | — Pending |
| Use Claude Sonnet 4.6 for real E2E prompt tuning of brief parsing | Allows realistic validation and iterative improvement of structured-input extraction | — Pending |
| Keep scope to one polished scenario and one engineering layer | Maximizes chance of completion and clear stakeholder narrative | — Pending |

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
*Last updated: 2026-04-12 after initialization and AI testing scope update*
