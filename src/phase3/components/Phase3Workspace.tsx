import { useMemo, useState } from "react";
import { calculateDeterministicMetrics } from "../../core/metrics/calculateDeterministicMetrics";
import type { ActiveInputSnapshot } from "../../phase2/contracts/inputFlow";
import type { MassingDescriptor } from "../../phase2/massing/types";
import { EngineeringSummaryPanel } from "./EngineeringSummaryPanel";
import { buildSummaryModel } from "../summary/buildSummaryModel";
import { MassDetailsPanel } from "./MassDetailsPanel";
import { Phase3Viewer, type ViewerProjectionMode } from "../viewer/Phase3Viewer";
import type { SelectedMass } from "../viewer/interactionState";
import { ExportReportButton } from "./ExportReportButton";

interface Phase3WorkspaceProps {
  snapshot: ActiveInputSnapshot;
  massing: MassingDescriptor;
}

export const Phase3Workspace = ({ snapshot, massing }: Phase3WorkspaceProps) => {
  const [selectedMass, setSelectedMass] = useState<SelectedMass | null>(null);
  const [snapshotCapture, setSnapshotCapture] = useState<(() => string) | undefined>();
  const [measureEnabled, setMeasureEnabled] = useState(false);
  const [projectionMode, setProjectionMode] = useState<ViewerProjectionMode>("Perspective");

  const deterministic = useMemo(
    () => calculateDeterministicMetrics(snapshot.input),
    [snapshot.input]
  );
  const summaryModel = useMemo(
    () => buildSummaryModel(snapshot.input, deterministic),
    [deterministic, snapshot.input]
  );

  return (
    <div className="p-5 space-y-5">
      {/* Viewer section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-tight">3D Massing</h2>
            <p className="text-xs text-muted-foreground">
              Source: <span className="font-medium text-foreground/70">{snapshot.sourceMode}</span>
            </p>
          </div>

          <div role="toolbar" aria-label="Viewer tools" className="flex items-center gap-1.5">
            <button
              type="button"
              aria-pressed={measureEnabled}
              onClick={() => setMeasureEnabled((enabled) => !enabled)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                measureEnabled
                  ? "bg-primary/15 text-primary border-primary/30"
                  : "bg-muted/50 text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              Measure
            </button>
            <button
              type="button"
              onClick={() =>
                setProjectionMode((mode) => (mode === "Perspective" ? "Orthographic" : "Perspective"))
              }
              className="rounded-md bg-muted/50 border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {projectionMode}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Phase3Viewer
            descriptor={massing}
            measureEnabled={measureEnabled}
            projectionMode={projectionMode}
            onSelectionChange={setSelectedMass}
            onSnapshotReady={(capture) => setSnapshotCapture(() => capture)}
          />
        </div>
      </div>

      {/* Details + Summary row */}
      <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-4">
        <MassDetailsPanel selectedMass={selectedMass} />
        <EngineeringSummaryPanel model={summaryModel} />
      </div>

      {/* Export */}
      <ExportReportButton
        input={snapshot.input}
        summary={summaryModel}
        snapshotCapture={snapshotCapture}
      />
    </div>
  );
};
