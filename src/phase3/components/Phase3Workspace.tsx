import { useMemo, useState } from "react";
import { calculateDeterministicMetrics } from "../../core/metrics/calculateDeterministicMetrics";
import type { ActiveInputSnapshot } from "../../phase2/contracts/inputFlow";
import type { MassingDescriptor } from "../../phase2/massing/types";
import { EngineeringSummaryPanel } from "./EngineeringSummaryPanel";
import { buildSummaryModel } from "../summary/buildSummaryModel";
import { MassDetailsPanel } from "./MassDetailsPanel";
import { Phase3Viewer } from "../viewer/Phase3Viewer";
import type { SelectedMass } from "../viewer/interactionState";
import { ExportReportButton } from "./ExportReportButton";

interface Phase3WorkspaceProps {
  snapshot: ActiveInputSnapshot;
  massing: MassingDescriptor;
}

export const Phase3Workspace = ({ snapshot, massing }: Phase3WorkspaceProps) => {
  const [selectedMass, setSelectedMass] = useState<SelectedMass | null>(null);
  const [snapshotCapture, setSnapshotCapture] = useState<(() => string) | undefined>();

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

      <Phase3Viewer
        descriptor={massing}
        onSelectionChange={setSelectedMass}
        onSnapshotReady={setSnapshotCapture}
      />
      <MassDetailsPanel selectedMass={selectedMass} />
      <EngineeringSummaryPanel model={summaryModel} />
      <ExportReportButton
        input={snapshot.input}
        summary={summaryModel}
        snapshotCapture={snapshotCapture}
      />
    </section>
  );
};
