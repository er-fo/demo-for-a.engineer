import type { EngineeringReportPayload } from "./exportEngineeringReport";

const buildTraceabilityBlock = (metric: EngineeringReportPayload["sections"][number]["metrics"][number]) => {
  const inputs = metric.traceability.sourceInputs
    .map((source) => `${source.field}: ${source.value}${source.unit ? ` ${source.unit}` : ""}`)
    .join("; ");

  return `formula=${metric.traceability.formula} | inputs=${inputs} | caveat=${metric.traceability.caveat}`;
};

export const renderEngineeringReportText = (payload: EngineeringReportPayload): string => {
  const keyInputs = payload.keyInputs.map((item) => `${item.label}: ${item.value}`).join("\n");

  const kpis = payload.kpis.map((kpi) => `${kpi.label}: ${kpi.value} ${kpi.unit}`).join("\n");

  const sections = payload.sections
    .map((section) => {
      const metrics = section.metrics
        .map(
          (metric) =>
            `${metric.label}: ${metric.value} ${metric.unit}\n  ${buildTraceabilityBlock(metric)}`
        )
        .join("\n");
      return `${section.title}\n${metrics}`;
    })
    .join("\n\n");

  const snapshotLine = payload.snapshotDataUrl ? "snapshot=included" : "snapshot=missing";

  return [
    "ENGINEERING SUMMARY REPORT",
    `scenario=${payload.scenarioId}`,
    `generatedAt=${payload.generatedAtUtc}`,
    snapshotLine,
    "",
    "KEY INPUTS",
    keyInputs,
    "",
    "KPIS",
    kpis,
    "",
    "SECTIONS",
    sections,
    "",
    `footer=app-version:${payload.appVersion}`
  ].join("\n");
};
