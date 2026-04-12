---
phase: 02
slug: structured-input-massing-generation
status: verified
threats_open: 0
asvs_level: 1
created: 2026-04-12
---

# Phase 02 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| sample data -> canonical parser | Prefill values cross from UX sample model into canonical validation | Structured building input values |
| form fields -> validation gate | Untrusted user edits cross into deterministic core | Draft fields (floors, area, height, assumptions) |
| validated snapshot -> massing generator | Validated canonical input converted to geometry descriptor | Deterministic massing dimensions |
| massing descriptor -> Three.js scene | Geometry data enters renderer lifecycle | Browser render objects and resources |

---

## Threat Register

| Threat ID | Category | Component | Disposition | Mitigation | Status |
|-----------|----------|-----------|-------------|------------|--------|
| T-02-01 | Tampering | `src/phase2/samples/midRiseSample.ts` | mitigate | Canonical parse coverage in `tests/phase2/inputContracts.test.ts` rejects malformed sample payloads | closed |
| T-02-02 | Denial of Service | runtime scripts/tooling | mitigate | Deterministic test script retained and exercised during plan verification | closed |
| T-02-03 | Spoofing | dependency tree context | accept | Local prototype scope; no auth/session boundary in Phase 2 | closed |
| T-02-04 | Tampering | `src/phase2/input/validateDraft.ts` | mitigate | Canonical schema validation required before generate path can execute | closed |
| T-02-05 | Denial of Service | `src/phase2/components/InputWorkspace.tsx` | mitigate | No auto-generate loop; explicit button-only generation path | closed |
| T-02-06 | Repudiation | `src/phase2/state/inputFlowState.ts` | mitigate | Explicit reset/mode transition path with preservation tests for non-lossy toggles | closed |
| T-02-07 | Tampering | `src/phase2/massing/generateMassing.ts` | mitigate | Deterministic geometry formulas tested in `tests/phase2/massingGeneration.test.ts` | closed |
| T-02-08 | Denial of Service | `src/phase2/components/MassingPreview.tsx` | mitigate | Renderer/resource cleanup path implemented to avoid scene lifecycle leaks | closed |
| T-02-09 | Information Disclosure | `src/App.tsx` | accept | No secrets/PII in Phase 2 payloads; only deterministic geometry dimensions displayed | closed |

*Status: open · closed*  
*Disposition: mitigate (implementation required) · accept (documented risk) · transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| R-02-01 | T-02-03 | Prototype has no auth/session trust boundary in this phase | team | 2026-04-12 |
| R-02-02 | T-02-09 | Phase displays only non-sensitive deterministic dimension data | team | 2026-04-12 |

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-04-12 | 9 | 9 | 0 | the agent (/gsd-secure-phase) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-04-12
