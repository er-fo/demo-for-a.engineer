---
phase: 04-ai-brief-parsing-real-e2e-validation
verified: 2026-04-13T20:14:11Z
status: human_needed
score: 9/9 must-haves verified
overrides_applied: 0
human_verification:
  - test: "AI Brief UX visual/state pass"
    expected: "Blur parse status, badges, error copy, and mode switching are clear and usable in-browser"
    why_human: "Visual clarity and UX quality cannot be fully validated by static/code checks"
  - test: "Live Anthropic parsing with real key in browser flow"
    expected: "Entering a realistic brief in AI Brief mode produces usable parsed fields and allows completion after edits/fallback"
    why_human: "Requires external service behavior and real interaction quality validation"
---

# Phase 4: AI Brief Parsing & Real E2E Validation Verification Report

**Phase Goal:** Users can use Claude Sonnet 4.6 for brief intake, validate the parser through real end-to-end tests, and still complete the flow if AI is unavailable or invalid.  
**Verified:** 2026-04-13T20:14:11Z  
**Status:** human_needed  
**Re-verification:** No — initial verification

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|---|---|---|
| 1 | User can submit a short natural-language brief and receive parsed structured fields through Claude Sonnet 4.6. | ✓ VERIFIED | `InputWorkspace` triggers `runParse` on blur in AI Brief mode (`src/phase2/components/InputWorkspace.tsx:190-194`), `App` injects runtime parser (`src/App.tsx:21-24`), runtime service composes Anthropic client (`src/phase4/ai/parseBriefService.ts:41-43`), model pinned to `claude-sonnet-4-6` (`src/phase4/ai/modelConfig.ts:1`). |
| 2 | User can review and edit parsed fields before generation. | ✓ VERIFIED | Parsed patch merges into shared draft via `completeAiBriefParse` (`src/phase2/state/inputFlowState.ts:93-111`), form fields are editable and sourced with badges (`src/phase2/components/InputWorkspace.tsx:217-255`, `129-138`), UI test asserts review/edit precedence (`tests/phase4/reviewEditFlow.test.ts:56-93`). |
| 3 | If parsing fails, user can continue via manual structured input and complete flow. | ✓ VERIFIED | Parse failure forces manual mode but keeps draft/brief/error (`src/phase2/state/inputFlowState.ts:113-122`, `src/phase2/components/InputWorkspace.tsx:208-214`), generate gate remains canonical `validateDraft` (`src/phase2/components/InputWorkspace.tsx:29,72-82`), fallback tests cover manual path state (`tests/phase4/fallbackFlow.test.ts:10-33`, `tests/phase4/reviewEditFlow.test.ts:95-121`). |
| 4 | With valid local Anthropic credentials, real end-to-end AI parsing tests execute and report outcomes. | ✓ VERIFIED | Opt-in script exists (`package.json:12`), live test suite runs/executes conditionally and asserts pinned config + parse result (`tests/phase4/realE2EParsing.test.ts:23-50`). |
| 5 | Without credentials, real E2E tests skip with explicit non-failing reason. | ✓ VERIFIED | Explicit skip/info branch when `ANTHROPIC_API_KEY` missing (`tests/phase4/realE2EParsing.test.ts:13-20`), observed in spot-check output: “Skipping live Anthropic parsing test...” (command run at verification). |
| 6 | Prompt fixtures assert required field mapping and emit explicit diffs on deviations. | ✓ VERIFIED | Fixture corpus exists (`tests/phase4/fixtures/brief-fixtures.json`), required field assertions + formatted field-level diffs are implemented (`tests/phase4/promptFixtureQuality.test.ts:96-112`, `50-56`, `115-129`). |
| 7 | AI Brief mode supports blur-triggered parse plus manual retry behavior. | ✓ VERIFIED | Blur trigger + manual Parse button + loading disable only parse action in UI (`src/phase2/components/InputWorkspace.tsx:190-204`), covered by UI tests (`tests/phase4/reviewEditFlow.test.ts:31-54`, `95-121`). |
| 8 | User edits are preserved across re-parse unless explicit overwrite/reset. | ✓ VERIFIED | Merge policy preserves `user` ownership unless `overwriteUserEdits` is true (`src/phase4/ai/mergeParsedDraft.ts:41-48`), tested (`tests/phase4/briefParsingFlow.test.ts:38-92`). |
| 9 | Runtime parse backend used by UI path is Anthropic adapter, not placeholder wiring. | ✓ VERIFIED | Runtime composition points to `createAnthropicParseClient()` (`src/phase4/ai/parseBriefService.ts:41-43`), and dedicated wiring test verifies delegation (`tests/phase4/runtimeParseBackendWiring.test.ts:17-26`). |

**Score:** 9/9 truths verified

### Required Artifacts

| Artifact | Expected | Status | Details |
|---|---|---|---|
| `src/phase4/ai/types.ts` | Parse lifecycle/source contracts | ✓ VERIFIED | Exists, substantive types, consumed by state/UI. |
| `src/phase2/state/inputFlowState.ts` | AI mode transitions + fallback | ✓ VERIFIED | Exists, substantive transition helpers, used by `InputWorkspace` and tests. |
| `src/phase4/ai/mergeParsedDraft.ts` | User-edit-wins merge | ✓ VERIFIED | Exists, whitelist merge logic with source ownership. |
| `src/phase4/ai/parseBriefService.ts` | Runtime service composition | ✓ VERIFIED | Exists, composes Anthropic client for runtime service. |
| `src/phase4/ai/anthropicParseClient.ts` | Claude Sonnet adapter | ✓ VERIFIED | Exists, real SDK call + normalized patch/error handling. |
| `src/phase4/ai/modelConfig.ts` | Pinned model/params | ✓ VERIFIED | Exists, centralized constants (`claude-sonnet-4-6`, params). |
| `src/phase2/components/InputWorkspace.tsx` | AI brief UI/review/fallback | ✓ VERIFIED | Exists, parse lifecycle rendering, editable form integration, fallback UI. |
| `tests/phase4/*.test.ts` suite | Behavioral coverage (state/UI/runtime/E2E/fixtures) | ✓ VERIFIED | All expected files exist and pass targeted checks. |
| `tests/phase4/fixtures/brief-fixtures.json` | Prompt fixture corpus | ✓ VERIFIED | Exists with clean/partial/ambiguous cases and expected targets. |

### Key Link Verification

| From | To | Via | Status | Details |
|---|---|---|---|---|
| `InputWorkspace.tsx` | `parseBriefService.ts` | blur + manual parse invocation | ✓ WIRED | `onParseBrief` prop invoked in `runParse`; runtime service injected from `App`. |
| `InputWorkspace.tsx` | `validateDraft.ts` | canonical generate gate | ✓ WIRED | `validateDraft(state.draft)` controls generate enable/submit path. |
| `parseBriefService.ts` | `anthropicParseClient.ts` | default runtime composition | ✓ WIRED | `runtimeParseBriefService = createParseBriefService(createAnthropicParseClient())`. |
| `realE2EParsing.test.ts` | `anthropicParseClient.ts` + `modelConfig.ts` | live invocation w/ pinned config | ✓ WIRED | Live test constructs client and checks pinned model/params. |
| `promptFixtureQuality.test.ts` | `brief-fixtures.json` | required fields + diff assertions | ✓ WIRED | Reads fixture file and validates expected-vs-actual diffs. |

### Data-Flow Trace (Level 4)

| Artifact | Data Variable | Source | Produces Real Data | Status |
|---|---|---|---|---|
| `src/phase2/components/InputWorkspace.tsx` | `state.draft`, `state.parseStatus` | `runParse` → `parseBrief` result → `completeAiBriefParse/failAiBriefParse` | Yes (runtime parser result or structured error) | ✓ FLOWING |
| `src/App.tsx` + `src/phase4/ai/parseBriefService.ts` | `onParseBrief` | `runtimeParseBriefService.parseBrief` | Yes (delegates to Anthropic adapter) | ✓ FLOWING |
| `src/phase4/ai/anthropicParseClient.ts` | `parsedPatch` | `anthropic.messages.create(...)` response normalization | Yes (live API with env key; explicit unavailable error without key) | ✓ FLOWING |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|---|---|---|---|
| UI review/edit/fallback + runtime wiring + fixtures | `npm run test -- tests/phase4/reviewEditFlow.test.ts tests/phase4/runtimeParseBackendWiring.test.ts tests/phase4/promptFixtureQuality.test.ts --reporter=dot` | 3 files passed, 7 tests passed | ✓ PASS |
| Credential-gated live suite skip behavior | `npm run test:ai:e2e` | 1 passed, 1 skipped; explicit missing-key message printed | ✓ PASS |
| Project still builds with phase changes | `npm run build` | Build succeeded (`✓ built`) | ✓ PASS |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|---|---|---|---|---|
| INPT-03 | 04-01, 04-02, 04-03 | Natural-language brief parsed via Claude Sonnet 4.6 | ✓ SATISFIED | Runtime Anthropic wiring in app path + model pin + runtime wiring test. |
| INPT-04 | 04-02 | User reviews/edits AI-parsed fields pre-generation | ✓ SATISFIED | Editable shared form, source badges, user-edit precedence + UI tests. |
| AIE2-01 | 04-03 | Real E2E AI parsing tests with local credentials | ✓ SATISFIED | `test:ai:e2e` script and live credential-gated test suite. |
| AIE2-02 | 04-03 | Prompt-tuning fixtures with structured targets | ✓ SATISFIED | Fixture corpus + required-field checks + explicit diff formatting tests. |
| AIE2-03 | 04-01, 04-02 | Manual continuation when AI unavailable/invalid | ✓ SATISFIED | Failure transitions to manual mode with preserved brief/error and no flow lockout. |

Orphaned phase-4 requirements in `REQUIREMENTS.md`: **None**.

### Anti-Patterns Found

No blocker anti-patterns found in phase-modified files.  
Info only: common benign `return null`/empty-object patterns were in helper branches and not user-visible stubs.

### Human Verification Required

### 1. AI Brief UX visual/state pass
**Test:** In browser, use AI Brief mode: blur parse, inspect status/timestamp, badges, and error copy readability.  
**Expected:** UX is understandable, non-blocking, and mode transitions are clear.  
**Why human:** Visual clarity and interaction quality are subjective and not fully machine-verifiable.

### 2. Live Anthropic parsing in real app interaction
**Test:** Set `ANTHROPIC_API_KEY`, run app, submit realistic briefs in AI Brief mode, edit outputs, then generate.  
**Expected:** Parsed fields are usable, edits persist, and fallback still allows completion if parse fails.  
**Why human:** Depends on external model behavior and end-user workflow quality.

### Gaps Summary

No code-level blocking gaps found against roadmap success criteria and plan must-haves.  
Phase remains **human_needed** pending manual UX/live-flow confirmation.

---

_Verified: 2026-04-13T20:14:11Z_  
_Verifier: the agent (gsd-verifier)_
