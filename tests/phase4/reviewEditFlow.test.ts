// @vitest-environment jsdom
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputWorkspace } from "../../src/phase2/components/InputWorkspace";
import type { ParseBriefResult } from "../../src/phase4/ai/parseBriefService";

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
    expect(screen.getByRole("button", { name: "AI Brief" })).toBeInTheDocument();
  });

  it("D-02/D-04 starts parse on blur and shows inline parse status + timestamp", async () => {
    const parseAt = "2026-04-13T20:00:00.000Z";
    const { onParseBrief } = renderWorkspace(() =>
      Promise.resolve({
        status: "success",
        parsedPatch: { floors: 13 }
      })
    );

    await userEvent.click(screen.getByRole("button", { name: "AI Brief" }));
    const briefInput = screen.getByLabelText("Project Brief");
    await userEvent.type(briefInput, "13-floor timber apartment");
    vi.setSystemTime(new Date(parseAt));
    fireEvent.blur(briefInput);

    await waitFor(() => {
      expect(onParseBrief).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Parsing brief…")).toBeInTheDocument();
      expect(screen.getByText(/Last parsed:/)).toBeInTheDocument();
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
      expect(screen.getByDisplayValue("9")).toBeInTheDocument();
      expect(screen.getByText("AI parsed")).toBeInTheDocument();
    });

    const floorsInput = screen.getByLabelText("Floors");
    await userEvent.clear(floorsInput);
    await userEvent.type(floorsInput, "15");
    expect(screen.getByText("User edited")).toBeInTheDocument();

    await userEvent.clear(briefInput);
    await userEvent.type(briefInput, "second brief");
    fireEvent.blur(briefInput);

    await waitFor(() => {
      expect(screen.getByDisplayValue("15")).toBeInTheDocument();
      expect(screen.getByDisplayValue("2200")).toBeInTheDocument();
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
      expect(screen.getByText("We couldn’t parse this brief right now.")).toBeInTheDocument();
      expect(screen.getByText("PARSE_TIMEOUT")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Manual" })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByDisplayValue("failing brief")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Parse Brief" })).toBeInTheDocument();
    });
  });
});
