import { describe, expect, it } from "vitest";
import { calculateDeterministicMetrics } from "../../src/core/metrics/calculateDeterministicMetrics";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import {
  buildSummaryModel,
  type SummaryMetricRow
} from "../../src/phase3/summary/buildSummaryModel";
import {
  createCollapsedState,
  metricHasVisibleCaveat,
  syncCollapsedState,
  toggleKeyState
} from "../../src/phase3/components/EngineeringSummaryPanel";

describe("summary model", () => {
  it("produces stable KPI order and deterministic values", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);

    const first = buildSummaryModel(input, deterministic);
    const second = buildSummaryModel(input, deterministic);

    expect(first).toEqual(second);
    expect(first.kpis.map((kpi) => kpi.key)).toEqual([
      "floorArea",
      "envelopeRatio",
      "daylightProxy"
    ]);
    expect(first.groups.map((group) => group.key)).toEqual(["geometry", "envelope", "daylight"]);
  });

  it("maps traceability fields and source inputs for each metric", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const model = buildSummaryModel(input, deterministic);

    const metrics = model.groups.flatMap((group) => group.metrics);
    expect(metrics.length).toBeGreaterThan(0);

    for (const metric of metrics) {
      expect(metric.traceability.formula.length).toBeGreaterThan(0);
      expect(metric.traceability.units.length).toBeGreaterThan(0);
      expect(metric.traceability.assumptions.length).toBeGreaterThan(0);
      expect(metric.traceability.caveat.length).toBeGreaterThan(0);
      expect(metric.traceability.sourceInputs.length).toBeGreaterThan(0);
    }
  });
});

describe("panel behavior", () => {
  it("starts groups collapsed and can toggle open state", () => {
    const keys = ["geometry", "envelope", "daylight"] as const;
    const state: Record<(typeof keys)[number], boolean> = createCollapsedState(keys);
    expect(state.geometry).toBe(false);
    expect(state.envelope).toBe(false);
    expect(state.daylight).toBe(false);

    const toggled = toggleKeyState<(typeof keys)[number]>(state, "envelope");
    expect(toggled.envelope).toBe(true);
    expect(toggled.geometry).toBe(false);
    expect(toggled.daylight).toBe(false);
  });

  it("syncs persisted state when key set changes", () => {
    const keys = ["geometry", "envelope", "daylight"] as const;
    const current: Record<(typeof keys)[number], boolean> = {
      geometry: true,
      envelope: false,
      daylight: false
    };
    const synced = syncCollapsedState(current, keys);

    expect(synced.geometry).toBe(true);
    expect(synced.envelope).toBe(false);
    expect(synced.daylight).toBe(false);
  });

  it("marks caveated metrics as visible warning candidates", () => {
    const row: SummaryMetricRow = {
      key: "daylightProxy",
      label: "Daylight Proxy",
      value: 0.12,
      unit: "1/m",
      hasCaveat: true,
      traceability: {
        formula: "daylightProxy = envelopeAreaEstimate / grossVolume",
        units: "1/m",
        assumptions: ["Concept proxy only."],
        caveat: "Heuristic indicator; not a daylight simulation output.",
        sourceInputs: [{ field: "grossVolume", value: "28800", unit: "m3" }]
      }
    };

    expect(metricHasVisibleCaveat(row)).toBe(true);
  });
});
