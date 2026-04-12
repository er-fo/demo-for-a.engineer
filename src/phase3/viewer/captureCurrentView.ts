export type SnapshotCapture = (() => string) | null | undefined;

export const captureCurrentView = (capture: SnapshotCapture): string | null => {
  if (!capture) {
    return null;
  }

  try {
    const snapshot = capture();
    if (snapshot.startsWith("data:image/")) {
      return snapshot;
    }
    return null;
  } catch {
    return null;
  }
};
