import { canonicalInputSchema, type CanonicalInput } from "../schema/canonicalInputSchema";
import {
  computeEnvelopeArea,
  computeGrossFloorArea,
  computeGrossVolume,
  computeProxyEstimate
} from "./formulas";
import { TRACEABILITY } from "./traceability";
import type { DeterministicMetricsResult } from "./types";

export function calculateDeterministicMetrics(input: CanonicalInput): DeterministicMetricsResult {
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
    },
    traceability: TRACEABILITY
  };
}
