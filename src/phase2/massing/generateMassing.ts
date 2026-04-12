import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import type { MassingDescriptor } from "./types";

export function generateMassing(input: CanonicalInput): MassingDescriptor {
  const footprintAreaM2 = input.footprintArea.value;

  // Phase 2 keeps footprint input area-only. We deterministically model a square footprint
  // so width/depth remain explicit, inspectable, and reproducible from canonical input.
  const footprintSideM = Math.sqrt(footprintAreaM2);
  const heightM = input.floors * input.floorToFloorHeight.value;

  return {
    kind: "simple-box",
    dimensions: {
      widthM: footprintSideM,
      depthM: footprintSideM,
      heightM
    },
    position: {
      xM: 0,
      yM: heightM / 2,
      zM: 0
    },
    metadata: {
      floors: input.floors,
      footprintAreaM2,
      floorToFloorHeightM: input.floorToFloorHeight.value,
      footprintModel: "square-from-area"
    }
  };
}
