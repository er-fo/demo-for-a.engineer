# Stack Research

**Domain:** Browser-based AEC prototype (Project Brief -> Massing -> Engineering Summary)  
**Researched:** 2026-04-12  
**Confidence:** High

## Recommended Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript 5.x | Strong type safety for formulas, assumptions, and traceability |
| Frontend | React 19 + Vite 8 | Fast iteration and straightforward browser delivery |
| 3D | three.js 0.183 + That Open Components 3.4 | AEC-native browser direction with solid viewer primitives |
| IFC (optional) | web-ifc 0.0.77+ | Open-BIM compatible path without forcing deep BIM scope in v1 |
| Backend (thin) | Node.js 20+ | Keeps Anthropic key server-side and supports controlled parsing endpoint |
| AI SDK | @anthropic-ai/sdk 0.88+ | Official Claude integration for optional brief parsing |
| Validation | Zod 4.x | Strict schema validation for parsed inputs |
| State | Zustand 5.x | Lightweight shared state for input/massing/report flows |
| Testing | Vitest + Playwright | Deterministic formula tests + end-to-end browser and AI parsing tests |

## AI Integration Defaults

- Provider: Anthropic
- Model: `claude-sonnet-4-6`
- Role: Optional natural-language brief -> structured fields
- Rule: Deterministic path must work without AI availability

## What Not To Use (v1)

- Fusion-first desktop route (wrong market signal for this prototype)
- Full BIM authoring/editing scope (too large for pre-internship artifact)
- Generic chatbot UX as main feature (weak engineering credibility)

## Source Inputs

- `.planning/PROJECT.md`
- `PRODUCT_DECISION.md`
- `task.md`
- `links.md`

---
*Stack research for initial roadmap generation*
