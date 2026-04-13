import { afterEach, describe, expect, it, vi } from "vitest";
import type { ParseBriefResult } from "../../src/phase4/ai/parseBriefService";

import { runtimeParseBriefService } from "../../src/phase4/ai/parseBriefService";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("phase 4 runtime parse backend wiring", () => {
  it("routes default parse service calls to backend parse endpoint (INPT-03)", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () =>
        ({
          status: "success",
          parsedPatch: {}
        }) satisfies ParseBriefResult
    });
    vi.stubGlobal("fetch", fetchMock);

    await runtimeParseBriefService.parseBrief({
      briefText: "12-floor timber mid-rise"
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/parse-brief", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        briefText: "12-floor timber mid-rise"
      })
    });
  });

  it("falls back to parse error when backend request throws", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("network down"));
    vi.stubGlobal("fetch", fetchMock);

    const result = await runtimeParseBriefService.parseBrief({
      briefText: "12-floor timber mid-rise"
    });

    expect(result).toEqual({
      status: "error",
      error: {
        code: "PARSE_UPSTREAM_ERROR",
        message: "Parsing service request failed.",
        detail: "network down"
      }
    });
  });
});
