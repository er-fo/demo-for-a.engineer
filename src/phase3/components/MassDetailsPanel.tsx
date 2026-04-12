import type { SelectedMass } from "../viewer/interactionState";

interface MassDetailsPanelProps {
  selectedMass: SelectedMass | null;
}

const formatMeters = (value: number): string => {
  return `${value.toFixed(2)} m`;
};

export const MassDetailsPanel = ({ selectedMass }: MassDetailsPanelProps) => {
  return (
    <aside aria-label="Selected mass details">
      <h3>Mass Details</h3>

      {selectedMass ? (
        <dl>
          <div>
            <dt>Width</dt>
            <dd>{formatMeters(selectedMass.widthM)}</dd>
          </div>
          <div>
            <dt>Depth</dt>
            <dd>{formatMeters(selectedMass.depthM)}</dd>
          </div>
          <div>
            <dt>Height</dt>
            <dd>{formatMeters(selectedMass.heightM)}</dd>
          </div>
        </dl>
      ) : (
        <p>Select the generated mass to inspect read-only dimensions.</p>
      )}
    </aside>
  );
};

export { formatMeters };
