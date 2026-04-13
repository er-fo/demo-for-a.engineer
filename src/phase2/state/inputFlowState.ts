import type { InputDraft, InputMode } from "../contracts/inputFlow";
import {
  createMidRiseSampleInput,
  MID_RISE_SAMPLE_SCENARIO
} from "../samples/midRiseSample";
import type {
  DraftFieldSources,
  ParseErrorDetail,
  ParseStatus
} from "../../phase4/ai/types";

export interface InputFlowState {
  currentMode: InputMode;
  selectedScenario: InputDraft["scenario"];
  quickStartReady: boolean;
  draft: InputDraft;
  draftFieldSources: DraftFieldSources;
  aiBriefText: string;
  parseStatus: ParseStatus;
  lastParseRequestedAtIso: string | null;
  lastParseAtIso: string | null;
  lastParseError: ParseErrorDetail | null;
  pendingResetConfirmation: boolean;
  hasExplicitReset: boolean;
}

export const createInitialInputFlowState = (): InputFlowState => ({
  currentMode: "sample",
  selectedScenario: MID_RISE_SAMPLE_SCENARIO,
  quickStartReady: true,
  draft: createMidRiseSampleInput(),
  draftFieldSources: {},
  aiBriefText: "",
  parseStatus: "idle",
  lastParseRequestedAtIso: null,
  lastParseAtIso: null,
  lastParseError: null,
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
  draftFieldSources: {
    ...state.draftFieldSources,
    ...Object.fromEntries(Object.keys(changes).map((key) => [key, "user"]))
  },
  draft: {
    ...state.draft,
    ...changes
  }
});

interface StartAiBriefParsePayload {
  briefText: string;
  requestedAtIso: string;
}

interface CompleteAiBriefParsePayload {
  parsedPatch: Partial<InputDraft>;
  parsedAtIso: string;
  overwriteUserEdits?: boolean;
}

interface FailAiBriefParsePayload {
  failedAtIso: string;
  error: ParseErrorDetail;
}

const mergeParsedPatchIntoDraft = (
  state: InputFlowState,
  parsedPatch: Partial<InputDraft>,
  overwriteUserEdits = false
): Pick<InputFlowState, "draft" | "draftFieldSources"> => {
  const nextDraft: InputDraft = { ...state.draft };
  const nextSources: DraftFieldSources = { ...state.draftFieldSources };

  for (const [key, value] of Object.entries(parsedPatch) as [
    keyof InputDraft,
    InputDraft[keyof InputDraft]
  ][]) {
    const isUserOwned = state.draftFieldSources[key] === "user";
    if (!overwriteUserEdits && isUserOwned) {
      continue;
    }

    nextDraft[key] = value;
    nextSources[key] = "ai";
  }

  return {
    draft: nextDraft,
    draftFieldSources: nextSources
  };
};

export const startAiBriefParse = (
  state: InputFlowState,
  payload: StartAiBriefParsePayload
): InputFlowState => ({
  ...state,
  aiBriefText: payload.briefText,
  parseStatus: "loading",
  lastParseRequestedAtIso: payload.requestedAtIso,
  lastParseError: null
});

export const completeAiBriefParse = (
  state: InputFlowState,
  payload: CompleteAiBriefParsePayload
): InputFlowState => {
  const merged = mergeParsedPatchIntoDraft(
    state,
    payload.parsedPatch,
    payload.overwriteUserEdits
  );

  return {
    ...state,
    ...merged,
    parseStatus: "success",
    lastParseAtIso: payload.parsedAtIso,
    lastParseError: null
  };
};

export const failAiBriefParse = (
  state: InputFlowState,
  payload: FailAiBriefParsePayload
): InputFlowState => ({
  ...state,
  currentMode: "manual",
  parseStatus: "error",
  lastParseAtIso: payload.failedAtIso,
  lastParseError: payload.error
});

export const clearAiBriefParseError = (state: InputFlowState): InputFlowState => ({
  ...state,
  parseStatus: "idle",
  lastParseError: null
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
