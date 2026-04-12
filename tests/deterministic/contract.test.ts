import { describe, expect, it } from "vitest";
import {
  EXCLUSIONS,
  GEOMETRY_BASELINE,
  PHASE_1_SCENARIOS
} from "../../src/core/contract/scenarioContract";

describe("Phase 1 scenario contract", () => {
  it("exposes exactly one mid-rise residential scenario key", () => {
    expect(PHASE_1_SCENARIOS).toEqual(["mid-rise residential"]);
  });

  it("locks a rectangular single-mass baseline with uniform floor height", () => {
    expect(GEOMETRY_BASELINE).toEqual({
      massing: "single rectangular mass",
      floorHeight: "uniform"
    });
  });

  it("documents site/urban context and AI parsing as explicit exclusions", () => {
    expect(EXCLUSIONS).toContain("site/urban context");
    expect(EXCLUSIONS).toContain("AI parsing");
  });
});
