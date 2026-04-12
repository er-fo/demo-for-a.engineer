import { describe, expect, it } from "vitest";
import { canonicalInputSchema } from "../../src/core/schema/canonicalInputSchema";
import {
  createMidRiseSampleInput,
  MID_RISE_SAMPLE_SCENARIO
} from "../../src/phase2/samples/midRiseSample";
import type {
  ActiveInputSnapshot,
  InputDraft,
  InputValidationResult
} from "../../src/phase2/contracts/inputFlow";

describe("phase 2 input contracts", () => {
  it("parses the canonical mid-rise sample object", () => {
    expect(MID_RISE_SAMPLE_SCENARIO).toBe("mid-rise residential");

    const parsed = canonicalInputSchema.parse(createMidRiseSampleInput());
    expect(parsed.scenario).toBe("mid-rise residential");
  });

  it("exposes draft, validation, and active snapshot contract types", () => {
    const draft: InputDraft = {
      scenario: "mid-rise residential",
      footprintArea: { value: 1200, unit: "m2" },
      floors: 8,
      floorToFloorHeight: { value: 3, unit: "m" },
      facadeAssumption: "standard",
      materialProxy: "concrete"
    };

    const validation: InputValidationResult = {
      status: "valid",
      parsed: canonicalInputSchema.parse(draft)
    };

    const active: ActiveInputSnapshot = {
      input: validation.parsed,
      sourceMode: "sample",
      updatedAtIso: "2026-04-12T00:00:00.000Z"
    };

    expect(active.input.scenario).toBe("mid-rise residential");
  });
});
