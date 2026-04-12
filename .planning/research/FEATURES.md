# Feature Research

**Domain:** Browser-based AEC prototype (pre-internship proof artifact)  
**Researched:** 2026-04-12  
**Confidence:** Medium-high

## Table Stakes (v1 expected)

| Feature | Why |
|---|---|
| Structured project input form (type, footprint, floors, heights, assumptions) | Provides deterministic and testable input surface |
| Browser 3D massing view from inputs | Makes model-aware workflow concrete |
| Deterministic metrics (GFA, volume, facade/envelope) | Aligns with A.Engineer calculation/reporting positioning |
| Assumptions + formula panel | Required for transparency and trust |
| Concise engineering summary view | Supports quick internal review and demo narrative |
| One polished sample scenario | Keeps scope small and demo stable |

## Differentiators (v1.x candidates)

| Feature | Value | Complexity |
|---|---|---|
| Optional natural-language brief parsing (Claude Sonnet 4.6) | Shows AI leverage on messy early input | Medium |
| Rough material/embodied-carbon proxy | Adds sustainability relevance | Medium |
| Geometry-to-metric highlighting | Makes calculations visually inspectable | Medium |
| Prompt-tuning + E2E AI fixtures | Demonstrates engineering rigor in AI integration | Medium |

## Anti-Features (avoid now)

| Feature | Why out now |
|---|---|
| Full BIM authoring/editing | Scope explosion, distracts from proof goal |
| Auth/collaboration/project management | Not needed for single-user prototype |
| Deep IFC interoperability/editing | High complexity for low MVP value |
| Generic AI copilot/chatbot | Weak value relative to deterministic workflow |

## Dependency Notes

1. Structured schema is required before massing, metrics, or AI parsing validation.
2. Metric engine and traceability must be in place before summary/report is credible.
3. AI parsing must remain optional and feed into the same validated schema.

## Source Inputs

- `.planning/PROJECT.md`
- `PRODUCT_DECISION.md`
- `task.md`
- `links.md`

---
*Feature research for requirements scoping*
