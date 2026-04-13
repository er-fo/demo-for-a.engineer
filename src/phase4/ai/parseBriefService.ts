import type { InputDraft } from "../../phase2/contracts/inputFlow";
import type { ParseErrorDetail } from "./types";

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

interface CreateBackendParseClientOptions {
  endpoint?: string;
  fetchImpl?: typeof fetch;
}

const DEFAULT_PARSE_ENDPOINT = "/api/parse-brief";

const parseError = (
  code: string,
  message: string,
  detail?: string
): ParseBriefResult => ({
  status: "error",
  error: {
    code,
    message,
    ...(detail ? { detail } : {})
  }
});

const isParseBriefResult = (value: unknown): value is ParseBriefResult => {
  if (!value || typeof value !== "object") {
    return false;
  }
  const status = (value as { status?: unknown }).status;
  return status === "success" || status === "error";
};

export const createBackendParseClient = (
  options: CreateBackendParseClientOptions = {}
): ParseBrief => {
  const endpoint = options.endpoint ?? DEFAULT_PARSE_ENDPOINT;

  return async ({ briefText }) => {
    const fetchImpl = options.fetchImpl ?? fetch;
    try {
      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          briefText
        })
      });
      const payload = (await response.json()) as unknown;

      if (!response.ok) {
        if (isParseBriefResult(payload) && payload.status === "error") {
          return payload;
        }
        return parseError(
          "PARSE_UPSTREAM_ERROR",
          "Parsing service request failed.",
          `HTTP ${response.status}`
        );
      }

      if (!isParseBriefResult(payload)) {
        return parseError(
          "PARSE_INVALID_RESPONSE",
          "Parsing service returned an invalid response payload."
        );
      }

      return payload;
    } catch (error) {
      return parseError(
        "PARSE_UPSTREAM_ERROR",
        "Parsing service request failed.",
        error instanceof Error ? error.message : "Unexpected backend parsing error"
      );
    }
  };
};

export const createParseBriefService = (
  parseBrief: ParseBrief
): ParseBriefService => ({
  parseBrief
});

export const runtimeParseBriefService = createParseBriefService(
  createBackendParseClient()
);
