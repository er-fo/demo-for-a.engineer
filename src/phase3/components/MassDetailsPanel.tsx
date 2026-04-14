import type { SelectedMass } from "../viewer/interactionState";

interface MassDetailsPanelProps {
  selectedMass: SelectedMass | null;
}

const formatMeters = (value: number): string => {
  return `${value.toFixed(2)} m`;
};

export const MassDetailsPanel = ({ selectedMass }: MassDetailsPanelProps) => {
  return (
    <aside aria-label="Selected mass details" className="rounded-lg border border-border bg-card p-4 space-y-3">
      <h3 className="text-xs font-semibold tracking-tight text-muted-foreground uppercase">Mass Details</h3>

      {selectedMass ? (
        <dl className="space-y-2">
          {([
            ["Width", selectedMass.widthM],
            ["Depth", selectedMass.depthM],
            ["Height", selectedMass.heightM]
          ] as const).map(([label, value]) => (
            <div key={label} className="flex items-center justify-between">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-sm font-medium tabular-nums">{formatMeters(value)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-xs text-muted-foreground/60">
          Click the massing to inspect dimensions.
        </p>
      )}
    </aside>
  );
};

export { formatMeters };
