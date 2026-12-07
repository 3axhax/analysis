import { useAnalysisTypeLoad } from "@entities/analysisType";
import { useAnalysisPointsLoad } from "@entities/analysisPoint";
import { AnalysisPointSelectedList } from "@features/analysisPointList";
import { AnalysisPointGroupSelect } from "@features/analysisPointList/ui/AnalysisPointGroupSelect.tsx";

export const AnalysisPointList = ({ onUpload, manualOpen, onManualChange }: { onUpload?: () => void; manualOpen?: boolean; onManualChange?: (open: boolean) => void }) => {
  useAnalysisTypeLoad();
  useAnalysisPointsLoad();

  return (
    <>
      <AnalysisPointGroupSelect onUpload={onUpload} manualOpen={manualOpen} onManualChange={onManualChange} />
      <AnalysisPointSelectedList />
    </>
  );
};
