import { MID_RISE_RESIDENTIAL } from "../../core/contract/scenarioContract";
import type { InputDraft } from "../contracts/inputFlow";

export const MID_RISE_SAMPLE_SCENARIO = "mid-rise residential" as const;

if (MID_RISE_SAMPLE_SCENARIO !== MID_RISE_RESIDENTIAL) {
  throw new Error("Sample scenario must stay aligned with scenario contract");
}

export const MID_RISE_SAMPLE_PREFILL: InputDraft = {
  scenario: MID_RISE_SAMPLE_SCENARIO,
  footprintArea: { value: 1200, unit: "m2" },
  floors: 8,
  floorToFloorHeight: { value: 3, unit: "m" },
  facadeAssumption: "standard",
  materialProxy: "concrete"
};

export const createMidRiseSampleInput = (): InputDraft => ({
  ...MID_RISE_SAMPLE_PREFILL
});
