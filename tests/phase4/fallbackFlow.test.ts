import { describe, expect, it } from "vitest";
import {
  createInitialInputFlowState,
  failAiBriefParse,
  setMode,
  startAiBriefParse
} from "../../src/phase2/state/inputFlowState";

describe("phase 4 parse fallback behavior", () => {
  it("stores D-09/D-10 failure details and auto-switches to manual per D-11", () => {
    const initial = setMode(createInitialInputFlowState(), "ai-brief");
    const loading = startAiBriefParse(initial, {
      briefText: "12 floors, high-performance facade",
      requestedAtIso: "2026-04-13T19:45:00.000Z"
    });

    const failed = failAiBriefParse(loading, {
      failedAtIso: "2026-04-13T19:45:03.000Z",
      error: {
        code: "PARSE_TIMEOUT",
        message: "Timed out while parsing",
        detail: "request exceeded timeout threshold"
      }
    });

    // D-09, D-11
    expect(failed.currentMode).toBe("manual");
    expect(failed.parseStatus).toBe("error");
    // D-10
    expect(failed.aiBriefText).toBe("12 floors, high-performance facade");
    expect(failed.lastParseError?.code).toBe("PARSE_TIMEOUT");
    expect(failed.lastParseAtIso).toBe("2026-04-13T19:45:03.000Z");
  });

  it("requires explicit retry per D-12 (no automatic retry loop)", () => {
    const initial = setMode(createInitialInputFlowState(), "ai-brief");
    const loading = startAiBriefParse(initial, {
      briefText: "retry should be manual",
      requestedAtIso: "2026-04-13T19:46:00.000Z"
    });

    const failed = failAiBriefParse(loading, {
      failedAtIso: "2026-04-13T19:46:02.000Z",
      error: {
        code: "INVALID_RESPONSE",
        message: "Parser returned malformed payload"
      }
    });

    // D-12
    expect(failed.parseStatus).toBe("error");
    expect(failed.lastParseAtIso).toBe("2026-04-13T19:46:02.000Z");
    expect(failed.lastParseRequestedAtIso).toBe("2026-04-13T19:46:00.000Z");
  });
});
