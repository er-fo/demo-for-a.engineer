---
phase: 01
slug: product-contract-deterministic-core
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-12
---

# Phase 01 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest |
| **Config file** | `vitest.config.ts` (none yet — Wave 0 installs) |
| **Quick run command** | `npx vitest run tests/deterministic --reporter=dot` |
| **Full suite command** | `npx vitest run` |
| **Estimated runtime** | ~20 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run tests/deterministic --reporter=dot`
- **After every plan wave:** Run `npx vitest run`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | CNTR-01 | T-01-01 | Contract enforces one locked scenario and exclusions | unit | `npx vitest run tests/deterministic/contract.test.ts` | ❌ W0 | ⬜ pending |
| 01-01-02 | 01 | 1 | CNTR-02 | T-01-02 | Schema rejects invalid units/default violations | unit | `npx vitest run tests/deterministic/schema.test.ts` | ❌ W0 | ⬜ pending |
| 01-01-03 | 01 | 1 | CNTR-03 | T-01-03 | Traceability metadata present per metric | unit | `npx vitest run tests/deterministic/traceability.test.ts` | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 2 | METR-01 | T-01-04 | GFA formula deterministic over fixtures | unit | `npx vitest run tests/deterministic/gfa.test.ts` | ❌ W0 | ⬜ pending |
| 01-02-02 | 02 | 2 | METR-02 | T-01-05 | Volume formula deterministic over fixtures | unit | `npx vitest run tests/deterministic/volume.test.ts` | ❌ W0 | ⬜ pending |
| 01-02-03 | 02 | 2 | METR-03 | T-01-06 | Envelope estimate deterministic over fixtures | unit | `npx vitest run tests/deterministic/envelope.test.ts` | ❌ W0 | ⬜ pending |
| 01-02-04 | 02 | 2 | METR-04 | T-01-07 | Proxy estimate deterministic and caveated | unit | `npx vitest run tests/deterministic/proxy.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `package.json` — scripts for deterministic validation runs
- [ ] `tsconfig.json` — typed source/test configuration
- [ ] `vitest.config.ts` — deterministic test config
- [ ] `tests/deterministic/*.test.ts` — baseline requirement coverage
- [ ] `npm install -D vitest typescript zod` — framework + validation stack

---

## Manual-Only Verifications

All phase behaviors have automated verification.

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
