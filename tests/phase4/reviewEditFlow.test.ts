// @vitest-environment jsdom
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputWorkspace } from "../../src/phase2/components/InputWorkspace";
import type { ParseBriefResult } from "../../src/phase4/ai/parseBriefService";

afterEach(() => {
  cleanup();
});

const renderWorkspace = (parseImpl?: () => Promise<ParseBriefResult>) => {
  const onGenerate = vi.fn();
  const onParseBrief = vi.fn(parseImpl ?? (() => Promise.resolve({ status: "success", parsedPatch: {} })));
  const Workspace = InputWorkspace as unknown as (props: {
    onGenerate: typeof onGenerate;
    onParseBrief: typeof onParseBrief;
  }) => React.ReactElement;

  render(React.createElement(Workspace, { onGenerate, onParseBrief }));
  return { onGenerate, onParseBrief };
};

describe("phase 4 AI brief review/edit workspace flow", () => {
  it("D-01 exposes AI Brief mode for selection", async () => {
    renderWorkspace();
    expect(screen.getByRole("button", { name: "AI Brief" })).toBeTruthy();
  });

  it("D-02/D-04 starts parse on blur and shows inline parse status + timestamp", async () => {
    let resolveParse: ((result: ParseBriefResult) => void) | null = null;
    const { onParseBrief } = renderWorkspace(() =>
      new Promise((resolve) => {
        resolveParse = resolve;
      })
    );

    await userEvent.click(screen.getByRole("button", { name: "AI Brief" }));
    const briefInput = screen.getByLabelText("Project Brief");
    await userEvent.type(briefInput, "13-floor timber apartment");
    fireEvent.blur(briefInput);
    expect(screen.getByText("Parsing brief…")).toBeTruthy();

    resolveParse?.({
      status: "success",
      parsedPatch: { floors: 13 }
    });

    await waitFor(() => {
      expect(onParseBrief).toHaveBeenCalledTimes(1);
      expect(screen.getByText(/Last parsed:/)).toBeTruthy();
    });
  });

  it("D-05/D-07 keeps user-edited values over later parse results and shows source badges", async () => {
    const parseQueue: ParseBriefResult[] = [
      {
        status: "success",
        parsedPatch: { floors: 9, footprintArea: { value: 1800, unit: "m2" } }
      },
      {
        status: "success",
        parsedPatch: { floors: 6, footprintArea: { value: 2200, unit: "m2" } }
      }
    ];

    renderWorkspace(() => Promise.resolve(parseQueue.shift() ?? { status: "success", parsedPatch: {} }));

    await userEvent.click(screen.getByRole("button", { name: "AI Brief" }));
    const briefInput = screen.getByLabelText("Project Brief");
    await userEvent.type(briefInput, "initial brief");
    fireEvent.blur(briefInput);

    await waitFor(() => {
      expect(screen.getByDisplayValue("9")).toBeTruthy();
      expect(screen.getAllByText("AI parsed").length).toBeGreaterThan(0);
    });

    const floorsInput = screen.getByDisplayValue("9");
    await userEvent.clear(floorsInput);
    await userEvent.type(floorsInput, "15");
    expect(screen.getByText("User edited")).toBeTruthy();

    await userEvent.clear(briefInput);
    await userEvent.type(briefInput, "second brief");
    fireEvent.blur(briefInput);

    await waitFor(() => {
      expect(screen.getByDisplayValue("15")).toBeTruthy();
      expect(screen.getByDisplayValue("2200")).toBeTruthy();
    });
  });

  it("D-09/D-10/D-11/D-12 shows non-blocking error, keeps brief/details, and exposes manual retry", async () => {
    renderWorkspace(() =>
      Promise.resolve({
        status: "error",
        error: {
          code: "PARSE_TIMEOUT",
          message: "Timed out while parsing",
          detail: "request exceeded timeout threshold"
        }
      })
    );

    await userEvent.click(screen.getByRole("button", { name: "AI Brief" }));
    const briefInput = screen.getByLabelText("Project Brief");
    await userEvent.type(briefInput, "failing brief");
    fireEvent.blur(briefInput);

    await waitFor(() => {
      expect(screen.getByText(/We couldn’t parse this brief right now\./)).toBeTruthy();
      expect(
        screen.getByText((content) => content.includes("PARSE_TIMEOUT"))
      ).toBeTruthy();
      expect(screen.getByRole("button", { name: "Manual" }).getAttribute("aria-pressed")).toBe("true");
      expect(screen.getByDisplayValue("failing brief")).toBeTruthy();
      expect(screen.getByRole("button", { name: "Parse Brief" })).toBeTruthy();
    });
  });
});
