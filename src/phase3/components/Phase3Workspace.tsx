import { useMemo } from "react";
import { calculateDeterministicMetrics } from "../../core/metrics/calculateDeterministicMetrics";
import type { ActiveInputSnapshot } from "../../phase2/contracts/inputFlow";
import { MassingPreview } from "../../phase2/components/MassingPreview";
import type { MassingDescriptor } from "../../phase2/massing/types";
import { EngineeringSummaryPanel } from "./EngineeringSummaryPanel";
import { buildSummaryModel } from "../summary/buildSummaryModel";

interface Phase3WorkspaceProps {
  snapshot: ActiveInputSnapshot;
  massing: MassingDescriptor;
}

export const Phase3Workspace = ({ snapshot, massing }: Phase3WorkspaceProps) => {
  const deterministic = useMemo(
    () => calculateDeterministicMetrics(snapshot.input),
    [snapshot.input]
  );
  const summaryModel = useMemo(
    () => buildSummaryModel(snapshot.input, deterministic),
    [deterministic, snapshot.input]
  );

  return (
    <section aria-label="Phase 3 workspace">
      <h2>Generated Massing</h2>
      <p>
        Source mode: <strong>{snapshot.sourceMode}</strong>
      </p>

      <MassingPreview descriptor={massing} />
      <EngineeringSummaryPanel model={summaryModel} />
    </section>
  );
};
