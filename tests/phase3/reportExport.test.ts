import { describe, expect, it } from "vitest";
import { calculateDeterministicMetrics } from "../../src/core/metrics/calculateDeterministicMetrics";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import { buildSummaryModel } from "../../src/phase3/summary/buildSummaryModel";
import { captureCurrentView } from "../../src/phase3/viewer/captureCurrentView";
import { APP_VERSION, buildExportDocument } from "../../src/phase3/report/buildExportDocument";

const decodePdf = (bytes: Uint8Array): string => {
  return new TextDecoder().decode(bytes);
};

const VALID_SNAPSHOT_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEBUQEBAVFRUVFRUVFRUVFRUVFRUVFRUWFhUVFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGhAQGzIlICYtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAAEAAgMBIgACEQEDEQH/xAAXAAEBAQEAAAAAAAAAAAAAAAABAgAD/8QAFhEBAQEAAAAAAAAAAAAAAAAAAQAC/9oADAMBAAIQAxAAAAGhA//EABYQAQEBAAAAAAAAAAAAAAAAAAABEf/aAAgBAQABBQJX/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oACAEDAQE/ATf/xAAVEQEBAAAAAAAAAAAAAAAAAAABEP/aAAgBAgEBPwEn/8QAGhABAQEAAgMAAAAAAAAAAAAAAQARITFBcf/aAAgBAQAGPwKx8yQh3//EABsQAQACAQUAAAAAAAAAAAAAAAEAESExQVFh/9oACAEBAAE/IdA4h0rSxmq7JIrnMoWf/9oADAMBAAIAAwAAABAf/wD/xAAXEQEAAwAAAAAAAAAAAAAAAAABABEh/9oACAEDAQE/EA7/xAAXEQADAQAAAAAAAAAAAAAAAAAAAREh/9oACAECAQE/EK0//8QAHBABAAICAwEAAAAAAAAAAAAAAREhMUFRYXGB/9oACAEBAAE/EEhW4SDo1S2qyWQ0V7xW+0pM4JwQwP/Z";

describe("pdf assembly|file naming|footer metadata", () => {
  it("builds deterministic file naming and includes version footer in PDF bytes", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      nowIsoUtc: "2026-04-12T19:45:00.000Z",
      snapshotDataUrl: VALID_SNAPSHOT_DATA_URL
    });

    const pdfText = decodePdf(document.fileContent);

    expect(document.payload.fileName).toBe("mid-rise-residential-20260412T194500Z.pdf");
    expect(document.payload.appVersion).toBe(APP_VERSION);
    expect(pdfText.startsWith("%PDF-")).toBe(true);
    expect(pdfText).toContain(`footer=app-version:${APP_VERSION}`);
  });

  it("includes grouped metrics with compact traceability content in PDF", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      snapshotDataUrl: VALID_SNAPSHOT_DATA_URL
    });

    const pdfText = decodePdf(document.fileContent);

    expect(document.payload.sections.length).toBeGreaterThan(0);
    expect(pdfText).toContain("formula=");
    expect(pdfText).toContain("inputs=");
    expect(pdfText).toContain("caveat=");
  });

  it("embeds exactly one snapshot block when snapshot data exists", () => {
    const input = createMidRiseSampleInput();
    const deterministic = calculateDeterministicMetrics(input);
    const summary = buildSummaryModel(input, deterministic);

    const document = buildExportDocument({
      input,
      summary,
      snapshotDataUrl: VALID_SNAPSHOT_DATA_URL
    });

    const pdfText = decodePdf(document.fileContent);
    const blocks = (pdfText.match(/SNAPSHOT_BLOCK_ID:1/g) ?? []).length;

    expect(blocks).toBe(1);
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

    const pdfText = decodePdf(document.fileContent);

    expect(document.payload.snapshotDataUrl).toBeNull();
    expect(pdfText.startsWith("%PDF-")).toBe(true);
    expect(pdfText.includes("SNAPSHOT_BLOCK_ID:1")).toBe(false);
  });
});
