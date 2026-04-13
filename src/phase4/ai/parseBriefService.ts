import type { InputDraft } from "../../phase2/contracts/inputFlow";
import type { ParseErrorDetail } from "./types";
import { createAnthropicParseClient } from "./anthropicParseClient";

export interface ParseBriefRequest {
  briefText: string;
}

export interface ParseBriefDiagnostics {
  model?: string;
  confidence?: "low" | "medium" | "high";
  notes?: string;
}

export type ParseBriefResult =
  | {
      status: "success";
      parsedPatch: Partial<InputDraft>;
      diagnostics?: ParseBriefDiagnostics;
    }
  | {
      status: "error";
      error: ParseErrorDetail;
      diagnostics?: ParseBriefDiagnostics;
    };

export type ParseBrief = (
  request: ParseBriefRequest
) => Promise<ParseBriefResult>;

export interface ParseBriefService {
  parseBrief: ParseBrief;
}

export const createParseBriefService = (
  parseBrief: ParseBrief
): ParseBriefService => ({
  parseBrief
});

export const runtimeParseBriefService = createParseBriefService(
  createAnthropicParseClient()
);
