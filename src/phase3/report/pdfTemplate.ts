import type { EngineeringReportPayload } from "./exportEngineeringReport";
import { jsPDF } from "jspdf";

const buildTraceabilityBlock = (metric: EngineeringReportPayload["sections"][number]["metrics"][number]) => {
  const inputs = metric.traceability.sourceInputs
    .map((source) => `${source.field}: ${source.value}${source.unit ? ` ${source.unit}` : ""}`)
    .join("; ");

  return `formula=${metric.traceability.formula} | inputs=${inputs} | caveat=${metric.traceability.caveat}`;
};

const writeLine = (doc: jsPDF, text: string, x: number, y: number): number => {
  const lines = doc.splitTextToSize(text, 500) as string[];
  doc.text(lines, x, y);
  return y + lines.length * 14;
};

const detectImageFormat = (dataUrl: string): "PNG" | "JPEG" => {
  const normalized = dataUrl.toLowerCase();
  if (normalized.startsWith("data:image/jpeg") || normalized.startsWith("data:image/jpg")) {
    return "JPEG";
  }
  return "PNG";
};

const addFooter = (doc: jsPDF, payload: EngineeringReportPayload): void => {
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(10);
  doc.text(`footer=app-version:${payload.appVersion}`, 40, pageHeight - 24);
};

export const renderEngineeringReportPdf = (payload: EngineeringReportPayload): Uint8Array => {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: false });

  const marginX = 40;
  let cursorY = 46;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  cursorY = writeLine(doc, "ENGINEERING SUMMARY REPORT", marginX, cursorY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  cursorY = writeLine(doc, `scenario=${payload.scenarioId}`, marginX, cursorY + 4);
  cursorY = writeLine(doc, `generatedAt=${payload.generatedAtUtc}`, marginX, cursorY + 2);

  if (payload.snapshotDataUrl) {
    cursorY = writeLine(doc, "SNAPSHOT_BLOCK_ID:1", marginX, cursorY + 4);
    doc.addImage(
      payload.snapshotDataUrl,
      detectImageFormat(payload.snapshotDataUrl),
      marginX,
      cursorY + 4,
      260,
      140
    );
    cursorY += 154;
  }

  cursorY = writeLine(doc, "KEY INPUTS", marginX, cursorY + 8);
  for (const item of payload.keyInputs) {
    cursorY = writeLine(doc, `${item.label}: ${item.value}`, marginX, cursorY + 2);
  }

  cursorY = writeLine(doc, "KPIS", marginX, cursorY + 8);
  for (const kpi of payload.kpis) {
    cursorY = writeLine(doc, `${kpi.label}: ${kpi.value} ${kpi.unit}`, marginX, cursorY + 2);
  }

  cursorY = writeLine(doc, "SECTIONS", marginX, cursorY + 8);
  for (const section of payload.sections) {
    if (cursorY > 720) {
      addFooter(doc, payload);
      doc.addPage();
      cursorY = 46;
    }

    cursorY = writeLine(doc, section.title, marginX, cursorY + 4);
    for (const metric of section.metrics) {
      cursorY = writeLine(doc, `${metric.label}: ${metric.value} ${metric.unit}`, marginX + 8, cursorY + 2);
      cursorY = writeLine(doc, buildTraceabilityBlock(metric), marginX + 14, cursorY + 2);
    }
  }

  addFooter(doc, payload);

  return new Uint8Array(doc.output("arraybuffer"));
};
