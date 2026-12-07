import { useAppSelector } from "@shared/store/hooks.ts";
import { AnalysisPointSelectedItem } from "@features/analysisPointList";
import { SelectAnalysisResultSelectedList } from "@entities/analysisResult";

export const AnalysisPointSelectedList = () => {
  const selectedList = useAppSelector(SelectAnalysisResultSelectedList);
  if (selectedList.length === 0) return null;

  return (
    <div className="lg:contents">
      {selectedList.length > 0
        ? selectedList.map((pointId, index) => (
            <div
              key={pointId}
              className={`max-lg:-mx-4 max-lg:border-gray-300 max-lg:px-4 max-lg:py-2 max-lg:dark:border-gray-600 ${index < selectedList.length - 1 ? "max-lg:border-b" : ""} ${index % 2 === 0 ? "max-lg:bg-gray-100 max-lg:dark:bg-gray-800" : "max-lg:bg-white max-lg:dark:bg-gray-900"}`}
            >
              <AnalysisPointSelectedItem pointId={pointId} />
            </div>
          ))
        : null}
    </div>
  );
};
