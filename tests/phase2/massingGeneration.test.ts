import { describe, expect, it } from "vitest";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import { generateMassing } from "../../src/phase2/massing/generateMassing";

describe("MASS-01 deterministic massing generation", () => {
  it("returns identical descriptor for the same canonical input", () => {
    const input = createMidRiseSampleInput();

    const first = generateMassing(input);
    const second = generateMassing(input);

    expect(second).toEqual(first);
  });

  it("computes height as floors × floor-to-floor height", () => {
    const input = createMidRiseSampleInput();
    const expectedHeight = input.floors * input.floorToFloorHeight.value;

    const descriptor = generateMassing(input);

    expect(descriptor.dimensions.heightM).toBe(expectedHeight);
  });

  it("derives deterministic square footprint lengths from area-only inputs", () => {
    const input = createMidRiseSampleInput();
    const expectedSide = Math.sqrt(input.footprintArea.value);

    const descriptor = generateMassing(input);

    expect(descriptor.dimensions.widthM).toBeCloseTo(expectedSide, 10);
    expect(descriptor.dimensions.depthM).toBeCloseTo(expectedSide, 10);
  });
});
