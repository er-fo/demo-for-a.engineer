import { describe, expect, it } from "vitest";
import { calculateDeterministicMetrics } from "../../src/core/metrics/calculateDeterministicMetrics";
import { METRIC_FIXTURES } from "./fixtures/metricFixtures";

describe("deterministic metrics", () => {
  it("computes gross floor area as footprint area * floor count (METR-01)", () => {
    const fixture = METRIC_FIXTURES[0];
    const result = calculateDeterministicMetrics(fixture.input);

    expect(result.metrics.grossFloorArea).toEqual(fixture.expected.grossFloorArea);
  });

  it("computes gross volume as footprint area * floor count * floor-to-floor height (METR-02)", () => {
    const fixture = METRIC_FIXTURES[0];
    const result = calculateDeterministicMetrics(fixture.input);

    expect(result.metrics.grossVolume).toEqual(fixture.expected.grossVolume);
  });

  it("matches deterministic fixture outputs for envelope and proxy estimates (METR-03/METR-04)", () => {
    const fixture = METRIC_FIXTURES[0];
    const result = calculateDeterministicMetrics(fixture.input);

    expect(result.metrics.envelopeAreaEstimate).toEqual(fixture.expected.envelopeAreaEstimate);
    expect(result.metrics.embodiedCarbonProxyEstimate).toEqual(
      fixture.expected.embodiedCarbonProxyEstimate
    );
  });

  it("returns identical outputs when re-run with the same canonical input", () => {
    const fixture = METRIC_FIXTURES[0];

    const first = calculateDeterministicMetrics(fixture.input);
    const second = calculateDeterministicMetrics(fixture.input);

    expect(first).toEqual(second);
  });
});
