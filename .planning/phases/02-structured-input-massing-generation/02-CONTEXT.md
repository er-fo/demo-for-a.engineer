# Phase 2: Structured Input & Massing Generation - Context

**Gathered:** 2026-04-12
**Status:** Ready for planning

<domain>
## Phase Boundary

Enable users to initialize the locked Phase 1 scenario through sample or manual structured inputs, validate inputs against the canonical schema, persist them as the active project input set, and generate deterministic massing from those inputs.

</domain>

<decisions>
## Implementation Decisions

### Input start flow
- **D-01:** Start with a **preselected sample scenario card** and quick-start CTA.
- **D-02:** Sample selection **prefills canonical fields** but keeps them editable before generation.
- **D-03:** Switching between Sample and Manual modes **preserves in-progress values** unless user explicitly resets.
- **D-04:** Generation is triggered by an explicit **Generate Massing** action only after validation passes.

### the agent's Discretion
- Exact manual form layout, spacing, and field grouping.
- Exact reset affordance details (placement and copy), while preserving explicit-reset behavior.
- Internal state-management mechanism used to persist active inputs.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Scope and requirements
- `.planning/ROADMAP.md` — Phase 2 goal, requirements, and success criteria.
- `.planning/REQUIREMENTS.md` — `INPT-01`, `INPT-02`, `MASS-01` requirement definitions.
- `.planning/PROJECT.md` — project constraints and deterministic-core priorities.

### Carry-forward constraints from Phase 1
- `.planning/phases/01-product-contract-deterministic-core/01-CONTEXT.md` — locked scenario and exclusion decisions (`mid-rise residential`, single-mass baseline, AI out of scope).
- `src/core/schema/canonicalInputSchema.ts` — canonical field shape, unit constraints, and defaults to enforce.
- `src/core/contract/scenarioContract.ts` — scenario constants and exclusions to preserve.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/core/schema/canonicalInputSchema.ts`: strict canonical input parser and defaults.
- `src/core/contract/scenarioContract.ts`: locked scenario constants and exclusions.
- `src/core/metrics/*`: deterministic metric pipeline that can consume validated canonical inputs.

### Established Patterns
- Strict runtime validation via Zod.
- Deterministic, pure-function style in core modules.
- Test-first deterministic behavior under `tests/deterministic/`.

### Integration Points
- Phase 2 input flow should feed validated canonical input objects directly into massing generation and then into deterministic metrics in later phases.

</code_context>

<specifics>
## Specific Ideas

- Keep the UX fast with a sample-first entry point while preserving user control through explicit edit + generate.
- Avoid auto-generation loops; keep generation user-intent driven.

</specifics>

<deferred>
## Deferred Ideas

- Detailed manual field UX decisions (error timing, inline vs summary feedback).
- Geometry parameterization details for schema-to-massing translation.
- Active-project persistence scope (session-only vs longer-lived local state).

</deferred>

---

*Phase: 02-structured-input-massing-generation*
*Context gathered: 2026-04-12*
