---
phase: 02
slug: structured-input-massing-generation
status: verified
nyquist_compliant: true
wave_0_complete: true
created: 2026-04-12
---

# Phase 02 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest |
| **Config file** | `vitest.config.ts` |
| **Quick run command** | `npx vitest run tests/phase2 --reporter=dot` |
| **Full suite command** | `npx vitest run` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run tests/phase2 --reporter=dot`
- **After every plan wave:** Run `npx vitest run`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 45 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | INPT-01 | T-02-01 | Sample scenario path is available and deterministic | integration | `npx vitest run tests/phase2/inputStartFlow.test.ts --reporter=dot` | ✅ | ✅ green |
| 02-01-02 | 01 | 1 | INPT-02 | T-02-02 | Manual entry validates canonical inputs and blocks invalid submit | integration | `npx vitest run tests/phase2/manualInputValidation.test.ts --reporter=dot` | ✅ | ✅ green |
| 02-02-01 | 02 | 2 | MASS-01 | T-02-03 | Valid active input set deterministically produces massing geometry | integration | `npx vitest run tests/phase2/massingGeneration.test.ts --reporter=dot` | ✅ | ✅ green |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [x] Frontend runtime dependencies (React/renderer) installed and pinned
- [x] `tests/phase2/*.test.ts` scaffolding created
- [x] Shared test helpers for input setup + massing assertions

---

## Manual-Only Verifications

All phase behaviors target automated verification; manual checks should be fallback only.

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 45s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** verified 2026-04-12

## Validation Audit 2026-04-12

| Metric | Count |
|--------|-------|
| Gaps found | 0 |
| Resolved | 0 |
| Escalated | 0 |
