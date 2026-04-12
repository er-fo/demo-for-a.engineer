import type { CanonicalInput } from "../schema/canonicalInputSchema";

export type MetricKey =
  | "grossFloorArea"
  | "grossVolume"
  | "envelopeAreaEstimate"
  | "embodiedCarbonProxyEstimate";

export interface MetricValue {
  value: number;
  unit: string;
}

export interface DeterministicMetrics {
  grossFloorArea: MetricValue;
  grossVolume: MetricValue;
  envelopeAreaEstimate: MetricValue;
  embodiedCarbonProxyEstimate: MetricValue;
}

export interface MetricTraceability {
  formula: string;
  assumptions: string[];
  units: string;
  caveat: string;
}

export type DeterministicTraceability = Record<MetricKey, MetricTraceability>;

export interface DeterministicMetricsResult {
  metrics: DeterministicMetrics;
  traceability: DeterministicTraceability;
}

export interface MetricFixture {
  name: string;
  input: CanonicalInput;
  expected: DeterministicMetrics;
}
