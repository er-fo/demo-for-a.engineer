# Phase 1: Product Contract & Deterministic Core - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-12T17:15:27Z
**Phase:** 01-product-contract-deterministic-core
**Areas discussed:** Demo scenario contract

---

## Demo scenario contract

| Option | Description | Selected |
|--------|-------------|----------|
| Mid-rise residential block (Recommended) | Lock one reference building type suitable for deterministic metrics and stakeholder clarity. | ✓ |
| Small office building | Alternative single-use scenario. | |
| Low-rise mixed-use building | Mixed occupancy baseline with higher variability. | |

**User's choice:** Mid-rise residential block  
**Notes:** Chosen as the fixed reference case for the phase contract.

| Option | Description | Selected |
|--------|-------------|----------|
| Single rectangular mass with uniform floor-to-floor height (Recommended) | Simplest deterministic baseline for transparent formulas. | ✓ |
| Single mass with one setback/step | Adds moderate geometry complexity. | |
| Two connected masses (podium + tower) | Higher complexity and more edge cases. | |

**User's choice:** Single rectangular mass with uniform floor-to-floor height  
**Notes:** Baseline complexity locked for v1 deterministic metrics.

| Option | Description | Selected |
|--------|-------------|----------|
| One-building deterministic baseline only; no site/urban context (Recommended) | Keeps contract tightly scoped and fully deterministic. | ✓ |
| One-building baseline plus basic site area context | Adds site-level scope. | |
| Allow either one building or a small cluster | Adds multi-building variability and ambiguity. | |

**User's choice:** One-building deterministic baseline only; no site/urban context  
**Notes:** Explicit exclusion to keep phase contract narrow.

| Option | Description | Selected |
|--------|-------------|----------|
| Explicitly out of scope for Phase 1 contract; manual/sample inputs only (Recommended) | Keeps contract deterministic and independent of AI variability. | ✓ |
| Mention AI as optional note but keep all contract criteria deterministic | Hybrid wording with AI mention. | |
| Include AI parse fields in contract now | Couples Phase 1 contract to parsing behavior. | |

**User's choice:** Explicitly out of scope for Phase 1 contract; manual/sample inputs only  
**Notes:** AI belongs to later phase, not the phase-1 contract.

---

## the agent's Discretion

- Field-level schema defaults not explicitly discussed.
- Formula presentation detail not explicitly discussed.

## Deferred Ideas

- Detailed schema field contract
- Detailed formula/caveat wording
- Detailed reproducibility fixture strategy
