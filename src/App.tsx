import { useState } from "react";
import type { ActiveInputSnapshot } from "./phase2/contracts/inputFlow";
import { InputWorkspace } from "./phase2/components/InputWorkspace";
import { generateMassing } from "./phase2/massing/generateMassing";
import type { MassingDescriptor } from "./phase2/massing/types";
import { MassingPreview } from "./phase2/components/MassingPreview";

export const App = () => {
  const [activeSnapshot, setActiveSnapshot] = useState<ActiveInputSnapshot | null>(null);
  const [massing, setMassing] = useState<MassingDescriptor | null>(null);

  const onGenerate = (snapshot: ActiveInputSnapshot) => {
    setActiveSnapshot(snapshot);
    setMassing(generateMassing(snapshot.input));
  };

  return (
    <main>
      <h1>Phase 2 Structured Input Workspace</h1>
      <InputWorkspace onGenerate={onGenerate} />

      {activeSnapshot && massing ? (
        <section>
          <h2>Generated Massing</h2>
          <p>
            Source mode: <strong>{activeSnapshot.sourceMode}</strong>
          </p>
          <MassingPreview descriptor={massing} />
        </section>
      ) : (
        <section>
          <h2>No massing generated yet</h2>
          <p>
            Start from the sample scenario or enter inputs manually, then select{" "}
            <strong>Generate Massing</strong>.
          </p>
        </section>
      )}
    </main>
  );
};
