import type { InputDraft } from "../../phase2/contracts/inputFlow";
import type { ParseBrief, ParseBriefResult } from "./parseBriefService";

export const DEMO_BRIEF_TEXT = `Mixed-use residential scheme on a narrow infill site in Bergen, Norway.
The programme calls for 14 above-ground storeys over a single basement level,
with ground-floor retail (double-height, ~4.5 m floor-to-floor) and residential
units above (standard 3.1 m floor-to-floor). Total footprint is constrained to
roughly 780 m² by setback requirements on three sides.

The structural engineer has indicated a preference for a concrete frame with
post-tensioned flat slabs to minimise floor depth and maximise net-to-gross.
Facade will be a high-performance unitised curtain wall to meet TEK17 energy
targets — the client is pursuing BREEAM-NOR Excellent.

Key risk: the site sits on marine clay, so piled foundations are assumed.
Early-stage massing should demonstrate that the volume envelope stays within
the 48 m height restriction imposed by the local plan.`;

const DEMO_PARSED_PATCH: Partial<InputDraft> = {
  floors: 14,
  footprintArea: { value: 780, unit: "m2" },
  floorToFloorHeight: { value: 3.1, unit: "m" },
  facadeAssumption: "high-performance",
  materialProxy: "concrete"
};

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const createDemoParseBrief = (): ParseBrief => {
  return async (): Promise<ParseBriefResult> => {
    await delay(1200);
    return {
      status: "success",
      parsedPatch: { ...DEMO_PARSED_PATCH },
      diagnostics: {
        model: "demo-mock",
        confidence: "high",
        notes: "Pre-generated demo result — no API call made."
      }
    };
  };
};
