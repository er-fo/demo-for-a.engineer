import { canonicalInputSchema, type CanonicalInput } from "../schema/canonicalInputSchema";
import {
  computeEnvelopeArea,
  computeGrossFloorArea,
  computeGrossVolume,
  computeProxyEstimate
} from "./formulas";
import type { DeterministicMetrics } from "./types";

export interface DeterministicMetricsComputation {
  metrics: DeterministicMetrics;
}

export function calculateDeterministicMetrics(input: CanonicalInput): DeterministicMetricsComputation {
  const safeInput = canonicalInputSchema.parse(input);

  return {
    metrics: {
      grossFloorArea: {
        value: computeGrossFloorArea(safeInput),
        unit: "m2"
      },
      grossVolume: {
        value: computeGrossVolume(safeInput),
        unit: "m3"
      },
      envelopeAreaEstimate: {
        value: computeEnvelopeArea(safeInput),
        unit: "m2"
      },
      embodiedCarbonProxyEstimate: {
        value: computeProxyEstimate(safeInput),
        unit: "kgCO2e"
      }
    }
  };
}
