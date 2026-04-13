import { useState } from "react";
import type { ActiveInputSnapshot } from "./phase2/contracts/inputFlow";
import { InputWorkspace } from "./phase2/components/InputWorkspace";
import { generateMassing } from "./phase2/massing/generateMassing";
import type { MassingDescriptor } from "./phase2/massing/types";
import { Phase3Workspace } from "./phase3/components/Phase3Workspace";
import type { ParseBrief } from "./phase4/ai/parseBriefService";

export const App = () => {
  const [activeSnapshot, setActiveSnapshot] = useState<ActiveInputSnapshot | null>(null);
  const [massing, setMassing] = useState<MassingDescriptor | null>(null);

  const onGenerate = (snapshot: ActiveInputSnapshot) => {
    setActiveSnapshot(snapshot);
    setMassing(generateMassing(snapshot.input));
  };

  const parseBrief: ParseBrief = async () => ({
    status: "error",
    error: {
      code: "PARSE_UNAVAILABLE",
      message: "AI parsing is not configured for this build."
    }
  });

  return (
    <main>
      <h1>Phase 2 Structured Input Workspace</h1>
      <InputWorkspace onGenerate={onGenerate} onParseBrief={parseBrief} />

      {activeSnapshot && massing ? (
        <Phase3Workspace snapshot={activeSnapshot} massing={massing} />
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
