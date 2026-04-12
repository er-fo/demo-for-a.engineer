---
phase: 02-structured-input-massing-generation
reviewed: 2026-04-12T00:00:00Z
depth: standard
files_reviewed: 18
files_reviewed_list:
  - package.json
  - tsconfig.json
  - vite.config.ts
  - index.html
  - src/main.tsx
  - src/App.tsx
  - src/phase2/contracts/inputFlow.ts
  - src/phase2/samples/midRiseSample.ts
  - src/phase2/state/inputFlowState.ts
  - src/phase2/input/validateDraft.ts
  - src/phase2/components/InputWorkspace.tsx
  - src/phase2/massing/types.ts
  - src/phase2/massing/generateMassing.ts
  - src/phase2/components/MassingPreview.tsx
  - tests/phase2/inputContracts.test.ts
  - tests/phase2/inputStartFlow.test.ts
  - tests/phase2/manualInputValidation.test.ts
  - tests/phase2/massingGeneration.test.ts
findings:
  critical: 0
  warning: 2
  info: 2
  total: 4
status: issues_found
---

# Phase 2: Code Review Report

**Reviewed:** 2026-04-12T00:00:00Z  
**Depth:** standard  
**Files Reviewed:** 18  
**Status:** issues_found

## Summary

Reviewed all scoped files (app code, config, and tests). No critical security findings. Main risks are in input/state handling inside `InputWorkspace` that can cause incorrect UX behavior and non-pure state updates.

## Warnings

### WR-01: Side effect inside React state updater

**File:** `/private/tmp/demo-full-integration/src/phase2/components/InputWorkspace.tsx:37-40`  
**Issue:** `window.confirm(...)` is called inside the `setState` updater function. Updater functions should be pure; this can cause repeated prompts or inconsistent behavior in strict/dev rendering modes.  
**Fix:**
```tsx
const onReset = () => {
  const confirmed = window.confirm(`Reset Inputs: ${RESET_CONFIRMATION_COPY}`);
  setState((current) => confirmReset(requestReset(current), confirmed));
};
```

### WR-02: Unsafe numeric coercion on every keystroke

**File:** `/private/tmp/demo-full-integration/src/phase2/components/InputWorkspace.tsx:19,94,105,118`  
**Issue:** `Number(event.target.value)` can produce `0` for empty string and `NaN` for intermediate user input, causing unintended draft mutations and unstable controlled input behavior.  
**Fix:**
```tsx
const toNumberOrKeep = (raw: string, previous: number) => {
  const n = Number(raw);
  return Number.isFinite(n) ? n : previous;
};

// example usage
onChange={(event) =>
  onFieldChange("floors", toNumberOrKeep(event.target.value, state.draft.floors))
}
```

## Info

### IN-01: Validation copy says “highlighted fields” but fields are not highlighted

**File:** `/private/tmp/demo-full-integration/src/phase2/components/InputWorkspace.tsx:126`  
**Issue:** Message implies UI highlighting that does not exist, which can confuse users.  
**Fix:** Either implement field-level highlighting from `validation.fieldErrors` or adjust copy to remove “highlighted fields”.

### IN-02: `innerHTML` used for DOM clearing

**File:** `/private/tmp/demo-full-integration/src/phase2/components/MassingPreview.tsx:64,73`  
**Issue:** `innerHTML = ""` is safe here but sets a pattern that can become unsafe if later changed to interpolated HTML.  
**Fix:** Prefer `container.replaceChildren()` for explicit node cleanup.

---

_Reviewed: 2026-04-12T00:00:00Z_  
_Reviewer: gsd-code-reviewer_  
_Depth: standard_
