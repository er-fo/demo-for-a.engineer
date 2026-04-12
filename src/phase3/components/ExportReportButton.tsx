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
    <button type="button" onClick={onExportClick}>
      Export Engineering Report
    </button>
  );
};
