import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import { captureCurrentView, type SnapshotCapture } from "../viewer/captureCurrentView";
import type { SummaryModel } from "../summary/buildSummaryModel";
import { buildExportDocument } from "../report/buildExportDocument";

interface ExportReportButtonProps {
  input: CanonicalInput;
  summary: SummaryModel;
  snapshotCapture?: SnapshotCapture;
}

export const ExportReportButton = ({
  input,
  summary,
  snapshotCapture
}: ExportReportButtonProps) => {
  const onExportClick = () => {
    const snapshotDataUrl = captureCurrentView(snapshotCapture);

    const reportDocument = buildExportDocument({
      input,
      summary,
      snapshotDataUrl
    });

    const blob = new Blob([reportDocument.fileContent], { type: "application/pdf" });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = reportDocument.payload.fileName;
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <button
      type="button"
      onClick={onExportClick}
      className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-center gap-2"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted-foreground">
        <path d="M7 2v7m0 0L4.5 6.5M7 9l2.5-2.5M2 11h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Export Engineering Report
    </button>
  );
};
