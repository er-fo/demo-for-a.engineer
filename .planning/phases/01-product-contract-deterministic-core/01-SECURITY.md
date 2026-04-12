---
phase: 01
slug: product-contract-deterministic-core
status: verified
threats_open: 0
asvs_level: 1
created: 2026-04-12
---

# Phase 01 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| user input -> schema parser | Untrusted project values enter deterministic core validation | Canonical building inputs (dimensions, units, defaults) |
| planning docs -> executable constants | Contract text mirrored into runtime constants/tests | Scenario scope and exclusion policy |
| canonical input -> formula engine | Validated input transformed into engineering outputs | Deterministic metric values |
| metric output -> summary consumers | Metrics and caveats exposed to downstream UX/reporting | Computed values + assumptions + caveat text |

---

## Threat Register

| Threat ID | Category | Component | Disposition | Mitigation | Status |
|-----------|----------|-----------|-------------|------------|--------|
| T-01-01 | Tampering | `src/core/contract/scenarioContract.ts` | mitigate | Contract constants + tests enforce locked scenario/exclusions (`tests/deterministic/contract.test.ts`) | closed |
| T-01-02 | Tampering | `src/core/schema/canonicalInputSchema.ts` | mitigate | Strict Zod validation, explicit units/defaults, unknown-field rejection | closed |
| T-01-03 | Information Disclosure | Validation errors | mitigate | Field-level validation failures only; no secret/env leakage in error paths | closed |
| T-01-04 | Tampering | `src/core/metrics/formulas.ts` | mitigate | Pure deterministic formulas + fixture/regression tests (`tests/deterministic/metrics.test.ts`) | closed |
| T-01-05 | Repudiation | `src/core/metrics/traceability.ts` | mitigate | Per-metric traceability metadata required and test-enforced (`tests/deterministic/traceability.test.ts`) | closed |
| T-01-06 | Denial of Service | Metric calculator path | mitigate | Runtime parse/validation at boundary (`canonicalInputSchema.parse`) prevents invalid value propagation | closed |
| T-01-07 | Information Disclosure | Proxy estimate messaging | mitigate | Explicit “rough estimate” caveat in traceability + test coverage | closed |

*Status: open · closed*  
*Disposition: mitigate (implementation required) · accept (documented risk) · transfer (third-party)*

---

## Accepted Risks Log

No accepted risks.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-04-12 | 7 | 7 | 0 | the agent (/gsd-secure-phase) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-04-12
