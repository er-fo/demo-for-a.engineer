import type { MassingDescriptor } from "../../phase2/massing/types";

export interface CameraFit {
  position: {
    x: number;
    y: number;
    z: number;
  };
  target: {
    x: number;
    y: number;
    z: number;
  };
}

export interface SelectedMass {
  id: string;
  widthM: number;
  depthM: number;
  heightM: number;
}

export interface ViewerInteractionState {
  selectedMassId: string | null;
}

export const MASS_ID = "primary-mass";

export const createInitialViewerInteractionState = (): ViewerInteractionState => ({
  selectedMassId: null
});

export const setSelectedMass = (
  state: ViewerInteractionState,
  selectedMassId: string | null
): ViewerInteractionState => ({
  ...state,
  selectedMassId
});

export const createSelectedMass = (descriptor: MassingDescriptor): SelectedMass => ({
  id: MASS_ID,
  widthM: descriptor.dimensions.widthM,
  depthM: descriptor.dimensions.depthM,
  heightM: descriptor.dimensions.heightM
});

export const computeFitCamera = (descriptor: MassingDescriptor): CameraFit => {
  const diagonal = Math.sqrt(
    descriptor.dimensions.widthM ** 2 +
      descriptor.dimensions.depthM ** 2 +
      descriptor.dimensions.heightM ** 2
  );
  const safeDistance = Math.max(diagonal * 1.6, 6);

  return {
    position: {
      x: descriptor.position.xM + safeDistance * 0.6,
      y: descriptor.position.yM + safeDistance * 0.65,
      z: descriptor.position.zM + safeDistance * 0.8
    },
    target: {
      x: descriptor.position.xM,
      y: descriptor.position.yM,
      z: descriptor.position.zM
    }
  };
};
