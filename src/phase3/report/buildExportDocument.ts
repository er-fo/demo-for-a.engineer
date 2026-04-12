import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import type { SummaryModel } from "../summary/buildSummaryModel";
import {
  createEngineeringReportPayload,
  type EngineeringReportPayload
} from "./exportEngineeringReport";
import { renderEngineeringReportPdf } from "./pdfTemplate";

export interface ExportDocument {
  payload: EngineeringReportPayload;
  fileContent: Uint8Array;
}

export const APP_VERSION = "0.1.0";

export const buildExportDocument = (params: {
  input: CanonicalInput;
  summary: SummaryModel;
  nowIsoUtc?: string;
  appVersion?: string;
  snapshotDataUrl?: string | null;
}): ExportDocument => {
  const reportArgs: {
    input: CanonicalInput;
    summary: SummaryModel;
    appVersion: string;
    snapshotDataUrl: string | null;
    nowIsoUtc?: string;
  } = {
    input: params.input,
    summary: params.summary,
    appVersion: params.appVersion ?? APP_VERSION,
    snapshotDataUrl: params.snapshotDataUrl ?? null
  };

  if (params.nowIsoUtc) {
    reportArgs.nowIsoUtc = params.nowIsoUtc;
  }

  const payload = createEngineeringReportPayload(reportArgs);

  return {
    payload,
    fileContent: renderEngineeringReportPdf(payload)
  };
};
