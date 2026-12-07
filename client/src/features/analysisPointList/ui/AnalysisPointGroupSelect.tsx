import { useState, useId } from "react";
import Select, { GroupBase, MultiValue } from "react-select";
import { selectAnalysisTypeListForMultiSelect } from "@entities/analysisType";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import { useTranslation } from "react-i18next";
import { SelectMultiUIOption, SelectUIOption } from "@shared/ui/SelectUI.tsx";
import {
  SelectAnalysisResultSelectedList,
  setSelectedPoint,
} from "@entities/analysisResult";

export const AnalysisPointGroupSelect = ({ onUpload, manualOpen, onManualChange }: { onUpload?: () => void; manualOpen?: boolean; onManualChange?: (open: boolean) => void }) => {
  const [localManualVisible, setLocalManualVisible] = useState(!onUpload);
  const manualVisible = manualOpen ?? localManualVisible;
  const setManualVisible = (open: boolean) => {
    setLocalManualVisible(open);
    onManualChange?.(open);
  };
  const instanceId = useId();
  const dispatch = useAppDispatch();

  const { t } = useTranslation("entities", { useSuspense: false });

  const selectedPointsList = useAppSelector(SelectAnalysisResultSelectedList);

  const groupedOptions: SelectMultiUIOption<number>[] = useAppSelector(
    selectAnalysisTypeListForMultiSelect,
  ).map((group) => ({
    label: t(`analysisType.${group.label}`),
    options: group.options.map((option) => ({
      ...option,
      group: t(`analysisType.${group.label}`),
    })),
  }));

  // Redux is the only source of selection; mounting must not write stale IDs back.
  const availableOptions = groupedOptions.flatMap((group) => group.options);
  const selectedOptions = selectedPointsList
    .map((id) => availableOptions.find((option) => option.value === id))
    .filter((option): option is SelectUIOption<number> => option !== undefined);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Обработчик изменения выбора
  const handleChange = (selected: MultiValue<SelectUIOption<number>>) => {
    dispatch(setSelectedPoint([...new Set(selected.map((option) => option.value))]));
  };

  const groupClick = (label: string | undefined) => {
    const addingGroup = groupedOptions.find((group) => group.label === label);
    if (addingGroup) {
      dispatch(
        setSelectedPoint([
          ...new Set([
            ...selectedPointsList,
            ...addingGroup.options.map((option) => option.value),
          ]),
        ]),
      );
    }
  };

  const formatGroupLabel = (data: GroupBase<SelectUIOption<number>>) => {
    const groupValues = data.options.map((opt) => opt.value);
    const selectedCount = selectedOptions.filter((opt) =>
      groupValues.includes(opt.value),
    ).length;

    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
        onClick={() => groupClick(data.label)}
      >
        <span>{data.label}</span>
        <span style={{ fontSize: "12px", color: "#666" }}>
          ({selectedCount}/{data.options.length})
        </span>
      </div>
    );
  };

  return (
    <div className={`w-full m-auto ${onUpload ? "mb-0" : "mb-4"}`}>
      {onUpload && (
        <div className="grid grid-cols-2 gap-3 pt-3 lg:hidden">
          <button type="button" className="min-h-11 rounded-md border border-gray-300 bg-gray-50 px-2 py-3 text-sm font-medium whitespace-nowrap text-cyan-800 hover:bg-gray-100 cursor-pointer dark:border-gray-600 dark:bg-gray-800 dark:text-cyan-100" onClick={onUpload}>Загрузи PDF</button>
          <button type="button" className="min-h-11 rounded-md border border-gray-300 bg-gray-50 px-2 py-3 text-sm font-medium whitespace-nowrap text-cyan-800 hover:bg-gray-100 cursor-pointer dark:border-gray-600 dark:bg-gray-800 dark:text-cyan-100" aria-expanded={manualVisible} onClick={() => {
            setManualVisible(!manualVisible);
            setIsMenuOpen(!manualVisible);
          }}>Ввести вручную</button>
        </div>
      )}
      <div className={manualVisible ? "block" : "hidden lg:block"}>
      <label
        className={"text-sm font-medium text-gray-700 mb-1 dark:text-gray-100"}
        htmlFor={"analysisPoints"}
      >
        Параметры анализов для ввода и корректировки вручную
      </label>
      <div style={{ position: "relative" }}>
        <Select<SelectUIOption<number>, true>
          instanceId={instanceId}
          inputId="analysisPoints"
          name={"analysisPoints"}
          menuPortalTarget={typeof document === "undefined" ? undefined : document.body}
          isMulti
          hideSelectedOptions={false}
          options={groupedOptions}
          value={selectedOptions}
          onChange={handleChange}
          components={{
            MultiValue: () => null,
            DropdownIndicator: () => null,
            IndicatorSeparator: () => null,
          }}
          formatGroupLabel={formatGroupLabel}
          placeholder=""
          closeMenuOnSelect={false}
          menuIsOpen={isMenuOpen}
          onMenuClose={() => setIsMenuOpen(false)}
          onMenuOpen={() => setIsMenuOpen(true)}
          className="basic-multi-select"
          classNamePrefix="select"
          styles={{
            control: (base) => ({
              ...base,
              backgroundColor: "#f5f5f5",
              border: "1px solid #ddd",
              borderRadius: "4px",
              cursor: "pointer",
              minHeight: "auto",
              "&:hover": {
                borderColor: "#999",
              },
            }),
            valueContainer: (base) => ({
              ...base,
              padding: "8px 12px",
              cursor: "pointer",
            }),
            input: (base) => ({
              ...base,
              margin: 0,
              padding: 0,
            }),
            menu: (base) => ({
              ...base,
              position: "absolute",
              zIndex: 999,
            }),
          }}
        />

        {/* Кастомный индикатор выбранных элементов */}
        <div
          className={
            "absolute top-0 bottom-0 right-5 px-3 py-0 pointer-events-none bg-transparent flex items-center"
          }
        >
          {selectedOptions.length === 0 ? null : (
            <span
              className={
                "bg-cyan-600 text-white py-1 px-3 rounded-md font-medium text-sm"
              }
            >
              Выбрано: {selectedOptions.length}
            </span>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};
