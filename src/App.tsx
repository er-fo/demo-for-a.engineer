import { useState } from "react";
import type { ActiveInputSnapshot } from "./phase2/contracts/inputFlow";
import { InputWorkspace } from "./phase2/components/InputWorkspace";
import { generateMassing } from "./phase2/massing/generateMassing";
import type { MassingDescriptor } from "./phase2/massing/types";
import { Phase3Workspace } from "./phase3/components/Phase3Workspace";
import { createDemoParseBrief } from "./phase4/ai/demoParseBrief";

const demoParseBrief = createDemoParseBrief();

export const App = () => {
  const [activeSnapshot, setActiveSnapshot] = useState<ActiveInputSnapshot | null>(null);
  const [massing, setMassing] = useState<MassingDescriptor | null>(null);

  const onGenerate = (snapshot: ActiveInputSnapshot) => {
    setActiveSnapshot(snapshot);
    setMassing(generateMassing(snapshot.input));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/50 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-md bg-primary/20 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <path d="M2 14V6l6-4 6 4v8H2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M6 14V9h4v5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight">Massing Studio</h1>
            <p className="text-xs text-muted-foreground">Brief &rarr; Massing &rarr; Engineering Summary</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row">
        <aside className="w-full lg:w-[380px] xl:w-[420px] border-r border-border/50 lg:h-[calc(100vh-57px)] overflow-y-auto">
          <InputWorkspace
            onGenerate={onGenerate}
            onParseBrief={demoParseBrief}
          />
        </aside>

        <main className="flex-1 lg:h-[calc(100vh-57px)] overflow-y-auto">
          {activeSnapshot && massing ? (
            <Phase3Workspace snapshot={activeSnapshot} massing={massing} />
          ) : (
            <div className="flex items-center justify-center h-full min-h-[60vh]">
              <div className="text-center max-w-sm space-y-3">
                <div className="mx-auto size-16 rounded-xl bg-muted/50 flex items-center justify-center mb-4">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-muted-foreground/60">
                    <rect x="4" y="10" width="20" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M4 10l10-6 10 6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <rect x="10" y="16" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-foreground/80">No massing generated yet</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Enter a design brief, generate parameters, then select{" "}
                  <span className="font-medium text-primary">Generate Massing</span>.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
