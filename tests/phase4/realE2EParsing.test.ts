import { describe, expect, it } from "vitest";
import { canonicalInputSchema } from "../../src/core/schema/canonicalInputSchema";
import { createAnthropicParseClient } from "../../src/phase4/ai/anthropicParseClient";
import {
  ANTHROPIC_MODEL,
  ANTHROPIC_PARSE_PARAMS
} from "../../src/phase4/ai/modelConfig";

const API_KEY = process.env.ANTHROPIC_API_KEY;
const describeIfCreds = API_KEY ? describe : describe.skip;

describe("phase 4 real Anthropic parsing e2e", () => {
  if (!API_KEY) {
    it("skips when ANTHROPIC_API_KEY is missing (D-14)", () => {
      console.info(
        "Skipping live Anthropic parsing test: ANTHROPIC_API_KEY is not set."
      );
      expect(API_KEY).toBeUndefined();
    });
  }
});

describeIfCreds("phase 4 real Anthropic parsing e2e (live)", () => {
  it("uses pinned Claude Sonnet 4.6 model + params and returns canonical fields (D-16)", async () => {
    expect(ANTHROPIC_MODEL).toBe("claude-sonnet-4-6");
    expect(ANTHROPIC_PARSE_PARAMS.temperature).toBeTypeOf("number");
    expect(ANTHROPIC_PARSE_PARAMS.maxTokens).toBeGreaterThan(0);

    const parseBrief = createAnthropicParseClient({
      apiKey: API_KEY
    });

    const result = await parseBrief({
      briefText:
        "Design a 12-floor mid-rise residential tower with 2400 m2 footprint, 3.2 m floor-to-floor height, high-performance facade, timber structure."
    });

    expect(result.status).toBe("success");
    if (result.status === "success") {
      expect(() =>
        canonicalInputSchema.parse({
          scenario: "mid-rise residential",
          facadeAssumption: "standard",
          materialProxy: "concrete",
          ...result.parsedPatch
        })
      ).not.toThrow();
    }
  });
});
