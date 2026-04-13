import { describe, expect, it } from "vitest";
import {
  completeAiBriefParse,
  createInitialInputFlowState,
  setMode,
  startAiBriefParse,
  updateDraft
} from "../../src/phase2/state/inputFlowState";

describe("phase 4 brief parsing flow", () => {
  it("tracks D-02/D-04 parse lifecycle without blocking normal draft edits", () => {
    const initial = createInitialInputFlowState();
    const aiMode = setMode(initial, "ai-brief");
    const edited = updateDraft(aiMode, { floors: 14 });

    const loading = startAiBriefParse(edited, {
      briefText: "14-story timber concept",
      requestedAtIso: "2026-04-13T19:40:00.000Z"
    });
    // D-02
    expect(loading.parseStatus).toBe("loading");
    // D-04
    expect(loading.draft.floors).toBe(14);

    const success = completeAiBriefParse(loading, {
      parsedPatch: {
        floors: 16
      },
      parsedAtIso: "2026-04-13T19:40:02.000Z"
    });

    // D-04
    expect(success.parseStatus).toBe("success");
    expect(success.lastParseAtIso).toBe("2026-04-13T19:40:02.000Z");
    expect(success.lastParseError).toBeNull();
  });

  it("honors D-07 user-edit-wins merge unless explicit overwrite is requested", () => {
    const initial = createInitialInputFlowState();
    const aiMode = setMode(initial, "ai-brief");

    const firstParse = completeAiBriefParse(
      startAiBriefParse(aiMode, {
        briefText: "initial parse",
        requestedAtIso: "2026-04-13T19:41:00.000Z"
      }),
      {
        parsedPatch: {
          floors: 9,
          footprintArea: { value: 1900, unit: "m2" }
        },
        parsedAtIso: "2026-04-13T19:41:01.000Z"
      }
    );

    const userEdited = updateDraft(firstParse, { floors: 15 });

    const secondParse = completeAiBriefParse(
      startAiBriefParse(userEdited, {
        briefText: "second parse",
        requestedAtIso: "2026-04-13T19:42:00.000Z"
      }),
      {
        parsedPatch: {
          floors: 8,
          footprintArea: { value: 2100, unit: "m2" }
        },
        parsedAtIso: "2026-04-13T19:42:01.000Z"
      }
    );

    // D-07
    expect(secondParse.draft.floors).toBe(15);
    expect(secondParse.draft.footprintArea.value).toBe(2100);

    const explicitOverwrite = completeAiBriefParse(
      startAiBriefParse(secondParse, {
        briefText: "third parse",
        requestedAtIso: "2026-04-13T19:43:00.000Z"
      }),
      {
        parsedPatch: {
          floors: 7
        },
        parsedAtIso: "2026-04-13T19:43:01.000Z",
        overwriteUserEdits: true
      }
    );

    // D-07
    expect(explicitOverwrite.draft.floors).toBe(7);
  });
});
