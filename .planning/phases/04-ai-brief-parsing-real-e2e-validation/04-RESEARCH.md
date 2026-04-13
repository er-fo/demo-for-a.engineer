# Phase 4: AI Brief Parsing & Real E2E Validation - Research

**Researched:** 2026-04-13  
**Domain:** Optional Claude brief parsing + deterministic fallback + credential-gated real AI tests  
**Confidence:** MEDIUM

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
### Parsing flow integration
- **D-01:** Add a third start mode, **AI Brief**, alongside existing Sample/Manual modes.
- **D-02:** In AI Brief mode, parsing is triggered **automatically when the brief textarea loses focus**.
- **D-03:** Parsed and edited values persist across mode switches unless the user performs explicit reset.
- **D-04:** During parse requests, disable only the parse action; keep the existing form usable and show inline parse status with last-parse timestamp.

### Parsed-field review and validation
- **D-05:** Populate the existing editable form directly from AI output, with per-field badges distinguishing AI-parsed vs user-edited values.
- **D-06:** For partial/low-confidence output, leave missing required fields blank and continue with inline validation errors plus manual editing.
- **D-07:** User edits take precedence over subsequent parse results unless explicitly reset/overwritten by user action.
- **D-08:** Keep the existing generate gate unchanged: generation only proceeds through canonical schema validation.

### Failure fallback and retry behavior
- **D-09:** On AI failure/invalid parse, show a non-blocking inline error and continue in Manual flow with draft preserved.
- **D-10:** Retain original brief text and last parse error details for retry and manual reference.
- **D-11:** Auto-switch to Manual after failure while retaining AI Brief mode state for later retry.
- **D-12:** Retry is manual-only via Parse action; no automatic retry loop.

### Real E2E and prompt-fixture strategy
- **D-13:** Real AI parsing runs in a separate opt-in test suite/script.
- **D-14:** If Anthropic credentials are missing, real E2E tests skip with explicit reason and non-failing status.
- **D-15:** Prompt-tuning fixtures use strict field-level checks on required schema outputs and emit explicit diffs for deviations.
- **D-16:** Pin Claude Sonnet 4.6 model identifier and parsing parameters in the test harness to reduce variance.

### the agent's Discretion
- Exact UI presentation details for badges, status chips, and error copy.
- Exact blur-handling safeguards (debounce/cancellation behavior) as long as user choice and determinism constraints are preserved.
- Exact pinned parsing parameter values (for example temperature/top_p/tool settings) consistent with stable fixture behavior.

### Deferred Ideas (OUT OF SCOPE)
None — discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| INPT-03 | User can submit a short natural-language brief parsed via Claude Sonnet 4.6 | Add AI Brief mode + Anthropic adapter + schema-normalized parse mapping + blur-triggered parse state machine |
| INPT-04 | User can review/edit AI-parsed fields before generation | Reuse existing editable draft form; add per-field source metadata and overwrite rules |
| AIE2-01 | Real E2E parsing tests with local Anthropic credentials | Add opt-in Vitest suite/script that calls live Anthropic API and skips when creds missing |
| AIE2-02 | Prompt-tuning fixtures with expected structured targets | Add fixture corpus + field-level diff assertions against canonical required fields |
| AIE2-03 | Continue through manual path when AI unavailable/invalid | Maintain canonical generate gate and auto-fallback-to-manual with preserved draft/brief |
</phase_requirements>

## Project Constraints (from copilot-instructions.md)

- Keep scope narrow and demo-ready for one scenario. [VERIFIED: /copilot-instructions.md]  
- Preserve deterministic, transparent formula path as product core; AI remains optional/removable. [VERIFIED: /copilot-instructions.md]  
- Keep Anthropic key local (`.env`) and never commit secrets. [VERIFIED: /copilot-instructions.md, /PROJECT.md, /.gitignore]  
- Stay browser-first for UX; avoid heavy desktop dependency choices. [VERIFIED: /copilot-instructions.md]  
- Follow existing architecture/patterns in codebase where conventions are not explicitly defined. [VERIFIED: /copilot-instructions.md]

## Summary

Phase 4 should extend the existing Phase 2 input pipeline rather than create a parallel AI-only flow: keep `validateDraft` + `canonicalInputSchema` as the only generate gate, and feed AI parse output into the same `draft` object already used for manual/sample modes. [VERIFIED: src/phase2/components/InputWorkspace.tsx, src/phase2/input/validateDraft.ts, src/core/schema/canonicalInputSchema.ts, 04-CONTEXT.md]

Current code already has pure state transitions (`setMode`, `updateDraft`, explicit reset) and mode-persistence behavior; this is the correct seam to introduce an `"ai-brief"` mode plus parse lifecycle metadata (idle/loading/success/error, timestamp, last error, source badges). [VERIFIED: src/phase2/state/inputFlowState.ts, tests/phase2/inputStartFlow.test.ts, 04-CONTEXT.md]

Real AI E2E should be added as an opt-in test command separate from default `npm test`, with credential-aware skip behavior and fixture diff output for prompt tuning. This aligns directly with locked decisions D-13..D-16 and avoids destabilizing deterministic suites. [VERIFIED: 04-CONTEXT.md, package.json, .planning/ROADMAP.md, .planning/REQUIREMENTS.md]

**Primary recommendation:** Implement a thin server-side Anthropic parse adapter plus an AI-augmented input state machine, then validate with two test layers: deterministic parser-contract tests (mocked adapter) and opt-in live Anthropic fixture tests. [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] [VERIFIED: src/phase2/state/inputFlowState.ts]

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| @anthropic-ai/sdk | 0.88.0 (published 2026-04-10) | Claude API client for parse requests | Official TypeScript SDK; supports `ANTHROPIC_API_KEY` default env usage. [VERIFIED: npm registry] [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] |
| zod | 3.24.1 in repo (latest 4.3.6) | Canonical schema validation gate | Existing gate already implemented and tested; phase can reuse without schema boundary rewrite. [VERIFIED: package.json, src/core/schema/canonicalInputSchema.ts, tests/deterministic/schema.test.ts, npm registry] |
| vitest | 3.1.2 in repo (latest 4.1.4) | Unit/integration/live-opt-in test execution | Existing project test framework and include pattern already set. [VERIFIED: package.json, vitest.config.ts, npm registry] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| react / react-dom | 19.2.0 in repo (latest 19.2.5) | UI mode/state integration for AI Brief in existing workspace | Use for AI Brief controls and status rendering in `InputWorkspace`. [VERIFIED: package.json, src/phase2/components/InputWorkspace.tsx, npm registry] |
| vite | 8.0.8 | Dev/build runtime | Keep for browser workflow; no stack change needed for this phase. [VERIFIED: package.json, npm registry] |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Vitest live suite | Playwright E2E | Browser E2E adds heavier infra; locked decisions only require real parsing validation, not full browser automation. [VERIFIED: package.json, REQUIREMENTS.md] |
| Direct browser-to-Anthropic call | Thin local Node endpoint | Browser direct call risks secret exposure; local endpoint keeps key server-side. [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] [VERIFIED: copilot-instructions.md] |

**Installation:**
```bash
npm install @anthropic-ai/sdk
```

**Version verification:**
```bash
npm view @anthropic-ai/sdk version
npm view @anthropic-ai/sdk time --json
```
Latest verified: `0.88.0` published `2026-04-10T22:28:27.652Z`. [VERIFIED: npm registry]

## Architecture Patterns

### Recommended Project Structure
```text
src/
├── phase4/ai/
│   ├── parseBrief.ts            # Anthropic adapter contract + normalization
│   ├── mergeParsedDraft.ts      # user-edit precedence merge logic
│   └── types.ts                 # parse status/source metadata types
├── phase2/state/
│   └── inputFlowState.ts        # extend mode + parse lifecycle transitions
└── phase2/components/
    └── InputWorkspace.tsx       # AI Brief textarea, badges, status, retry
tests/
├── phase4/
│   ├── aiParsingFlow.test.ts    # deterministic state + fallback behavior
│   ├── promptFixtures.test.ts   # fixture diff assertions
│   └── realAi.e2e.test.ts       # credential-gated live Anthropic tests
```

### Pattern 1: Canonical Gate Preservation
**What:** Keep `validateDraft(state.draft)` as the single generate gate after any AI merge. [VERIFIED: src/phase2/components/InputWorkspace.tsx, src/phase2/input/validateDraft.ts]  
**When to use:** Always, including successful AI parses and manual fallback edits. [VERIFIED: 04-CONTEXT.md]

### Pattern 2: User-Edit-Wins Merge
**What:** Track per-field source (`ai` vs `user`) and only overwrite `ai`-sourced untouched fields on re-parse unless user explicitly resets/overwrites. [VERIFIED: 04-CONTEXT.md D-05,D-07]  
**When to use:** Every parse completion in AI Brief mode.

### Pattern 3: Blur-triggered parse with stale-response guard
**What:** Parse on brief textarea blur, but attach request id/version so late responses are ignored if a newer parse started. [VERIFIED: 04-CONTEXT.md D-02] [ASSUMED]  
**When to use:** To prevent race conditions from multiple blur events.

### Anti-Patterns to Avoid
- **Bypassing canonical schema with “AI-trusted” payloads:** violates D-08 and existing validation boundary. [VERIFIED: 04-CONTEXT.md, validateDraft.ts]  
- **Blocking full form during parse:** contradicts D-04; only parse action should disable. [VERIFIED: 04-CONTEXT.md]  
- **Auto-retry loops on failures:** contradicts D-12 and increases nondeterministic UX. [VERIFIED: 04-CONTEXT.md]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Claude API transport/auth | Custom fetch client + manual auth headers | `@anthropic-ai/sdk` | Official SDK reduces protocol drift and handles API surface updates. [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] |
| Structured validation | Regex/manual if-else validators | Existing `canonicalInputSchema` + `validateDraft` | Already enforces units/types/defaults and generate gate behavior. [VERIFIED: canonicalInputSchema.ts, validateDraft.ts] |
| Fixture diffing | Ad-hoc console logs | Field-level expected-vs-actual assertion helper | Locked decision requires explicit diffs for deviations (D-15). [VERIFIED: 04-CONTEXT.md] |

**Key insight:** Custom AI parsing logic should be thin; durability comes from canonical schema + controlled state transitions, not prompt-only correctness. [VERIFIED: validateDraft.ts, inputFlowState.ts] [ASSUMED]

## Common Pitfalls

### Pitfall 1: Secret leakage in browser bundle
**What goes wrong:** API key exposed if Anthropic calls are made directly from browser code. [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md]  
**Why it happens:** Current app is client-only and has no server parse boundary yet. [VERIFIED: src/App.tsx, src/main.tsx]  
**How to avoid:** Route parse through local server-side adapter using env key. [VERIFIED: copilot-instructions.md]  
**Warning signs:** `ANTHROPIC_API_KEY` referenced in `src/` client files. [ASSUMED]

### Pitfall 2: Parse/mode state drift
**What goes wrong:** Parse result overwrites user edits or reset behavior becomes inconsistent across mode switches. [VERIFIED: 04-CONTEXT.md D-03,D-07]  
**Why it happens:** Existing state model has no field-source metadata yet. [VERIFIED: src/phase2/state/inputFlowState.ts]  
**How to avoid:** Add explicit merge policy + metadata tests before UI polish. [VERIFIED: tests/phase2/inputStartFlow.test.ts pattern]

### Pitfall 3: Flaky “real AI” tests
**What goes wrong:** Live tests fail nondeterministically or fail CI/local when credentials are absent. [VERIFIED: 04-CONTEXT.md D-14,D-16]  
**Why it happens:** Unpinned model/params, no skip policy, broad snapshot assertions. [VERIFIED: 04-CONTEXT.md]  
**How to avoid:** Pin model+params; assert required field-level outcomes only; skip with explicit reason when creds missing. [VERIFIED: 04-CONTEXT.md]

## Code Examples

Verified patterns from official and repo sources:

### Anthropic SDK call pattern
```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // default per SDK docs
});

const message = await client.messages.create({
  model: "claude-sonnet-4-6", // pinned by phase decision
  max_tokens: 1024,
  messages: [{ role: "user", content: brief }]
});
```
// Source: Anthropic SDK README + phase decision D-16  
// [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] [VERIFIED: 04-CONTEXT.md]

### Existing canonical generate gate (must remain)
```typescript
const validation = validateDraft(state.draft);
if (!validation.canGenerate) return;
onGenerate({ input: validation.parsed, sourceMode: state.currentMode, updatedAtIso: new Date().toISOString() });
```
// Source: src/phase2/components/InputWorkspace.tsx [VERIFIED]

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Sample/manual only modes | Add third AI Brief mode with preserved deterministic gate | Phase 4 scope | Improves intake speed without replacing manual reliability. [VERIFIED: ROADMAP.md, 04-CONTEXT.md] |
| Default-only test runs | Separate opt-in real AI suite with credential-aware skip | Phase 4 decision D-13/D-14 | Keeps base tests stable while enabling live validation. [VERIFIED: 04-CONTEXT.md] |

**Deprecated/outdated:**
- Treating AI parse success as sufficient for generation: replaced by canonical schema validation gate. [VERIFIED: 04-CONTEXT.md D-08, validateDraft.ts]

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Blur-triggered parse needs stale-response cancellation/version guard to ensure determinism | Architecture Patterns | Medium (user edits could be overwritten by late responses) |
| A2 | `claude-sonnet-4-6` string is accepted model id in API call for this account/region | Code Examples | High (live tests and runtime parse fail if model id differs) |
| A3 | Field-level fixture assertions are sufficient without full response snapshot pinning | Common Pitfalls | Medium (quality regressions may be underdetected) |

## Open Questions (RESOLVED)

1. **RESOLVED — Exact production parse endpoint placement (same Vite process vs separate thin Node service)?**
   - Resolution: Keep a single runtime composition boundary in `src/phase4/ai/parseBriefService.ts` that delegates to `anthropicParseClient`, and keep Anthropic key usage strictly outside browser UI modules. This preserves a thin Node-side adapter path without introducing a second architecture branch in this phase.
   - Basis: Browser app remains current runtime, but Plan 04-03 adds explicit service-to-adapter wiring and verification for the UI parse path. [VERIFIED: 04-03-PLAN.md, src/main.tsx, App.tsx]

2. **RESOLVED — Exact pinned Claude Sonnet 4.6 identifier and params for fixtures**
   - Resolution: Pin model and parse parameters in `src/phase4/ai/modelConfig.ts` and use those constants in live tests and runtime adapter. Model identifier is locked to `claude-sonnet-4-6` per D-16.
   - Basis: Locked user decision requires pinned model/params and the revised plan now enforces centralized constants plus wiring tests. [VERIFIED: 04-CONTEXT.md D-16, 04-03-PLAN.md]

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | local parse adapter + test scripts | ✓ | v22.20.0 | — |
| npm | dependency install / scripts | ✓ | 11.6.2 | — |
| Anthropic API credential (`ANTHROPIC_API_KEY`) | real AI E2E (AIE2-01) | ✗ | — | Skip live suite with explicit reason (D-14) |
| Local project dependencies installed (`node_modules`) | running tests | ✗ | — | Run `npm install` before executing test plans |

**Missing dependencies with no fallback:**
- None for coding/planning; live API validation remains blocked until credentials are set. [VERIFIED: env check + D-14]

**Missing dependencies with fallback:**
- Anthropic credential missing → non-failing skip path for real AI suite. [VERIFIED: 04-CONTEXT.md D-14]

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (declared 3.1.2; latest 4.1.4) |
| Config file | `vitest.config.ts` |
| Quick run command | `npm run test -- tests/phase2/inputStartFlow.test.ts tests/phase2/manualInputValidation.test.ts` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| INPT-03 | brief blur triggers parse and populates draft | unit/integration | `npm run test -- tests/phase4/aiParsingFlow.test.ts` | ❌ Wave 0 |
| INPT-04 | parsed fields editable with source tracking | unit/component-state | `npm run test -- tests/phase4/aiParsingFlow.test.ts` | ❌ Wave 0 |
| AIE2-01 | real Claude parse with local creds | live integration | `npm run test:ai:e2e` | ❌ Wave 0 |
| AIE2-02 | prompt fixture quality checks with diffs | integration | `npm run test -- tests/phase4/promptFixtures.test.ts` | ❌ Wave 0 |
| AIE2-03 | AI failure fallback to manual flow preserves draft | unit/integration | `npm run test -- tests/phase4/aiParsingFlow.test.ts` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** phase-targeted test command(s) for edited modules. [ASSUMED]  
- **Per wave merge:** `npm test`. [VERIFIED: package.json]  
- **Phase gate:** full suite green + optional live suite executed/explicitly skipped with reason. [VERIFIED: 04-CONTEXT.md D-14]

### Wave 0 Gaps
- [ ] `tests/phase4/aiParsingFlow.test.ts` — INPT-03, INPT-04, AIE2-03
- [ ] `tests/phase4/promptFixtures.test.ts` — AIE2-02
- [ ] `tests/phase4/realAi.e2e.test.ts` + `npm run test:ai:e2e` — AIE2-01
- [ ] Install deps: `npm install` (no local `node_modules` present)
- [ ] Add `.env.example` (non-secret placeholder keys only) for local credential setup guidance. [ASSUMED]

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | No user auth in current single-user local prototype flow. [VERIFIED: current codebase surface] |
| V3 Session Management | no | No session state/auth tokens in current architecture. [VERIFIED: current codebase surface] |
| V4 Access Control | no | No role-protected resources in current app. [VERIFIED: current codebase surface] |
| V5 Input Validation | yes | `canonicalInputSchema` + `validateDraft` gate all generation input. [VERIFIED: canonicalInputSchema.ts, validateDraft.ts] |
| V6 Cryptography | yes | Use HTTPS Anthropic API + SDK; do not implement custom crypto. [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md] [ASSUMED] |

### Known Threat Patterns for TypeScript React + optional Anthropic parsing

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| API key exposure in client bundle | Information Disclosure | Keep key server-side in local env; never commit `.env`. [VERIFIED: copilot-instructions.md, .gitignore] |
| Prompt-driven invalid field injection | Tampering | Normalize parse output then revalidate with canonical schema before generate. [VERIFIED: validateDraft.ts, canonicalInputSchema.ts] |
| Live API outages/rate errors block flow | Denial of Service | Non-blocking inline error + manual fallback + retry button only. [VERIFIED: 04-CONTEXT.md D-09..D-12] |

## Sources

### Primary (HIGH confidence)
- Repository source files listed in prompt (InputWorkspace/state/validation/schema/tests/context/requirements/roadmap/state). [VERIFIED: local codebase]
- `npm view` registry metadata for version and publish date checks. [VERIFIED: npm registry]
- Anthropic TypeScript SDK README (official SDK usage, env var default, Node requirement). [CITED: https://raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/README.md]
- Anthropic model docs page (model id string presence extraction for Sonnet 4.6). [CITED: https://docs.anthropic.com/en/docs/about-claude/models/all-models]

### Secondary (MEDIUM confidence)
- `copilot-instructions.md` project stack/constraints guidance. [VERIFIED: local file]

### Tertiary (LOW confidence)
- None.

## Metadata

**Confidence breakdown:**
- Standard stack: MEDIUM — Anthropic SDK version verified; some repo packages are behind latest and upgrade strategy is discretionary.
- Architecture: HIGH — locked decisions + existing state/validation seams are explicit and tested.
- Pitfalls: MEDIUM — major failure modes are decision-backed; some runtime race-handling specifics remain assumption-based.

**Research date:** 2026-04-13  
**Valid until:** 2026-05-13
