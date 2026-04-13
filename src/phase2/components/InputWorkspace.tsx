import { useMemo, useState } from "react";
import type { ActiveInputSnapshot, InputDraft, InputMode } from "../contracts/inputFlow";
import { validateDraft } from "../input/validateDraft";
import {
  completeAiBriefParse,
  confirmReset,
  createInitialInputFlowState,
  failAiBriefParse,
  requestReset,
  setMode,
  startAiBriefParse,
  updateDraft
} from "../state/inputFlowState";
import type { ParseBrief } from "../../phase4/ai/parseBriefService";
import type { ParseErrorDetail } from "../../phase4/ai/types";

interface InputWorkspaceProps {
  onGenerate: (snapshot: ActiveInputSnapshot) => void;
  onParseBrief?: ParseBrief;
}

const RESET_CONFIRMATION_COPY =
  "Reset all current values and start over? This cannot be undone.";

const toNumber = (value: string): number => Number(value);

export const InputWorkspace = ({ onGenerate, onParseBrief }: InputWorkspaceProps) => {
  const [state, setState] = useState(createInitialInputFlowState);
  const validation = useMemo(() => validateDraft(state.draft), [state.draft]);
  const defaultParseBrief: ParseBrief = async () => ({
    status: "error",
    error: {
      code: "PARSE_UNAVAILABLE",
      message: "AI parsing is not configured for this build."
    }
  });
  const parseBrief = onParseBrief ?? defaultParseBrief;

  const resolveParseError = (error: unknown): ParseErrorDetail => {
    if (error instanceof Error) {
      return {
        code: "PARSE_EXCEPTION",
        message: error.message
      };
    }

    return {
      code: "PARSE_EXCEPTION",
      message: "Unexpected parse error"
    };
  };

  const applyMode = (mode: InputMode) => {
    setState((current) => setMode(current, mode));
  };

  const onFieldChange = <K extends keyof InputDraft>(
    field: K,
    value: InputDraft[K]
  ): void => {
    setState((current) => updateDraft(current, { [field]: value }));
  };

  const onReset = () => {
    setState((current) => {
      const pending = requestReset(current);
      const confirmed = window.confirm(`Reset Inputs: ${RESET_CONFIRMATION_COPY}`);
      return confirmReset(pending, confirmed);
    });
  };

  const onGenerateClick = () => {
    if (!validation.canGenerate) {
      return;
    }

    onGenerate({
      input: validation.parsed,
      sourceMode: state.currentMode,
      updatedAtIso: new Date().toISOString()
    });
  };

  const runParse = async (briefText: string) => {
    if (state.parseStatus === "loading" || briefText.trim().length === 0) {
      return;
    }

    const requestedAtIso = new Date().toISOString();
    setState((current) =>
      startAiBriefParse(current, {
        briefText,
        requestedAtIso
      })
    );

    try {
      const result = await parseBrief({
        briefText
      });
      const parsedAtIso = new Date().toISOString();

      if (result.status === "success") {
        setState((current) =>
          completeAiBriefParse(current, {
            parsedPatch: result.parsedPatch,
            parsedAtIso
          })
        );
        return;
      }

      setState((current) =>
        failAiBriefParse(current, {
          failedAtIso: parsedAtIso,
          error: result.error
        })
      );
    } catch (error) {
      setState((current) =>
        failAiBriefParse(current, {
          failedAtIso: new Date().toISOString(),
          error: resolveParseError(error)
        })
      );
    }
  };

  const sourceBadge = (field: keyof InputDraft) => {
    const source = state.draftFieldSources[field];
    if (source === "ai") {
      return <small>AI parsed</small>;
    }
    if (source === "user") {
      return <small>User edited</small>;
    }
    return null;
  };

  return (
    <section>
      <h2>Structured Input Workspace</h2>
      <p>Start with sample values or enter project inputs manually.</p>

      <div>
        <button
          type="button"
          aria-pressed={state.currentMode === "sample"}
          onClick={() => applyMode("sample")}
        >
          Sample
        </button>
        <button
          type="button"
          aria-pressed={state.currentMode === "manual"}
          onClick={() => applyMode("manual")}
        >
          Manual
        </button>
        <button
          type="button"
          aria-pressed={state.currentMode === "ai-brief"}
          onClick={() => applyMode("ai-brief")}
        >
          AI Brief
        </button>
      </div>

      <article
        className={state.currentMode === "sample" ? "selected sample-card" : "sample-card"}
      >
        <h3>{state.selectedScenario}</h3>
        <p>Prefilled values are editable before generation.</p>
        <button type="button" onClick={() => applyMode("sample")}>
          Quick Start Sample
        </button>
      </article>

      <section>
        <label>
          Project Brief
          <textarea
            value={state.aiBriefText}
            onChange={(event) =>
              setState((current) => ({
                ...current,
                aiBriefText: event.target.value
              }))
            }
            onBlur={() => {
              if (state.currentMode === "ai-brief" && state.parseStatus !== "error") {
                void runParse(state.aiBriefText);
              }
            }}
          />
        </label>

        <button
          type="button"
          disabled={state.parseStatus === "loading"}
          onClick={() => void runParse(state.aiBriefText)}
        >
          Parse Brief
        </button>

        {state.parseStatus === "loading" ? <p>Parsing brief…</p> : null}
        {state.lastParseAtIso ? <p>Last parsed: {state.lastParseAtIso}</p> : null}
        {state.parseStatus === "error" && state.lastParseError ? (
          <p>
            We couldn’t parse this brief right now. [{state.lastParseError.code}]{" "}
            {state.lastParseError.message}
            {state.lastParseError.detail ? ` (${state.lastParseError.detail})` : ""}
          </p>
        ) : null}
      </section>

      <form>
        <label>
          Floors
          {sourceBadge("floors")}
          <input
            type="number"
            value={state.draft.floors}
            onChange={(event) => onFieldChange("floors", toNumber(event.target.value))}
          />
        </label>
        <label>
          Footprint Area (m2)
          {sourceBadge("footprintArea")}
          <input
            type="number"
            value={state.draft.footprintArea.value}
            onChange={(event) =>
              onFieldChange("footprintArea", {
                ...state.draft.footprintArea,
                value: toNumber(event.target.value)
              })
            }
          />
        </label>
        <label>
          Floor-to-floor Height (m)
          {sourceBadge("floorToFloorHeight")}
          <input
            type="number"
            value={state.draft.floorToFloorHeight.value}
            onChange={(event) =>
              onFieldChange("floorToFloorHeight", {
                ...state.draft.floorToFloorHeight,
                value: toNumber(event.target.value)
              })
            }
          />
        </label>
      </form>

      {!validation.canGenerate ? (
        <p>We couldn’t generate massing because some inputs are invalid. Fix highlighted fields and try again.</p>
      ) : null}

      <button type="button" onClick={onReset}>
        Reset Inputs
      </button>

      <button type="button" disabled={!validation.canGenerate} onClick={onGenerateClick}>
        Generate Massing
      </button>
    </section>
  );
};
