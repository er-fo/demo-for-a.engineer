import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(__dirname, "../../");

const readViewerFile = (relativePath: string): string => {
  return readFileSync(resolve(root, relativePath), "utf8");
};

describe("MASS-03 viewer boundary", () => {
  it("keeps viewer interaction modules free of deterministic metric imports", () => {
    const viewerSource = readViewerFile("src/phase3/viewer/Phase3Viewer.tsx");
    const interactionSource = readViewerFile("src/phase3/viewer/interactionState.ts");

    const forbidden = [
      "calculateDeterministicMetrics",
      "canonicalInputSchema",
      "traceability",
      "computeGrossFloorArea",
      "computeGrossVolume",
      "computeEnvelopeArea",
      "computeProxyEstimate"
    ];

    for (const token of forbidden) {
      expect(viewerSource.includes(token)).toBe(false);
      expect(interactionSource.includes(token)).toBe(false);
    }
  });
});
