import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import type { SummaryModel, SummaryMetricRow } from "../summary/buildSummaryModel";

export interface ReportMetricEntry {
  label: string;
  value: number;
  unit: string;
  traceability: {
    formula: string;
    caveat: string;
    sourceInputs: Array<{
      field: string;
      value: string;
      unit: string | null;
    }>;
  };
}

export interface ReportSection {
  title: string;
  metrics: ReportMetricEntry[];
}

export interface EngineeringReportPayload {
  fileName: string;
  generatedAtUtc: string;
  appVersion: string;
  scenarioId: string;
  keyInputs: Array<{ label: string; value: string }>;
  kpis: SummaryModel["kpis"];
  sections: ReportSection[];
  snapshotDataUrl: string | null;
}

const toUtcFileTimestamp = (iso: string): string => {
  return iso.replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
};

const sanitizeScenario = (scenario: string): string => {
  return scenario.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
};

const formatKeyInputs = (input: CanonicalInput): EngineeringReportPayload["keyInputs"] => {
  return [
    { label: "Scenario", value: input.scenario },
    { label: "Floors", value: String(input.floors) },
    { label: "Footprint Area", value: `${input.footprintArea.value} ${input.footprintArea.unit}` },
    {
      label: "Floor-to-floor Height",
      value: `${input.floorToFloorHeight.value} ${input.floorToFloorHeight.unit}`
    },
    { label: "Facade Assumption", value: input.facadeAssumption },
    { label: "Material Proxy", value: input.materialProxy }
  ];
};

const toReportMetric = (metric: SummaryMetricRow): ReportMetricEntry => ({
  label: metric.label,
  value: metric.value,
  unit: metric.unit,
  traceability: {
    formula: metric.traceability.formula,
    caveat: metric.traceability.caveat,
    sourceInputs: metric.traceability.sourceInputs
  }
});

export const createEngineeringReportPayload = (params: {
  input: CanonicalInput;
  summary: SummaryModel;
  appVersion: string;
  nowIsoUtc?: string;
  snapshotDataUrl?: string | null;
}): EngineeringReportPayload => {
  const generatedAtUtc = params.nowIsoUtc ?? new Date().toISOString();
  const scenarioId = sanitizeScenario(params.input.scenario);
  const fileName = `${scenarioId}-${toUtcFileTimestamp(generatedAtUtc)}.pdf`;

  return {
    fileName,
    generatedAtUtc,
    appVersion: params.appVersion,
    scenarioId,
    keyInputs: formatKeyInputs(params.input),
    kpis: params.summary.kpis,
    sections: params.summary.groups.map((group) => ({
      title: group.label,
      metrics: group.metrics.map((metric) => toReportMetric(metric))
    })),
    snapshotDataUrl: params.snapshotDataUrl ?? null
  };
};
