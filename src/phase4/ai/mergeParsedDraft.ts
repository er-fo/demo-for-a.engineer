import type { InputDraft } from "../../phase2/contracts/inputFlow";
import type { DraftFieldSources } from "./types";

const MERGEABLE_FIELDS: (keyof InputDraft)[] = [
  "scenario",
  "footprintArea",
  "floors",
  "floorToFloorHeight",
  "facadeAssumption",
  "materialProxy"
];

export interface MergeParsedDraftInput {
  currentDraft: InputDraft;
  currentFieldSources: DraftFieldSources;
  parsedPatch: Partial<InputDraft>;
  overwriteUserEdits?: boolean;
}

export interface MergeParsedDraftResult {
  draft: InputDraft;
  draftFieldSources: DraftFieldSources;
}

export const mergeParsedDraft = ({
  currentDraft,
  currentFieldSources,
  parsedPatch,
  overwriteUserEdits = false
}: MergeParsedDraftInput): MergeParsedDraftResult => {
  const nextDraft: InputDraft = { ...currentDraft };
  const nextFieldSources: DraftFieldSources = { ...currentFieldSources };

  for (const field of MERGEABLE_FIELDS) {
    const parsedValue = parsedPatch[field];

    if (parsedValue === undefined) {
      continue;
    }

    const isUserEdited = currentFieldSources[field] === "user";
    if (isUserEdited && !overwriteUserEdits) {
      continue;
    }

    nextDraft[field] = parsedValue;
    nextFieldSources[field] = "ai";
  }

  return {
    draft: nextDraft,
    draftFieldSources: nextFieldSources
  };
};
