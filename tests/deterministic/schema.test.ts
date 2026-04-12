import { describe, expect, it } from "vitest";
import { canonicalInputSchema } from "../../src/core/schema/canonicalInputSchema";

describe("canonical input schema", () => {
  it("parses valid canonical input with explicit units and types", () => {
    const result = canonicalInputSchema.safeParse({
      scenario: "mid-rise residential",
      footprintArea: { value: 1200, unit: "m2" },
      floors: 8,
      floorToFloorHeight: { value: 3, unit: "m" }
    });

    expect(result.success).toBe(true);
  });

  it("applies deterministic defaults to missing optional values", () => {
    const parsed = canonicalInputSchema.parse({
      scenario: "mid-rise residential",
      footprintArea: { value: 1200, unit: "m2" },
      floors: 8,
      floorToFloorHeight: { value: 3, unit: "m" }
    });

    expect(parsed.facadeAssumption).toEqual("standard");
    expect(parsed.materialProxy).toEqual("concrete");
  });

  it("rejects invalid unit/value combinations with explicit errors", () => {
    const result = canonicalInputSchema.safeParse({
      scenario: "mid-rise residential",
      footprintArea: { value: -10, unit: "ft2" },
      floors: 8,
      floorToFloorHeight: { value: 3, unit: "cm" }
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThanOrEqual(2);
    }
  });
});
