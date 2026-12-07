import { useAnalysisTypeLoad } from "@entities/analysisType";
import { useAnalysisPointsLoad } from "@entities/analysisPoint";
import { AnalysisPointSelectedList } from "@features/analysisPointList";
import { AnalysisPointGroupSelect } from "@features/analysisPointList/ui/AnalysisPointGroupSelect.tsx";

export const AnalysisPointList = ({ onUpload }: { onUpload?: () => void }) => {
  useAnalysisTypeLoad();
  useAnalysisPointsLoad();

  return (
    <>
      <AnalysisPointGroupSelect onUpload={onUpload} />
      <AnalysisPointSelectedList />
    </>
  );
};
