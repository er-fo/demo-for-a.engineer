import { describe, expect, it } from "vitest";
import { calculateDeterministicMetrics } from "../../src/core/metrics/calculateDeterministicMetrics";
import { METRIC_FIXTURES } from "./fixtures/metricFixtures";

describe("metric traceability coverage", () => {
  it("provides formula, units, assumptions, and caveat for every metric key (CNTR-03)", () => {
    const fixture = METRIC_FIXTURES[0];
    const result = calculateDeterministicMetrics(fixture.input);

    expect(result.traceability.grossFloorArea.formula.length).toBeGreaterThan(0);
    expect(result.traceability.grossFloorArea.units.length).toBeGreaterThan(0);
    expect(result.traceability.grossFloorArea.assumptions.length).toBeGreaterThan(0);
    expect(result.traceability.grossFloorArea.caveat.length).toBeGreaterThan(0);

    expect(result.traceability.grossVolume.formula.length).toBeGreaterThan(0);
    expect(result.traceability.grossVolume.units.length).toBeGreaterThan(0);
    expect(result.traceability.grossVolume.assumptions.length).toBeGreaterThan(0);
    expect(result.traceability.grossVolume.caveat.length).toBeGreaterThan(0);

    expect(result.traceability.envelopeAreaEstimate.formula.length).toBeGreaterThan(0);
    expect(result.traceability.envelopeAreaEstimate.units.length).toBeGreaterThan(0);
    expect(result.traceability.envelopeAreaEstimate.assumptions.length).toBeGreaterThan(0);
    expect(result.traceability.envelopeAreaEstimate.caveat.length).toBeGreaterThan(0);

    expect(result.traceability.embodiedCarbonProxyEstimate.formula.length).toBeGreaterThan(0);
    expect(result.traceability.embodiedCarbonProxyEstimate.units.length).toBeGreaterThan(0);
    expect(result.traceability.embodiedCarbonProxyEstimate.assumptions.length).toBeGreaterThan(0);
    expect(result.traceability.embodiedCarbonProxyEstimate.caveat.length).toBeGreaterThan(0);
  });

  it("uses explicit rough estimate caveat language for proxy metric (METR-04)", () => {
    const fixture = METRIC_FIXTURES[0];
    const result = calculateDeterministicMetrics(fixture.input);

    expect(result.traceability.embodiedCarbonProxyEstimate.caveat).toContain("rough estimate");
  });
});
