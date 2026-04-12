import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import type {
  DeterministicMetricsResult,
  MetricTraceability,
  MetricValue
} from "../../core/metrics/types";

export type SummaryGroupKey = "geometry" | "envelope" | "daylight";

export interface SummarySourceInput {
  field: string;
  value: string;
  unit: string | null;
}

export interface SummaryTraceability {
  formula: string;
  units: string;
  assumptions: string[];
  caveat: string;
  sourceInputs: SummarySourceInput[];
}

export interface SummaryMetricRow {
  key: string;
  label: string;
  value: number;
  unit: string;
  hasCaveat: boolean;
  traceability: SummaryTraceability;
}

export interface SummaryGroup {
  key: SummaryGroupKey;
  label: string;
  metrics: SummaryMetricRow[];
}

export interface SummaryKpi {
  key: "floorArea" | "envelopeRatio" | "daylightProxy";
  label: string;
  value: number;
  unit: string;
}

export interface SummaryModel {
  kpis: SummaryKpi[];
  groups: SummaryGroup[];
}

const round = (value: number, precision = 3): number => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

const makeInput = (field: string, value: string, unit: string | null): SummarySourceInput => ({
  field,
  value,
  unit
});

const fromCoreMetric = (
  key: string,
  label: string,
  metric: MetricValue,
  traceability: MetricTraceability,
  sourceInputs: SummarySourceInput[]
): SummaryMetricRow => ({
  key,
  label,
  value: metric.value,
  unit: metric.unit,
  hasCaveat: traceability.caveat.length > 0,
  traceability: {
    formula: traceability.formula,
    units: traceability.units,
    assumptions: traceability.assumptions,
    caveat: traceability.caveat,
    sourceInputs
  }
});

export const buildSummaryModel = (
  input: CanonicalInput,
  deterministic: DeterministicMetricsResult
): SummaryModel => {
  const grossFloorArea = deterministic.metrics.grossFloorArea;
  const grossVolume = deterministic.metrics.grossVolume;
  const envelopeArea = deterministic.metrics.envelopeAreaEstimate;
  const embodiedProxy = deterministic.metrics.embodiedCarbonProxyEstimate;

  const envelopeRatioValue = round(envelopeArea.value / grossFloorArea.value, 4);
  const daylightProxyValue = round(envelopeArea.value / grossVolume.value, 5);

  const floorAreaRow = fromCoreMetric(
    "grossFloorArea",
    "Gross Floor Area",
    grossFloorArea,
    deterministic.traceability.grossFloorArea,
    [
      makeInput("footprintArea", String(input.footprintArea.value), input.footprintArea.unit),
      makeInput("floors", String(input.floors), null)
    ]
  );

  const volumeRow = fromCoreMetric(
    "grossVolume",
    "Gross Volume",
    grossVolume,
    deterministic.traceability.grossVolume,
    [
      makeInput("footprintArea", String(input.footprintArea.value), input.footprintArea.unit),
      makeInput("floors", String(input.floors), null),
      makeInput(
        "floorToFloorHeight",
        String(input.floorToFloorHeight.value),
        input.floorToFloorHeight.unit
      )
    ]
  );

  const envelopeAreaRow = fromCoreMetric(
    "envelopeAreaEstimate",
    "Envelope Area Estimate",
    envelopeArea,
    deterministic.traceability.envelopeAreaEstimate,
    [
      makeInput("footprintArea", String(input.footprintArea.value), input.footprintArea.unit),
      makeInput("floors", String(input.floors), null),
      makeInput(
        "floorToFloorHeight",
        String(input.floorToFloorHeight.value),
        input.floorToFloorHeight.unit
      ),
      makeInput("facadeAssumption", input.facadeAssumption, null)
    ]
  );

  const envelopeRatioRow: SummaryMetricRow = {
    key: "envelopeRatio",
    label: "Envelope Ratio",
    value: envelopeRatioValue,
    unit: "ratio",
    hasCaveat: true,
    traceability: {
      formula: "envelopeRatio = envelopeAreaEstimate / grossFloorArea",
      units: "ratio",
      assumptions: [
        "Uses deterministic envelope and floor-area outputs from the same active input snapshot.",
        "Intended as comparative concept-stage signal, not a code-compliance metric."
      ],
      caveat: "Derived indicator; sensitivity is high when floor area is small.",
      sourceInputs: [
        makeInput("envelopeAreaEstimate", String(envelopeArea.value), envelopeArea.unit),
        makeInput("grossFloorArea", String(grossFloorArea.value), grossFloorArea.unit)
      ]
    }
  };

  const daylightProxyRow: SummaryMetricRow = {
    key: "daylightProxy",
    label: "Daylight Proxy",
    value: daylightProxyValue,
    unit: "1/m",
    hasCaveat: true,
    traceability: {
      formula: "daylightProxy = envelopeAreaEstimate / grossVolume",
      units: "1/m",
      assumptions: [
        "Higher envelope-to-volume exposure can indicate stronger daylight potential for simple massing.",
        "Proxy is geometry-only and excludes orientation, shading, glazing ratio, and context obstructions."
      ],
      caveat: "Heuristic indicator only; not a daylight simulation output.",
      sourceInputs: [
        makeInput("envelopeAreaEstimate", String(envelopeArea.value), envelopeArea.unit),
        makeInput("grossVolume", String(grossVolume.value), grossVolume.unit)
      ]
    }
  };

  const embodiedRow = fromCoreMetric(
    "embodiedCarbonProxyEstimate",
    "Embodied Carbon Proxy",
    embodiedProxy,
    deterministic.traceability.embodiedCarbonProxyEstimate,
    [
      makeInput("footprintArea", String(input.footprintArea.value), input.footprintArea.unit),
      makeInput("floors", String(input.floors), null),
      makeInput("materialProxy", input.materialProxy, null)
    ]
  );

  return {
    kpis: [
      { key: "floorArea", label: "Floor Area", value: floorAreaRow.value, unit: floorAreaRow.unit },
      {
        key: "envelopeRatio",
        label: "Envelope Ratio",
        value: envelopeRatioRow.value,
        unit: envelopeRatioRow.unit
      },
      {
        key: "daylightProxy",
        label: "Daylight Proxy",
        value: daylightProxyRow.value,
        unit: daylightProxyRow.unit
      }
    ],
    groups: [
      {
        key: "geometry",
        label: "Geometry",
        metrics: [floorAreaRow, volumeRow]
      },
      {
        key: "envelope",
        label: "Envelope",
        metrics: [envelopeAreaRow, envelopeRatioRow]
      },
      {
        key: "daylight",
        label: "Daylight",
        metrics: [daylightProxyRow, embodiedRow]
      }
    ]
  };
};
