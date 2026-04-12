import { describe, expect, it } from "vitest";
import { createMidRiseSampleInput } from "../../src/phase2/samples/midRiseSample";
import { generateMassing } from "../../src/phase2/massing/generateMassing";
import {
  computeFitCamera,
  createInitialViewerInteractionState,
  createSelectedMass,
  MASS_ID,
  setSelectedMass
} from "../../src/phase3/viewer/interactionState";
import { formatMeters } from "../../src/phase3/components/MassDetailsPanel";

describe("viewer interactions", () => {
  it("computes deterministic fit-to-model camera from descriptor", () => {
    const descriptor = generateMassing(createMidRiseSampleInput());

    const first = computeFitCamera(descriptor);
    const second = computeFitCamera(descriptor);

    expect(first).toEqual(second);
    expect(first.position.y).toBeGreaterThan(first.target.y);
  });

  it("updates and clears selected mass state on selection transitions", () => {
    const initial = createInitialViewerInteractionState();
    const selected = setSelectedMass(initial, MASS_ID);
    const cleared = setSelectedMass(selected, null);

    expect(initial.selectedMassId).toBeNull();
    expect(selected.selectedMassId).toBe(MASS_ID);
    expect(cleared.selectedMassId).toBeNull();
  });

  it("maps selected mass dimensions from deterministic descriptor", () => {
    const descriptor = generateMassing(createMidRiseSampleInput());
    const selectedMass = createSelectedMass(descriptor);

    expect(selectedMass.widthM).toBe(descriptor.dimensions.widthM);
    expect(selectedMass.depthM).toBe(descriptor.dimensions.depthM);
    expect(selectedMass.heightM).toBe(descriptor.dimensions.heightM);
    expect(formatMeters(selectedMass.widthM)).toMatch(/m$/);
  });
});
