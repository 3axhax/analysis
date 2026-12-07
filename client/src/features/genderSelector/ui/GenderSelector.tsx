import { RadioGroup, SelectUI } from "@shared/ui";
import { useAppSelector } from "@shared/store/hooks";
import { useTranslation } from "react-i18next";
import { GenderType } from "@shared/lib/types";
import { selectGenderListForSelect, useGenderLoad } from "@entities/gender";

interface GenderSelectorProps {
  type?: "radio" | "list";
  gender: GenderType;
  setGender: (value: GenderType) => void;
}

export const GenderSelector = ({
  type = "radio",
  gender = "m",
  setGender,
}: GenderSelectorProps) => {
  useGenderLoad();
  const { t: tEntities } = useTranslation("entities", { useSuspense: false });

  const genderOptions = useAppSelector(selectGenderListForSelect);

  return (
    <>
      {type === "radio" ? (
        <RadioGroup<GenderType>
          label="Пол"
          labelClassName="max-lg:flex max-lg:h-11 max-lg:items-center"
          className="min-w-0 max-lg:row-span-2 max-lg:flex-col max-lg:items-start max-lg:gap-y-1 max-lg:[&_.radio-options]:h-[46px] max-lg:[&_.radio-options]:gap-2 max-lg:[&_.radio-label]:min-h-11 max-lg:[&_.radio-label]:min-w-11 max-lg:[&_.radio-label]:touch-manipulation max-lg:[&_.radio-label]:gap-1 max-lg:[&_.radio-label]:text-sm lg:w-[12.5rem] lg:shrink-0"
          name="gender"
          options={genderOptions.map((item) => ({
            ...item,
            label: tEntities(`gender.${item.label}`),
            mobileLabel: item.value === "m" ? "Муж" : "Жен",
          }))}
          value={gender}
          onChange={setGender}
        />
      ) : type === "list" ? (
        <SelectUI<GenderType>
          label="Пол"
          name="gender"
          className={"w-[100px] mr-2"}
          onChange={setGender}
          options={genderOptions.map((item) => ({
            ...item,
            label: tEntities(`gender.${item.label}`),
          }))}
          value={gender}
        />
      ) : null}
    </>
  );
};
