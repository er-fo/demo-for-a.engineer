import { describe, expect, it } from "vitest";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import { validateDraft } from "../../src/phase2/input/validateDraft";

describe("phase 2 manual input validation gate", () => {
  it("D-02 keeps prefilled sample values editable while still valid", () => {
    const editablePrefill = {
      ...createMidRiseSampleInput(),
      floors: 10
    };

    const result = validateDraft(editablePrefill);
    expect(result.canGenerate).toBe(true);
  });

  it("returns field errors and keeps Generate disabled for invalid manual values", () => {
    const invalidManual = {
      ...createMidRiseSampleInput(),
      floors: 0
    };

    const result = validateDraft(invalidManual);
    expect(result.canGenerate).toBe(false);
    expect(result.fieldErrors.floors).toContain("at least 1");
  });

  it("returns parsed canonical payload only when draft is valid", () => {
    const validDraft = createMidRiseSampleInput();
    const result = validateDraft(validDraft);

    expect(result.canGenerate).toBe(true);
    if (result.canGenerate) {
      expect(result.parsed.scenario).toBe("mid-rise residential");
    }
  });
});
