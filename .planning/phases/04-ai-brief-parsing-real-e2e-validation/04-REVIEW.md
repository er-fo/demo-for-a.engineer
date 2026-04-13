---
phase: 04-ai-brief-parsing-real-e2e-validation
reviewed: 2026-04-13T00:00:00Z
depth: standard
files_reviewed: 18
files_reviewed_list:
  - src/App.tsx
  - src/phase2/components/InputWorkspace.tsx
  - src/phase2/contracts/inputFlow.ts
  - src/phase2/state/inputFlowState.ts
  - src/phase4/ai/types.ts
  - src/phase4/ai/mergeParsedDraft.ts
  - src/phase4/ai/parseBriefService.ts
  - src/phase4/ai/anthropicParseClient.ts
  - src/phase4/ai/modelConfig.ts
  - tests/phase4/briefParsingFlow.test.ts
  - tests/phase4/fallbackFlow.test.ts
  - tests/phase4/reviewEditFlow.test.ts
  - tests/phase4/runtimeParseBackendWiring.test.ts
  - tests/phase4/realE2EParsing.test.ts
  - tests/phase4/promptFixtureQuality.test.ts
  - tests/phase4/fixtures/brief-fixtures.json
  - .env.example
  - package.json
findings:
  critical: 1
  warning: 2
  info: 0
  total: 3
status: issues_found
---

# Phase 04: Code Review Report

## Summary
Reviewed the AI-brief parsing flow and state wiring. Main issues are a client-side Anthropic integration risk and a couple of state-management bugs around reset/confirm behavior.

## Critical Issues

### CR-01: Anthropic client wired into frontend runtime (secret exposure + browser runtime risk)

**File:** `src/phase4/ai/parseBriefService.ts`  
**File:** `src/phase4/ai/anthropicParseClient.ts`  
**Issue:** The runtime service in the React app instantiates Anthropic SDK directly, and reads `process.env.ANTHROPIC_API_KEY` in client code. This violates the project’s “key stays server-side” constraint and risks either secret exposure or runtime failure in browser code.  
**Fix:** Move Anthropic calls to a backend endpoint and have frontend call that endpoint.

## Warnings

### WR-01: Side effect inside React state updater (`window.confirm`) can execute multiple times

**File:** `src/phase2/components/InputWorkspace.tsx`  
**Issue:** `window.confirm` is called inside `setState` updater. Updaters should be pure; in StrictMode/dev they may run more than once, causing duplicate dialogs or inconsistent behavior.  
**Fix:** Move `window.confirm` outside the updater, then apply state transition inside `setState`.

### WR-02: Reset does not clear source badges / parse metadata

**File:** `src/phase2/state/inputFlowState.ts`  
**Issue:** `confirmReset` resets only `draft`, leaving parse/source metadata intact. After reset, UI can show stale source or error state.  
**Fix:** Reset `draftFieldSources`, parse status, timestamps, and parse errors alongside draft reset.
