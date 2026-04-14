import { useMemo, useState } from "react";
import type { ActiveInputSnapshot, InputDraft } from "../contracts/inputFlow";
import { validateDraft } from "../input/validateDraft";
import type { ParseBrief } from "../../phase4/ai/parseBriefService";
import type { ParseErrorDetail } from "../../phase4/ai/types";
import type { DraftFieldSources } from "../../phase4/ai/types";
import { DEMO_BRIEF_TEXT } from "../../phase4/ai/demoParseBrief";
import { createMidRiseSampleInput } from "../samples/midRiseSample";

interface InputWorkspaceProps {
  onGenerate: (snapshot: ActiveInputSnapshot) => void;
  onParseBrief: ParseBrief;
}

type Phase = "brief" | "fields";
type ParseStatus = "idle" | "loading" | "error";

const toNumber = (value: string): number => Number(value);

export const InputWorkspace = ({ onGenerate, onParseBrief }: InputWorkspaceProps) => {
  const [phase, setPhase] = useState<Phase>("brief");
  const [briefText, setBriefText] = useState(DEMO_BRIEF_TEXT);
  const [parseStatus, setParseStatus] = useState<ParseStatus>("idle");
  const [parseError, setParseError] = useState<ParseErrorDetail | null>(null);
  const [draft, setDraft] = useState<InputDraft>(createMidRiseSampleInput);
  const [fieldSources, setFieldSources] = useState<DraftFieldSources>({});

  const validation = useMemo(() => validateDraft(draft), [draft]);

  const onFieldChange = <K extends keyof InputDraft>(field: K, value: InputDraft[K]) => {
    setFieldSources((s) => ({ ...s, [field]: "user" }));
    setDraft((d) => ({ ...d, [field]: value }));
  };

  const runParse = async () => {
    if (parseStatus === "loading" || briefText.trim().length === 0) return;

    setParseStatus("loading");
    setParseError(null);

    try {
      const result = await onParseBrief({ briefText });

      if (result.status === "success") {
        setDraft((current) => ({ ...current, ...result.parsedPatch }));
        setFieldSources(
          Object.fromEntries(
            Object.keys(result.parsedPatch).map((k) => [k, "ai" as const])
          )
        );
        setParseStatus("idle");
        setPhase("fields");
        return;
      }

      setParseStatus("error");
      setParseError(result.error);
    } catch (error) {
      setParseStatus("error");
      setParseError({
        code: "PARSE_EXCEPTION",
        message: error instanceof Error ? error.message : "Unexpected error"
      });
    }
  };

  const onGenerateClick = () => {
    if (!validation.canGenerate) return;
    onGenerate({
      input: validation.parsed,
      sourceMode: "ai-brief",
      updatedAtIso: new Date().toISOString()
    });
  };

  const onStartOver = () => {
    setPhase("brief");
    setDraft(createMidRiseSampleInput());
    setFieldSources({});
    setParseStatus("idle");
    setParseError(null);
  };

  const sourceBadge = (field: keyof InputDraft) => {
    const source = fieldSources[field];
    if (source === "ai") {
      return (
        <span className="ml-2 inline-flex items-center rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
          AI
        </span>
      );
    }
    if (source === "user") {
      return (
        <span className="ml-2 inline-flex items-center rounded-full bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-medium text-amber-400">
          Edited
        </span>
      );
    }
    return null;
  };

  return (
    <div className="p-5 space-y-5">
      {/* Step indicator */}
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span className={phase === "brief" ? "text-primary font-semibold" : "text-muted-foreground"}>
          1. Brief
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-border">
          <path d="M4.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={phase === "fields" ? "text-primary font-semibold" : "text-muted-foreground"}>
          2. Parameters
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-border">
          <path d="M4.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-muted-foreground">3. Massing</span>
      </div>

      {phase === "brief" && (
        <>
          <div>
            <h2 className="text-sm font-semibold tracking-tight mb-1">Design Brief</h2>
            <p className="text-xs text-muted-foreground">
              Describe your building project. We'll extract parameters and pre-fill the fields.
            </p>
          </div>

          <textarea
            value={briefText}
            onChange={(e) => setBriefText(e.target.value)}
            rows={6}
            placeholder="e.g. 12-storey residential tower, 950 m² footprint, concrete frame..."
            className="w-full rounded-lg border border-border bg-input/50 px-3 py-2.5 text-sm leading-relaxed placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring resize-none"
          />

          {parseStatus === "loading" && (
            <div className="flex items-center gap-2.5 rounded-lg bg-primary/5 border border-primary/15 px-3 py-2.5">
              <div className="size-3.5 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
              <span className="text-xs text-primary font-medium">Extracting parameters from brief...</span>
            </div>
          )}

          {parseStatus === "error" && parseError && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2.5 text-xs text-destructive space-y-1">
              <p className="font-medium">Couldn't parse this brief</p>
              <p className="text-destructive/70">{parseError.message}</p>
            </div>
          )}

          <button
            type="button"
            disabled={parseStatus === "loading" || briefText.trim().length === 0}
            onClick={() => void runParse()}
            className="w-full rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            {parseStatus === "loading" ? "Analyzing..." : "Generate Parameters"}
          </button>
        </>
      )}

      {phase === "fields" && (
        <>
          <div>
            <h2 className="text-sm font-semibold tracking-tight mb-1">Derived Parameters</h2>
            <p className="text-xs text-muted-foreground">
              Pre-filled from your brief. Edit any value before generating.
            </p>
          </div>

          {/* Brief preview */}
          <div className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2.5">
            <p className="text-[11px] text-muted-foreground line-clamp-2 italic">"{briefText}"</p>
          </div>

          {/* Fields */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="flex items-center text-xs font-medium text-muted-foreground">
                Floors{sourceBadge("floors")}
              </label>
              <input
                type="number"
                value={draft.floors}
                onChange={(e) => onFieldChange("floors", toNumber(e.target.value))}
                className="w-full rounded-lg border border-border bg-input/50 px-3 py-2 text-sm tabular-nums focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center text-xs font-medium text-muted-foreground">
                Footprint Area{sourceBadge("footprintArea")}
                <span className="ml-auto text-[10px] text-muted-foreground/60">m&sup2;</span>
              </label>
              <input
                type="number"
                value={draft.footprintArea.value}
                onChange={(e) =>
                  onFieldChange("footprintArea", {
                    ...draft.footprintArea,
                    value: toNumber(e.target.value)
                  })
                }
                className="w-full rounded-lg border border-border bg-input/50 px-3 py-2 text-sm tabular-nums focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center text-xs font-medium text-muted-foreground">
                Floor-to-Floor Height{sourceBadge("floorToFloorHeight")}
                <span className="ml-auto text-[10px] text-muted-foreground/60">m</span>
              </label>
              <input
                type="number"
                value={draft.floorToFloorHeight.value}
                onChange={(e) =>
                  onFieldChange("floorToFloorHeight", {
                    ...draft.floorToFloorHeight,
                    value: toNumber(e.target.value)
                  })
                }
                className="w-full rounded-lg border border-border bg-input/50 px-3 py-2 text-sm tabular-nums focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          {!validation.canGenerate && (
            <p className="text-xs text-destructive">Some inputs are invalid. Fix highlighted fields and try again.</p>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onStartOver}
              className="flex-1 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              Back to Brief
            </button>
            <button
              type="button"
              disabled={!validation.canGenerate}
              onClick={onGenerateClick}
              className="flex-[2] rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              Generate Massing
            </button>
          </div>
        </>
      )}
    </div>
  );
};
