import { describe, expect, it, vi } from "vitest";

const { anthropicParseMock } = vi.hoisted(() => ({
  anthropicParseMock: vi.fn().mockResolvedValue({
    status: "success" as const,
    parsedPatch: {}
  })
}));

vi.mock("../../src/phase4/ai/anthropicParseClient", () => ({
  createAnthropicParseClient: () => anthropicParseMock
}));

import { runtimeParseBriefService } from "../../src/phase4/ai/parseBriefService";

describe("phase 4 runtime parse backend wiring", () => {
  it("routes default parse service calls to Anthropic adapter (INPT-03)", async () => {
    await runtimeParseBriefService.parseBrief({
      briefText: "12-floor timber mid-rise"
    });

    expect(anthropicParseMock).toHaveBeenCalledTimes(1);
    expect(anthropicParseMock).toHaveBeenCalledWith({
      briefText: "12-floor timber mid-rise"
    });
  });
});
