import { useMemo, useState } from "react";
import type { ActiveInputSnapshot, InputDraft, InputMode } from "../contracts/inputFlow";
import { validateDraft } from "../input/validateDraft";
import {
  confirmReset,
  createInitialInputFlowState,
  requestReset,
  setMode,
  updateDraft
} from "../state/inputFlowState";

interface InputWorkspaceProps {
  onGenerate: (snapshot: ActiveInputSnapshot) => void;
}

const RESET_CONFIRMATION_COPY =
  "Reset all current values and start over? This cannot be undone.";

const toNumber = (value: string): number => Number(value);

export const InputWorkspace = ({ onGenerate }: InputWorkspaceProps) => {
  const [state, setState] = useState(createInitialInputFlowState);
  const validation = useMemo(() => validateDraft(state.draft), [state.draft]);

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

      <form>
        <label>
          Floors
          <input
            type="number"
            value={state.draft.floors}
            onChange={(event) => onFieldChange("floors", toNumber(event.target.value))}
          />
        </label>
        <label>
          Footprint Area (m2)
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
