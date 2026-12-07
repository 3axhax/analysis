import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import { selectAnalysisPointById } from "@entities/analysisPoint";
import { unitLabel } from "@entities/units";
import { TrashIcon } from "@heroicons/react/16/solid";
import { SelectUI } from "@shared/ui";
import { ChangeEvent, useEffect, useState } from "react";
import {
  addPointData,
  removePointData,
  removeSelectedPoint,
  SelectAnalysisResultPrepareDataPointDataByName,
} from "@entities/analysisResult";

interface AnalysisPointSelectedItemProps {
  pointId: number;
}

export const AnalysisPointSelectedItem = ({
  pointId,
}: AnalysisPointSelectedItemProps) => {
  const dispatch = useAppDispatch();

  const analysisPoint = useAppSelector((state) =>
    selectAnalysisPointById(state, pointId),
  );
  const pointData = useAppSelector((state) =>
    SelectAnalysisResultPrepareDataPointDataByName(
      state,
      analysisPoint?.name ?? "",
    ),
  );

  const [units, setUnits] = useState<string>("");
  const [pointValue, setPointValue] = useState<string>("");

  useEffect(() => {
    if (
      pointData &&
      parseFloat(pointValue) !== parseFloat(pointData.value.toString())
    ) {
      setPointValue(pointData.value.toString());
    }
  }, [pointData, pointValue]);

  useEffect(() => {
    if (!analysisPoint) return;
    const defaultUnit = analysisPoint.units[0] ?? "";
    if (pointData?.units) {
      setUnits(pointData.units);
    } else if (pointData && defaultUnit) {
      setUnits(defaultUnit);
      dispatch(
        addPointData({
          ...pointData,
          units: defaultUnit,
          unitWasDefaulted: true,
        }),
      );
    } else {
      setUnits((current) =>
        analysisPoint.units.includes(current) ? current : defaultUnit,
      );
    }
  }, [analysisPoint, pointData, dispatch]);

  const handlerClear = () => {
    dispatch(removeSelectedPoint(pointId));
    if (analysisPoint) {
      dispatch(removePointData(analysisPoint.name));
    }
  };

  const handlerOnInput = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const value = parseFloat(e.target.value.replace(",", "."));
    setPointValue(
      !isNaN(value)
        ? e.target.value.replace(",", ".").replace(/[^\d.]/g, "")
        : "",
    );
    if (analysisPoint) {
      if (e.target.value.trim() === "") {
        dispatch(removePointData(analysisPoint.name));
        return;
      }
      dispatch(
        addPointData({
          name: analysisPoint.name,
          value: !isNaN(value) ? value : 0,
          units: units || analysisPoint.units[0] || "",
          unitWasDefaulted: pointData?.unitWasDefaulted,
        }),
      );
    }
  };
  const handlerOnUnitsSelect = (value: string) => {
    setUnits(value);
    if (
      analysisPoint &&
      pointValue !== "" &&
      Number.isFinite(parseFloat(pointValue))
    ) {
      dispatch(
        addPointData({
          name: analysisPoint.name,
          value: parseFloat(pointValue),
          units: value,
          unitWasDefaulted: false,
        }),
      );
    }
  };

  return (
    <>
      {analysisPoint ? (
        <>
          <div
            className={
              "grid grid-cols-2 items-center gap-x-3 gap-y-1 lg:flex lg:flex-row lg:gap-0 lg:items-center justify-stretch py-2 relative"
            }
          >
            <div className="col-span-2 flex min-w-0 items-center pr-10 lg:flex-1 lg:pr-0">
              <label
                htmlFor={analysisPoint.translationRu.trim().replace(/\s/g, "")}
                className="block break-words"
              >
                {analysisPoint.translationRu}{" "}
              </label>
            </div>

            <input
              id={analysisPoint.translationRu.trim().replace(/\s/g, "")}
              className={
                "min-w-0 max-lg:bg-white max-lg:dark:text-gray-900 px-4 py-2 lg:ml-4 lg:w-36 lg:shrink-0 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-800 focus:border-green-800 hover:border-green-800 hover:shadow-green-800"
              }
              value={pointValue}
              onInput={handlerOnInput}
            />

            {analysisPoint.units.length > 1 ? (
              <SelectUI<string>
                name={"unitSelect"}
                onChange={handlerOnUnitsSelect}
                placeholder={"ед. изм."}
                className="min-w-0 lg:ml-3 lg:w-40 lg:shrink-0"
                options={analysisPoint.units.map((unit) => ({
                  label: unitLabel(
                    unit,
                    unit === pointData?.units
                      ? pointData.sourceUnitText
                      : undefined,
                  ),
                  value: unit,
                }))}
                value={units}
              />
            ) : analysisPoint.units.length === 1 ? (
              <div className="min-w-0 break-words lg:ml-3 lg:w-40 lg:shrink-0">
                <span>
                  {unitLabel(
                    units || analysisPoint.units[0],
                    pointData?.sourceUnitText,
                  )}
                </span>
              </div>
            ) : null}
            <button
              className={
                "w-10 h-10 shrink-0 absolute lg:relative -right-2.5 top-0 flex ml-auto items-center justify-center cursor-pointer text-red-600 dark:text-red-500 transition-colors hover:text-red-700"
              }
              onClick={handlerClear}
            >
              <span className={"sr-only"}>Delete</span>
              <TrashIcon className="w-5 h-5" />
            </button>
          </div>
          {pointData?.unitWasDefaulted && (
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-300">
              Единица выбрана автоматически. Проверьте её по бланку анализа.
            </p>
          )}
        </>
      ) : null}
    </>
  );
};
