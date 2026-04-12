<!-- GSD:project-start source:PROJECT.md -->
## Project

**Project Brief -> Massing -> Engineering Summary**

This is a browser-based pre-internship prototype that turns a small amount of early building/project input into a simple 3D building representation and a transparent engineering summary. It is designed to demonstrate a plausible product extension from AI-assisted engineering calculations and reporting into model-aware building workflows. It also includes real end-to-end AI testing and prompt tuning with Claude Sonnet 4.6 for the brief-to-structured-input step. The target audience is internal reviewers at A.Engineer who need a concrete, technically credible, tightly scoped artifact.

**Core Value:** Turn early building intent into inspectable geometry plus explicit engineering outputs with clear assumptions and formulas.

### Constraints

- **Scope**: Narrow single-scenario MVP — must be finishable quickly and demo-ready
- **Domain alignment**: Building/AEC context — avoid manufacturing/product-CAD framing
- **Transparency**: Deterministic formulas and explicit assumptions — no opaque black-box calculations
- **Technical surface**: Browser-first 3D + report workflow — no heavy desktop dependency
- **Stability**: AI parsing is optional and removable — reliability and clarity take priority
- **Secrets handling**: Anthropic API key stays in local `.env` only and must not be committed
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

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
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.github/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
