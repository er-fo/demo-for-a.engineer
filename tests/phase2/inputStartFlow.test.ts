import { describe, expect, it } from "vitest";
import {
  confirmReset,
  createInitialInputFlowState,
  requestReset,
  setMode,
  updateDraft
} from "../../src/phase2/state/inputFlowState";

describe("phase 2 input start flow state machine", () => {
  it("D-01 preselects sample scenario and quick-start entry path", () => {
    const state = createInitialInputFlowState();

    expect(state.currentMode).toBe("sample");
    expect(state.selectedScenario).toBe("mid-rise residential");
    expect(state.quickStartReady).toBe(true);
  });

  it("preserves in-progress draft values when switching modes", () => {
    const initial = createInitialInputFlowState();
    const edited = updateDraft(initial, { floors: 12 });

    const manual = setMode(edited, "manual");
    const backToSample = setMode(manual, "sample");

    expect(backToSample.draft.floors).toBe(12);
  });

  it("reset clears draft only after explicit confirmation", () => {
    const initial = createInitialInputFlowState();
    const edited = updateDraft(initial, { floors: 12 });

    const pending = requestReset(edited);
    const declined = confirmReset(pending, false);
    expect(declined.draft.floors).toBe(12);

    const confirmed = confirmReset(pending, true);
    expect(confirmed.hasExplicitReset).toBe(true);
    expect(confirmed.draft.floors).toBe(initial.draft.floors);
  });
});
