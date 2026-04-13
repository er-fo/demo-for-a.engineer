---
phase: 04
slug: ai-brief-parsing-real-e2e-validation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-13
---

# Phase 04 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest |
| **Config file** | `vitest.config.ts` |
| **Quick run command** | `npm run test -- tests/phase4 --reporter=dot` |
| **Full suite command** | `npm run test` |
| **Estimated runtime** | ~60 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test -- tests/phase4 --reporter=dot`
- **After every plan wave:** Run `npm run test`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 04-01-01 | 01 | 1 | INPT-03 | T-04-01 | Prompt parsing only accepts user brief text and emits schema-shaped draft mapping | integration | `npm run test -- tests/phase4/briefParsingFlow.test.ts --reporter=dot` | ❌ W0 | ⬜ pending |
| 04-01-02 | 01 | 1 | INPT-04 | T-04-02 | User edits override parsed fields and preserve canonical gate behavior | integration | `npm run test -- tests/phase4/reviewEditFlow.test.ts --reporter=dot` | ❌ W0 | ⬜ pending |
| 04-02-01 | 02 | 1 | AIE2-03 | T-04-03 | AI failures remain non-blocking and manual flow continues with preserved draft | integration | `npm run test -- tests/phase4/fallbackFlow.test.ts --reporter=dot` | ❌ W0 | ⬜ pending |
| 04-03-01 | 03 | 2 | AIE2-01 | T-04-04 | Real E2E runs only with local credentials and reports deterministic pass/fail/skip | integration | `npm run test -- tests/phase4/realE2EParsing.test.ts --reporter=dot` | ❌ W0 | ⬜ pending |
| 04-03-02 | 03 | 2 | AIE2-02 | T-04-05 | Prompt fixtures assert required field mapping and emit diffs on deviation | integration | `npm run test -- tests/phase4/promptFixtureQuality.test.ts --reporter=dot` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/phase4/briefParsingFlow.test.ts` — integration contract for AI brief mode and draft application
- [ ] `tests/phase4/reviewEditFlow.test.ts` — parsed-vs-user-edit precedence and validation-gate checks
- [ ] `tests/phase4/fallbackFlow.test.ts` — non-blocking error + manual continuation behavior
- [ ] `tests/phase4/realE2EParsing.test.ts` — credential-gated real Anthropic parsing test
- [ ] `tests/phase4/promptFixtureQuality.test.ts` — fixture-driven quality checks with explicit diff output

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Validate local `.env` key setup without exposing secrets | AIE2-01 | CI cannot verify local credential handling policies safely | Confirm real E2E suite reports `skipped` when key absent and `running` when key present, without printing secret values |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
