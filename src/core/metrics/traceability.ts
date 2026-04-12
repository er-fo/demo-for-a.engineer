import type { DeterministicTraceability } from "./types";

export const TRACEABILITY: DeterministicTraceability = {
  grossFloorArea: {
    formula: "grossFloorArea = footprintArea.value * floors",
    assumptions: [
      "Single rectangular mass baseline is used for all calculations.",
      "Each floor uses the full footprint without floor plate reductions."
    ],
    units: "m2",
    caveat: "Concept-stage estimate that excludes core losses and setbacks."
  },
  grossVolume: {
    formula: "grossVolume = footprintArea.value * floors * floorToFloorHeight.value",
    assumptions: [
      "Uniform floor-to-floor height applies to every level.",
      "Volume estimate treats floor plates as fully occupied solids."
    ],
    units: "m3",
    caveat: "Concept-stage estimate that omits roof articulation and podium carve-outs."
  },
  envelopeAreaEstimate: {
    formula:
      "envelopeAreaEstimate = (4 * sqrt(footprintArea.value)) * (floors * floorToFloorHeight.value) * facadeMultiplier",
    assumptions: [
      "Footprint is approximated as a square to derive perimeter from area.",
      "Facade multiplier reflects selected facade assumption."
    ],
    units: "m2",
    caveat: "Estimate excludes balconies, recessed terraces, and fenestration breakdown."
  },
  embodiedCarbonProxyEstimate: {
    formula: "embodiedCarbonProxyEstimate = grossFloorArea * materialIntensityFactor",
    assumptions: [
      "Material intensity factor is fixed by selected proxy material.",
      "Proxy is tied to floor area and not to detailed quantity takeoff."
    ],
    units: "kgCO2e",
    caveat: "This is a rough estimate and must not replace detailed life-cycle analysis."
  }
};
