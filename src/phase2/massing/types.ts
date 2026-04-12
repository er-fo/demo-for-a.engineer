export interface MassingDimensions {
  widthM: number;
  depthM: number;
  heightM: number;
}

export interface MassingPosition {
  xM: number;
  yM: number;
  zM: number;
}

export interface MassingMetadata {
  floors: number;
  footprintAreaM2: number;
  floorToFloorHeightM: number;
  footprintModel: "square-from-area";
}

export interface MassingDescriptor {
  kind: "simple-box";
  dimensions: MassingDimensions;
  position: MassingPosition;
  metadata: MassingMetadata;
}
