# Phase 1: Product Contract & Deterministic Core - Context

**Gathered:** 2026-04-12
**Status:** Ready for planning

<domain>
## Phase Boundary

Lock the release contract for one deterministic demo scenario, define the canonical input schema and validation rules for that scenario, and establish deterministic engineering metric formulas with explicit assumptions and caveats.

</domain>

<decisions>
## Implementation Decisions

### Demo scenario contract
- **D-01:** Lock the reference scenario to a **mid-rise residential block** for Phase 1.
- **D-02:** Use a **single rectangular mass with uniform floor-to-floor height** as the baseline geometric contract.
- **D-03:** Scope is **one-building deterministic baseline only**; exclude site/urban context from the Phase 1 contract.
- **D-04:** Keep **AI parsing out of Phase 1 contract scope**; Phase 1 contract is defined through manual/sample structured inputs only.

### the agent's Discretion
- Exact defaults for canonical schema fields that were not explicitly discussed (as long as they remain deterministic and clearly documented).
- Formula presentation style details, provided assumptions/caveats remain explicit and traceable.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and success criteria
- `.planning/ROADMAP.md` — Phase 1 goal, requirement mapping, and success criteria.
- `.planning/REQUIREMENTS.md` — CNTR-01/02/03 and METR-01/02/03/04 requirement definitions.
- `.planning/PROJECT.md` — project constraints and product-level non-negotiables that shape this phase.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- No application source files identified yet; this phase appears documentation/contract-first.

### Established Patterns
- Planning artifacts are organized under `.planning/` with ROADMAP/REQUIREMENTS/STATE as canonical planning inputs.

### Integration Points
- This context should drive `.planning/phases/01-product-contract-deterministic-core/*-PLAN.md` generation and subsequent deterministic implementation work.

</code_context>

<specifics>
## Specific Ideas

- Preserve deterministic product credibility by keeping the contract tied to one explicit scenario and geometry shape.
- Keep AI parsing as a later proof layer; do not let it define phase-1 acceptance.

</specifics>

<deferred>
## Deferred Ideas

- Canonical input schema deep dive (field-level names, units, defaults, and validation specifics) was not discussed in detail during this session.
- Metric formula and caveat wording decisions were not discussed in detail during this session.
- Deterministic fixtures/reproducibility harness details were not discussed in detail during this session.

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-product-contract-deterministic-core*
*Context gathered: 2026-04-12*
