import { describe, expect, it } from "vitest";
import { calculateDeterministicMetrics } from "../../src/core/metrics/calculateDeterministicMetrics";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import { buildSummaryModel } from "../../src/phase3/summary/buildSummaryModel";
import { captureCurrentView } from "../../src/phase3/viewer/captureCurrentView";
import { APP_VERSION, buildExportDocument } from "../../src/phase3/report/buildExportDocument";

describe("pdf assembly|file naming|footer metadata", () => {
  it("builds deterministic file naming and includes version footer", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      nowIsoUtc: "2026-04-12T19:45:00.000Z",
      snapshotDataUrl: "data:image/png;base64,snapshot"
    });

    expect(document.payload.fileName).toBe("mid-rise-residential-20260412T194500Z.pdf");
    expect(document.payload.appVersion).toBe(APP_VERSION);
    expect(document.fileContent).toContain(`footer=app-version:${APP_VERSION}`);
  });

  it("includes grouped metrics with compact traceability content", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      snapshotDataUrl: "data:image/png;base64,snapshot"
    });

    expect(document.payload.sections.length).toBeGreaterThan(0);
    expect(document.fileContent).toContain("formula=");
    expect(document.fileContent).toContain("inputs=");
    expect(document.fileContent).toContain("caveat=");
  });
});

describe("snapshot|export trigger", () => {
  it("captures exactly one current-view snapshot when available", () => {
    let calls = 0;
    const snapshot = captureCurrentView(() => {
      calls += 1;
      return "data:image/png;base64,once";
    });

    expect(snapshot).toBe("data:image/png;base64,once");
    expect(calls).toBe(1);
  });

  it("degrades gracefully when snapshot capture is unavailable", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      snapshotDataUrl: captureCurrentView(() => {
        throw new Error("capture failed");
      })
    });

    expect(document.payload.snapshotDataUrl).toBeNull();
    expect(document.fileContent).toContain("snapshot=missing");
  });
});
