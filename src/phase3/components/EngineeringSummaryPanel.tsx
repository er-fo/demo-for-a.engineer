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
    <section aria-label="Engineering summary panel">
      <h2>Engineering Summary</h2>

      <div>
        {model.kpis.map((kpi) => (
          <article key={kpi.key} data-kpi-key={kpi.key}>
            <h3>{kpi.label}</h3>
            <p>
              <strong>{kpi.value}</strong> <span>{kpi.unit}</span>
            </p>
          </article>
        ))}
      </div>

      {model.groups.map((group) => {
        const groupOpen = syncedGroupState[group.key];

        return (
          <section key={group.key} data-group-key={group.key}>
            <button
              type="button"
              aria-expanded={groupOpen}
              onClick={() => setGroupOpenState((current) => toggleKeyState(current, group.key))}
            >
              {group.label}
            </button>

            {groupOpen ? (
              <div>
                {group.metrics.map((row) => {
                  const expanded = syncedMetricState[row.key] ?? false;

                  return (
                    <article key={row.key} data-metric-key={row.key}>
                      <div>
                        <p>
                          <strong>{row.label}</strong>
                        </p>
                        <p>
                          {row.value} {row.unit}
                        </p>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() =>
                            setMetricExpandedState((current) => toggleKeyState(current, row.key))
                          }
                        >
                          Traceability
                        </button>
                      </div>

                      {metricHasVisibleCaveat(row) ? (
                        <p role="note" data-warning-strip="true">
                          Caveat: {row.traceability.caveat}
                        </p>
                      ) : null}

                      {expanded ? (
                        <section aria-label={`${row.label} traceability`}>
                          <p>
                            <strong>Formula:</strong> {row.traceability.formula}
                          </p>
                          <p>
                            <strong>Units:</strong> {row.traceability.units}
                          </p>
                          <p>
                            <strong>Assumptions:</strong>
                          </p>
                          <ul>
                            {row.traceability.assumptions.map((assumption) => (
                              <li key={assumption}>{assumption}</li>
                            ))}
                          </ul>
                          <p>
                            <strong>Source inputs:</strong>
                          </p>
                          <ul>
                            {row.traceability.sourceInputs.map((source) => (
                              <li key={`${row.key}-${source.field}`}>
                                <span>{source.field}</span>: <span>{source.value}</span>{" "}
                                {source.unit ? <span data-unit-badge>{source.unit}</span> : null}
                              </li>
                            ))}
                          </ul>
                        </section>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            ) : null}
          </section>
        );
      })}
    </section>
  );
};
