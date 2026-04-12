import { useState } from "react";
import type { ActiveInputSnapshot } from "./phase2/contracts/inputFlow";
import { InputWorkspace } from "./phase2/components/InputWorkspace";

export const App = () => {
  const [activeSnapshot, setActiveSnapshot] = useState<ActiveInputSnapshot | null>(null);

  return (
    <main>
      <h1>Phase 2 Structured Input Workspace</h1>
      <InputWorkspace onGenerate={setActiveSnapshot} />

      {activeSnapshot ? (
        <section>
          <h2>Generated Input Snapshot</h2>
          <p>
            Source mode: <strong>{activeSnapshot.sourceMode}</strong>
          </p>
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
