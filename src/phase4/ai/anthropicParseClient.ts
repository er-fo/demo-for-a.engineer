import Anthropic from "@anthropic-ai/sdk";
import type { InputDraft } from "../../phase2/contracts/inputFlow";
import type { ParseBrief, ParseBriefResult } from "./parseBriefService";
import {
  ANTHROPIC_MODEL,
  ANTHROPIC_PARSE_PARAMS,
  ANTHROPIC_PARSE_SYSTEM_PROMPT
} from "./modelConfig";

interface CreateAnthropicParseClientOptions {
  apiKey?: string;
  anthropic?: Anthropic;
}

const extractText = (content: Anthropic.Messages.Message["content"]): string =>
  content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();

const extractJsonObject = (rawText: string): Record<string, unknown> | null => {
  const fenced = rawText.match(/```json\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1] ?? rawText;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");

  if (start === -1 || end === -1 || end < start) {
    return null;
  }

  try {
    return JSON.parse(candidate.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
};

const asNumber = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

const asEnum = <T extends string>(value: unknown, allowed: readonly T[]): T | undefined =>
  typeof value === "string" && allowed.includes(value as T) ? (value as T) : undefined;

const normalizeParsedPatch = (payload: Record<string, unknown>): Partial<InputDraft> => {
  const result: Partial<InputDraft> = {};

  const scenario = asEnum(payload.scenario, ["mid-rise residential"]);
  if (scenario) {
    result.scenario = scenario;
  }

  const floors = asNumber(payload.floors);
  if (floors !== undefined) {
    result.floors = Math.round(floors);
  }

  const footprint = payload.footprintArea;
  if (typeof footprint === "object" && footprint) {
    const footprintValue = asNumber((footprint as Record<string, unknown>).value);
    if (footprintValue !== undefined) {
      result.footprintArea = {
        value: footprintValue,
        unit: "m2"
      };
    }
  }

  const floorHeight = payload.floorToFloorHeight;
  if (typeof floorHeight === "object" && floorHeight) {
    const heightValue = asNumber((floorHeight as Record<string, unknown>).value);
    if (heightValue !== undefined) {
      result.floorToFloorHeight = {
        value: heightValue,
        unit: "m"
      };
    }
  }

  const facade = asEnum(payload.facadeAssumption, ["standard", "high-performance"]);
  if (facade) {
    result.facadeAssumption = facade;
  }

  const material = asEnum(payload.materialProxy, ["concrete", "timber"]);
  if (material) {
    result.materialProxy = material;
  }

  return result;
};

const parseError = (code: string, message: string, detail?: string): ParseBriefResult => ({
  status: "error",
  error: {
    code,
    message,
    detail
  }
});

export const createAnthropicParseClient = (
  options: CreateAnthropicParseClientOptions = {}
): ParseBrief => {
  const apiKey = options.apiKey ?? process.env.ANTHROPIC_API_KEY;
  const anthropic =
    options.anthropic ??
    (apiKey
      ? new Anthropic({
          apiKey
        })
      : null);

  return async ({ briefText }) => {
    if (!anthropic) {
      return parseError(
        "PARSE_UNAVAILABLE",
        "Anthropic parsing is unavailable because ANTHROPIC_API_KEY is not set."
      );
    }

    try {
      const response = await anthropic.messages.create({
        model: ANTHROPIC_MODEL,
        max_tokens: ANTHROPIC_PARSE_PARAMS.maxTokens,
        temperature: ANTHROPIC_PARSE_PARAMS.temperature,
        top_p: ANTHROPIC_PARSE_PARAMS.topP,
        system: ANTHROPIC_PARSE_SYSTEM_PROMPT,
        messages: [{ role: "user", content: briefText }]
      });
      const responseText = extractText(response.content);
      const jsonPayload = extractJsonObject(responseText);

      if (!jsonPayload) {
        return parseError(
          "PARSE_INVALID_RESPONSE",
          "Anthropic response did not contain a valid JSON object."
        );
      }

      const parsedPatch = normalizeParsedPatch(jsonPayload);
      return {
        status: "success",
        parsedPatch,
        diagnostics: {
          model: ANTHROPIC_MODEL
        }
      };
    } catch (error) {
      const detail =
        error instanceof Error ? error.message : "Unexpected Anthropic parsing error";
      return parseError("PARSE_UPSTREAM_ERROR", "Anthropic parsing request failed.", detail);
    }
  };
};
