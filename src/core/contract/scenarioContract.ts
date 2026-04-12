export const MID_RISE_RESIDENTIAL = "mid-rise residential" as const;

export const PHASE_1_SCENARIOS = [MID_RISE_RESIDENTIAL] as const;

export const GEOMETRY_BASELINE = {
  massing: "single rectangular mass",
  floorHeight: "uniform"
} as const;

export const EXCLUSIONS = ["site/urban context", "AI parsing"] as const;
