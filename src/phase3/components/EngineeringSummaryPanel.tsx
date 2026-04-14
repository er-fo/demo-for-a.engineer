import { useMemo, useState } from "react";
import type { SummaryGroupKey, SummaryMetricRow, SummaryModel } from "../summary/buildSummaryModel";

export const createCollapsedState = <T extends string>(
  keys: readonly T[],
  initiallyOpen: readonly T[] = []
): Record<T, boolean> => {
  const openSet = new Set(initiallyOpen);
  return keys.reduce<Record<T, boolean>>((acc, key) => {
    acc[key] = openSet.has(key);
    return acc;
  }, {} as Record<T, boolean>);
};

export const toggleKeyState = <T extends string>(
  current: Record<T, boolean>,
  key: T
): Record<T, boolean> => ({
  ...current,
  [key]: !current[key]
});

export const syncCollapsedState = <T extends string>(
  current: Record<T, boolean>,
  keys: readonly T[]
): Record<T, boolean> => {
  return keys.reduce<Record<T, boolean>>((acc, key) => {
    acc[key] = key in current ? current[key] : false;
    return acc;
  }, {} as Record<T, boolean>);
};

export const metricHasVisibleCaveat = (row: SummaryMetricRow): boolean => {
  return row.hasCaveat && row.traceability.caveat.length > 0;
};

interface EngineeringSummaryPanelProps {
  model: SummaryModel;
  initialOpenGroupKeys?: SummaryGroupKey[];
  initialExpandedMetricKeys?: string[];
}

export const EngineeringSummaryPanel = ({
  model,
  initialOpenGroupKeys,
  initialExpandedMetricKeys
}: EngineeringSummaryPanelProps) => {
  const groupKeys = useMemo(() => model.groups.map((group) => group.key), [model.groups]);
  const metricKeys = useMemo(
    () => model.groups.flatMap((group) => group.metrics.map((metric) => metric.key)),
    [model.groups]
  );

  const [groupOpenState, setGroupOpenState] = useState<Record<SummaryGroupKey, boolean>>(() =>
    createCollapsedState(groupKeys, initialOpenGroupKeys)
  );
  const [metricExpandedState, setMetricExpandedState] = useState<Record<string, boolean>>(() =>
    createCollapsedState(metricKeys, initialExpandedMetricKeys)
  );

  const syncedGroupState = useMemo(
    () => syncCollapsedState(groupOpenState, groupKeys),
    [groupOpenState, groupKeys]
  );
  const syncedMetricState = useMemo(
    () => syncCollapsedState(metricExpandedState, metricKeys),
    [metricExpandedState, metricKeys]
  );

  return (
    <section aria-label="Engineering summary panel" className="space-y-4">
      <h2 className="text-sm font-semibold tracking-tight">Engineering Summary</h2>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {model.kpis.map((kpi) => (
          <article
            key={kpi.key}
            data-kpi-key={kpi.key}
            className="rounded-lg border border-border bg-card p-3 space-y-1"
          >
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{kpi.label}</p>
            <p className="text-lg font-semibold tabular-nums">
              {kpi.value}
              <span className="text-xs font-normal text-muted-foreground ml-1">{kpi.unit}</span>
            </p>
          </article>
        ))}
      </div>

      {/* Metric groups */}
      <div className="space-y-2">
        {model.groups.map((group) => {
          const groupOpen = syncedGroupState[group.key];

          return (
            <section
              key={group.key}
              data-group-key={group.key}
              className="rounded-lg border border-border overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={groupOpen}
                onClick={() => setGroupOpenState((current) => toggleKeyState(current, group.key))}
                className="w-full flex items-center justify-between px-3 py-2.5 bg-card hover:bg-muted/30 transition-colors text-left"
              >
                <span className="text-xs font-medium">{group.label}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`text-muted-foreground transition-transform ${groupOpen ? "rotate-180" : ""}`}
                >
                  <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {groupOpen && (
                <div className="border-t border-border divide-y divide-border/50">
                  {group.metrics.map((row) => {
                    const expanded = syncedMetricState[row.key] ?? false;

                    return (
                      <article key={row.key} data-metric-key={row.key} className="px-3 py-2.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">{row.label}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium tabular-nums">
                              {row.value}
                              <span className="text-xs font-normal text-muted-foreground ml-1">{row.unit}</span>
                            </p>
                            <button
                              type="button"
                              aria-expanded={expanded}
                              onClick={() =>
                                setMetricExpandedState((current) => toggleKeyState(current, row.key))
                              }
                              className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                                expanded
                                  ? "bg-primary/15 text-primary"
                                  : "text-muted-foreground/60 hover:text-muted-foreground hover:bg-muted/50"
                              }`}
                            >
                              trace
                            </button>
                          </div>
                        </div>

                        {metricHasVisibleCaveat(row) && (
                          <p
                            role="note"
                            data-warning-strip="true"
                            className="text-[11px] text-amber-400/80 bg-amber-400/10 rounded px-2 py-1"
                          >
                            {row.traceability.caveat}
                          </p>
                        )}

                        {expanded && (
                          <section
                            aria-label={`${row.label} traceability`}
                            className="rounded-md bg-muted/30 border border-border/50 p-3 space-y-2 text-[11px]"
                          >
                            <p>
                              <span className="text-muted-foreground">Formula:</span>{" "}
                              <code className="font-mono text-accent">{row.traceability.formula}</code>
                            </p>
                            <p>
                              <span className="text-muted-foreground">Units:</span>{" "}
                              <span className="font-medium">{row.traceability.units}</span>
                            </p>
                            <div>
                              <span className="text-muted-foreground">Assumptions:</span>
                              <ul className="mt-1 space-y-0.5 ml-3 list-disc marker:text-muted-foreground/40">
                                {row.traceability.assumptions.map((assumption) => (
                                  <li key={assumption}>{assumption}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Source inputs:</span>
                              <ul className="mt-1 space-y-0.5 ml-3 list-disc marker:text-muted-foreground/40">
                                {row.traceability.sourceInputs.map((source) => (
                                  <li key={`${row.key}-${source.field}`}>
                                    <span className="font-medium">{source.field}</span>:{" "}
                                    <span className="tabular-nums">{source.value}</span>
                                    {source.unit && (
                                      <span className="ml-1 text-muted-foreground">{source.unit}</span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </section>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
};
