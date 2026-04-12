# Phase 2: Structured Input & Massing Generation - Research

**Researched:** 2026-04-12  
**Domain:** Structured input UX, canonical validation, deterministic massing generation  
**Confidence:** MEDIUM

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
### Input start flow
- **D-01:** Start with a **preselected sample scenario card** and quick-start CTA.
- **D-02:** Sample selection **prefills canonical fields** but keeps them editable before generation.
- **D-03:** Switching between Sample and Manual modes **preserves in-progress values** unless user explicitly resets.
- **D-04:** Generation is triggered by an explicit **Generate Massing** action only after validation passes.

### the agent's Discretion
- Exact manual form layout, spacing, and field grouping.
- Exact reset affordance details (placement and copy), while preserving explicit-reset behavior.
- Internal state-management mechanism used to persist active inputs.

### Deferred Ideas (OUT OF SCOPE)
- Detailed manual field UX decisions (error timing, inline vs summary feedback).
- Geometry parameterization details for schema-to-massing translation.
- Active-project persistence scope (session-only vs longer-lived local state).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| INPT-01 | User can select a predefined sample project scenario to start the demo flow. | Sample-first entry state + prefill mapping from scenario constants to canonical input object. [VERIFIED: codebase grep] |
| INPT-02 | User can enter structured building parameters (project type, footprint, floors, floor-to-floor height, facade/material assumptions). | Reuse `canonicalInputSchema` as single validation boundary for all manual edits and submit. [VERIFIED: codebase grep] |
| MASS-01 | System can generate a simple 3D building mass directly from structured inputs. | Deterministic massing function should be pure and consume validated canonical input only. [VERIFIED: codebase grep] |
</phase_requirements>

## Project Constraints (from copilot-instructions.md)

- Keep scope to narrow single-scenario MVP and avoid feature expansion. [VERIFIED: codebase grep]
- Maintain deterministic, transparent computation with explicit assumptions/formulas (no opaque black-box logic). [VERIFIED: codebase grep]
- Stay browser-first; avoid heavy desktop dependencies. [VERIFIED: codebase grep]
- AI parsing must remain optional/removable and not block deterministic flow. [VERIFIED: codebase grep]
- Do not commit Anthropic keys; keep secrets in local `.env` only. [VERIFIED: codebase grep]
- Follow existing deterministic architecture from Phase 1 (`src/core/**`, strict Zod boundary, deterministic tests). [VERIFIED: codebase grep]

## Summary

Phase 1 already locked a strict canonical contract (`canonicalInputSchema`) and deterministic metric engine, so Phase 2 should treat UI as an adapter into that contract rather than introducing parallel schemas. [VERIFIED: codebase grep] The key planning move is to centralize all user input (sample/manual) into one mutable draft, validate once at Generate, persist that validated result as active input, then derive massing from it.

The repo currently has no frontend runtime dependencies installed (React/Three/Zustand absent), but Node/npm are available locally. [VERIFIED: npm ls + command audit] This phase therefore needs an explicit Wave 0 for UI/runtime scaffolding before requirement implementation.

**Primary recommendation:** Implement a single canonical input pipeline (`draft -> zod parse -> activeInput -> pure massing generator`) and keep generation user-triggered only. [VERIFIED: codebase grep]

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| react | 19.2.5 (2026-04-08) | Structured input UI and deterministic interaction flow | Current React stable from npm registry; aligns with project stack guidance. [VERIFIED: npm registry] |
| react-dom | 19.2.5 (2026-04-08) | Browser rendering runtime | Pairs with React core for browser app delivery. [VERIFIED: npm registry] |
| zod | 4.3.6 (2026-01-22) | Runtime schema validation at generate boundary | Project already uses Zod parsing patterns in core contract. [VERIFIED: codebase grep][VERIFIED: npm registry] |
| three | 0.183.2 (2026-02-28) | Deterministic simple box-mass geometry generation/rendering | Roadmap explicitly allows Three.js-only massing in Phase 2. [VERIFIED: codebase grep][VERIFIED: npm registry] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| zustand | 5.0.12 (2026-03-16) | Preserve in-progress values across sample/manual mode switches | Use if state spans multiple components/routes; local state is acceptable if scope stays single-screen. [VERIFIED: npm registry][ASSUMED] |
| vite | 8.0.8 (2026-04-09) | Frontend build/dev runtime | Use if creating browser UI surface in this phase. [VERIFIED: npm registry][ASSUMED] |
| vitest | 4.1.4 (2026-04-09) | Unit/integration validation for input+massing logic | Existing project already runs Vitest tests. [VERIFIED: codebase grep][VERIFIED: npm registry] |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| three (direct API) | @react-three/fiber | Higher abstraction, but Phase 2 can stay simpler with direct deterministic geometry and postpone viewer abstractions to Phase 3. [VERIFIED: codebase grep][ASSUMED] |

**Installation:**
```bash
npm install react react-dom zod three zustand
npm install -D vite @types/react @types/react-dom
```

## Architecture Patterns

### Recommended Project Structure
```text
src/
├── core/                      # Existing canonical schema + deterministic formulas
├── phase2/input/              # Sample/manual input adapters + mapping
├── phase2/massing/            # Pure massing generation from canonical input
└── phase2/state/              # Active input + generation status store
```

### Pattern 1: Canonical Boundary on Generate
**What:** Keep draft form state permissive; enforce strict validation only at explicit Generate action. [VERIFIED: codebase grep]  
**When to use:** INPT-01/INPT-02 submit path.  
**Example:**
```ts
// Source: src/core/schema/canonicalInputSchema.ts
const parsed = canonicalInputSchema.parse(draftInput);
setActiveInput(parsed);
```

### Pattern 2: Prefill-Then-Edit Sample Flow
**What:** Sample card initializes the same draft object used by manual mode. [VERIFIED: codebase grep]  
**When to use:** INPT-01 quick start.

### Pattern 3: Pure Massing Builder
**What:** `generateMassing(input: CanonicalInput)` returns geometry parameters/mesh data without side effects. [ASSUMED]  
**When to use:** MASS-01 deterministic generation and testability.

### Anti-Patterns to Avoid
- **Dual schema definitions (UI schema + core schema):** causes drift from locked contract. [VERIFIED: codebase grep]
- **Auto-regenerate on every keystroke:** violates locked explicit Generate decision (D-04). [VERIFIED: codebase grep]
- **Embedding engineering formulas in UI components:** breaks deterministic-core separation. [VERIFIED: codebase grep]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Input validation and error typing | Custom validators | `canonicalInputSchema` + Zod parse/safeParse | Existing contract already codifies units/defaults/ranges. [VERIFIED: codebase grep] |
| 3D math/mesh primitives | Manual vertex math for box mass | `THREE.BoxGeometry` + transform inputs | Standard geometry primitive reduces math bug surface. [CITED:https://threejs.org/docs/pages/BoxGeometry.html] |
| WebGL memory lifecycle | Ad-hoc cleanup strategy | `.dispose()` for three resources | Three.js docs call out explicit disposal for cleanup. [CITED:https://threejs.org/manual/en/cleanup.html] |

**Key insight:** Reusing Phase 1 contracts is cheaper and safer than re-describing domain rules inside UI code. [VERIFIED: codebase grep]

## Common Pitfalls

### Pitfall 1: Controlled/Uncontrolled Input Drift
**What goes wrong:** Inputs lose value or warning spam appears when toggling sample/manual modes. [CITED:https://react.dev/reference/react-dom/components/input]  
**How to avoid:** Keep a single always-defined draft state object and map UI controls onto it.

### Pitfall 2: Schema Drift Between Form and Core
**What goes wrong:** UI accepts values that deterministic core rejects at generate time. [VERIFIED: codebase grep]  
**How to avoid:** Build form field config from canonical schema constraints, or share one typed source.

### Pitfall 3: Non-deterministic Massing Side Effects
**What goes wrong:** Generation depends on render timing/random state and re-runs produce mismatched geometry. [ASSUMED]  
**How to avoid:** Keep massing generator pure and snapshot-test geometry parameters.

## Code Examples

### Canonical Parse at Submit
```ts
// Source: src/core/metrics/calculateDeterministicMetrics.ts
const safeInput = canonicalInputSchema.parse(input);
```

### Zod Non-throwing Validation Path
```ts
// Source: https://github.com/colinhacks/zod/blob/main/packages/zod/README.md
const result = schema.safeParse(draftInput);
if (!result.success) return { errors: result.error.issues };
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Node-only deterministic core tests (`environment: node`) | Add UI-facing tests for Phase 2 behaviors while preserving deterministic core tests | Phase 2 start | Enables requirement-level verification for INPT/MASS instead of core-only confidence. [VERIFIED: codebase grep] |
| Zod 3.x in current package.json | Zod 4.x current npm stable | zod 4.3.6 published 2026-01-22 | Migration planning needed if upgrading in this phase; otherwise defer and stay consistent. [VERIFIED: codebase grep][VERIFIED: npm registry] |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Zustand is needed (vs local React state) for Phase 2 state scope. | Standard Stack | Unnecessary dependency churn. |
| A2 | Pure massing function shape should return mesh/params exactly as proposed. | Architecture Patterns | Rework if rendering architecture differs. |
| A3 | Direct three.js is preferable to react-three-fiber for this phase’s complexity. | Alternatives Considered | Could slow UI integration if team expects R3F. |

## Open Questions (RESOLVED)

1. **Should footprint input remain area-only (`m2`) or expand to width/depth now? — RESOLVED**
   - Resolution: Keep footprint input **area-only (`m2`)** in Phase 2 and treat width/depth parameterization as explicitly deferred.
   - Why: Canonical schema is area-based today, and CONTEXT deferred list explicitly excludes geometry parameterization details from this phase scope.
   - Implementation impact: `generateMassing` must deterministically derive footprint side lengths from area-only input and document that assumption in code/tests (MASS-01).

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build/test/tooling | ✓ | v22.20.0 | — |
| npm/npx | Package install/scripts | ✓ | 11.6.2 | — |
| React runtime deps in project | INPT UI implementation | ✗ (not installed) | — | Install in Wave 0 |
| Three.js in project | MASS-01 implementation | ✗ (not installed) | — | Install in Wave 0 |

**Missing dependencies with no fallback:**
- React + react-dom + three must be added to implement browser input/massing features in this phase. [VERIFIED: npm ls]

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (installed v3.2.4 runtime; latest npm 4.1.4) |
| Config file | `vitest.config.ts` |
| Quick run command | `npm run test:deterministic` |
| Full suite command | `npm run test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| INPT-01 | Sample scenario prefill + editable fields | component/integration | `npm run test -- tests/phase2/input.sample.test.ts` | ❌ Wave 0 |
| INPT-02 | Manual field entry + canonical validation + active-input persistence | unit + integration | `npm run test -- tests/phase2/input.validation.test.ts` | ❌ Wave 0 |
| MASS-01 | Deterministic mass generation from canonical input | unit | `npm run test -- tests/phase2/massing.generate.test.ts` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npm run test:deterministic`
- **Per wave merge:** `npm run test`
- **Phase gate:** Full suite green before `/gsd-verify-work`

### Wave 0 Gaps
- [ ] `tests/phase2/input.sample.test.ts` — covers INPT-01
- [ ] `tests/phase2/input.validation.test.ts` — covers INPT-02
- [ ] `tests/phase2/massing.generate.test.ts` — covers MASS-01
- [ ] Update test env strategy for UI tests (jsdom or browser runner) if component tests are added. [ASSUMED]

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Not in Phase 2 scope (single-user local flow). [VERIFIED: codebase grep] |
| V3 Session Management | no | Not in Phase 2 scope. [VERIFIED: codebase grep] |
| V4 Access Control | no | Not in Phase 2 scope. [VERIFIED: codebase grep] |
| V5 Input Validation | yes | Zod canonical schema parse boundary. [VERIFIED: codebase grep] |
| V6 Cryptography | no | No cryptographic operation required in this phase. [VERIFIED: codebase grep] |

### Known Threat Patterns for this stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Malformed/invalid input payloads | Tampering | Reject via `canonicalInputSchema` before generation/persistence. [VERIFIED: codebase grep] |
| Client-side denial via runaway render/generation loops | DoS | Explicit Generate action only; no per-keystroke regeneration. [VERIFIED: codebase grep] |
| Unsafe numeric assumptions (NaN/extremes) | Tampering | Strict numeric constraints and schema bounds for floors/heights/area. [VERIFIED: codebase grep] |

## Sources

### Primary (HIGH confidence)
- Local codebase (`src/core/schema/canonicalInputSchema.ts`, `src/core/metrics/*`, `tests/deterministic/*`, `.planning/*.md`) — contract, patterns, constraints, tests. [VERIFIED: codebase grep]
- npm registry (`npm view`, `npm ls`) — package versions, publish dates, installed/missing dependencies. [VERIFIED: npm registry]

### Secondary (MEDIUM confidence)
- React docs input reference — controlled input behavior guidance. [CITED:https://react.dev/reference/react-dom/components/input]
- Three.js docs BoxGeometry and cleanup/dispose guidance. [CITED:https://threejs.org/docs/pages/BoxGeometry.html] [CITED:https://threejs.org/manual/en/cleanup.html]
- Zod README parse/safeParse examples. [CITED:https://github.com/colinhacks/zod/blob/main/packages/zod/README.md]

### Tertiary (LOW confidence)
- None.

## Metadata

**Confidence breakdown:**
- Standard stack: MEDIUM - npm versions are verified, but Phase 2 still has unresolved local choices (state library and UI test env).  
- Architecture: MEDIUM - strongly grounded in locked decisions and existing deterministic core, with some UI implementation assumptions.  
- Pitfalls: MEDIUM - mix of codebase-verified constraints and broadly applicable frontend/three best practices.

**Research date:** 2026-04-12  
**Valid until:** 2026-05-12
