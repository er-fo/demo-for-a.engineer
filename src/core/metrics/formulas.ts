import type { CanonicalInput } from "../schema/canonicalInputSchema";

const CARBON_INTENSITY_BY_MATERIAL: Record<CanonicalInput["materialProxy"], number> = {
  concrete: 0.96,
  timber: 0.55
};

const ENVELOPE_MULTIPLIER_BY_FACADE: Record<CanonicalInput["facadeAssumption"], number> = {
  standard: 1,
  "high-performance": 1.08
};

const round = (value: number, precision = 2): number => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

export function computeGrossFloorArea(input: CanonicalInput): number {
  return round(input.footprintArea.value * input.floors);
}

export function computeGrossVolume(input: CanonicalInput): number {
  return round(input.footprintArea.value * input.floors * input.floorToFloorHeight.value);
}

export function computeEnvelopeArea(input: CanonicalInput): number {
  const assumedPerimeter = 4 * Math.sqrt(input.footprintArea.value);
  const buildingHeight = input.floors * input.floorToFloorHeight.value;
  const envelopeMultiplier = ENVELOPE_MULTIPLIER_BY_FACADE[input.facadeAssumption];
  return round(assumedPerimeter * buildingHeight * envelopeMultiplier);
}

export function computeProxyEstimate(input: CanonicalInput): number {
  const gfa = computeGrossFloorArea(input);
  const factor = CARBON_INTENSITY_BY_MATERIAL[input.materialProxy];
  return round(gfa * factor);
}
