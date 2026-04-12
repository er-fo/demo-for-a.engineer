import type { InputDraft, InputMode } from "../contracts/inputFlow";
import {
  createMidRiseSampleInput,
  MID_RISE_SAMPLE_SCENARIO
} from "../samples/midRiseSample";

export interface InputFlowState {
  currentMode: InputMode;
  selectedScenario: InputDraft["scenario"];
  quickStartReady: boolean;
  draft: InputDraft;
  pendingResetConfirmation: boolean;
  hasExplicitReset: boolean;
}

export const createInitialInputFlowState = (): InputFlowState => ({
  currentMode: "sample",
  selectedScenario: MID_RISE_SAMPLE_SCENARIO,
  quickStartReady: true,
  draft: createMidRiseSampleInput(),
  pendingResetConfirmation: false,
  hasExplicitReset: false
});

export const setMode = (
  state: InputFlowState,
  mode: InputMode
): InputFlowState => ({
  ...state,
  currentMode: mode
});

export const updateDraft = (
  state: InputFlowState,
  changes: Partial<InputDraft>
): InputFlowState => ({
  ...state,
  draft: {
    ...state.draft,
    ...changes
  }
});

export const requestReset = (state: InputFlowState): InputFlowState => ({
  ...state,
  pendingResetConfirmation: true
});

export const confirmReset = (
  state: InputFlowState,
  shouldReset: boolean
): InputFlowState => {
  // explicit reset branch only: mode changes never clear draft values
  if (!state.pendingResetConfirmation || !shouldReset) {
    return {
      ...state,
      pendingResetConfirmation: false
    };
  }

  return {
    ...state,
    draft: createMidRiseSampleInput(),
    pendingResetConfirmation: false,
    hasExplicitReset: true
  };
};
