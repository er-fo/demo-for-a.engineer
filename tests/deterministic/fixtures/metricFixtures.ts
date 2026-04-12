import type { MetricFixture } from "../../../src/core/metrics/types";

export const MID_RISE_BASELINE_FIXTURE: MetricFixture = {
  name: "mid-rise residential baseline",
  input: {
    scenario: "mid-rise residential",
    footprintArea: { value: 1200, unit: "m2" },
    floors: 8,
    floorToFloorHeight: { value: 3, unit: "m" },
    facadeAssumption: "standard",
    materialProxy: "concrete"
  },
  expected: {
    grossFloorArea: { value: 9600, unit: "m2" },
    grossVolume: { value: 28800, unit: "m3" },
    envelopeAreaEstimate: { value: 3325.54, unit: "m2" },
    embodiedCarbonProxyEstimate: { value: 9216, unit: "kgCO2e" }
  }
};

export const METRIC_FIXTURES: MetricFixture[] = [MID_RISE_BASELINE_FIXTURE];
