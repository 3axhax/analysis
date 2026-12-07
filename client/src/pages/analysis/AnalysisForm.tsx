import React, { useEffect, useRef, useState } from "react";
import { GenderSelector } from "@features/genderSelector";
import { AnalysisPointList } from "@features/analysisPointList";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks";
import {
  clearRedirect,
  resetPrepareData,
  resetSelectedPoints,
  SelectAnalysisResultPending,
  SelectAnalysisResultPrepareDataAgeInDays,
  SelectAnalysisResultPrepareDataGender,
  SelectAnalysisResultRedirectTo,
  sendAnalysisData,
  setPrepareDataAgeInDays,
  setPrepareDataGender,
} from "@entities/analysisResult";
import { useNavigate } from "react-router-dom";
import { GenderType } from "@shared/lib/types";
import { DropFile } from "@pages/analysis/Dropfile.tsx";
import { AgeInDaysSelector } from "@features/ageInDaysSelector";

export const AnalysisForm = () => {
  const formContainer = useRef<HTMLDivElement>(null);
  const [manualOpen, setManualOpen] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const pending = useAppSelector(SelectAnalysisResultPending);
  const redirectTo = useAppSelector(SelectAnalysisResultRedirectTo);
  const ageInDays = useAppSelector(SelectAnalysisResultPrepareDataAgeInDays);
  const gender = useAppSelector(SelectAnalysisResultPrepareDataGender);

  const [error, setError] = useState<string>("");

  useEffect(() => {
    dispatch(resetPrepareData());
    dispatch(resetSelectedPoints());
  }, [dispatch]);

  useEffect(() => {
    if (redirectTo) {
      navigate(redirectTo);
      dispatch(clearRedirect());
    }
  }, [dispatch, navigate, redirectTo]);

  useEffect(() => {
    if (ageInDays || gender) {
      setError("");
    }
  }, [ageInDays, gender]);

  const handlerAgeSelect = (value: number) => {
    dispatch(setPrepareDataAgeInDays(value));
  };

  const handlerGenderSelect = (value: GenderType) => {
    dispatch(setPrepareDataGender(value));
  };

  const handlerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (ageInDays && gender) {
      dispatch(sendAnalysisData());
    } else {
      setError("Не заполнен пол или возраст");
    }
  };

  return (
    <div ref={formContainer} className="mx-auto text-left relative">
      <div className="b-border">
        <div className="trail hidden lg:block"></div>
      </div>
      <div className="b-border__content lg:p-8">
        <DropFile />
        <form
          className="space-y-2 p-4 lg:p-0 text-gray-600 dark:text-gray-300"
          onSubmit={handlerSubmit}
        >
          <div
            className={
              "flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4"
            }
          >
            <GenderSelector gender={gender} setGender={handlerGenderSelect} />
            <AgeInDaysSelector
              ageInDays={ageInDays}
              setAgeInDays={handlerAgeSelect}
            />
          </div>
          {error !== "" ? (
            <div className={"bg-red-300 mb-2 p-2 rounded-lg text-center"}>
              {error}
            </div>
          ) : null}
          <AnalysisPointList manualOpen={manualOpen} onManualChange={setManualOpen} onUpload={() => formContainer.current?.querySelector<HTMLInputElement>('input[type="file"]')?.click()} />

          <div className="pt-6 max-lg:sticky max-lg:bottom-0 max-lg:z-20 max-lg:bg-[var(--canvas)] max-lg:pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <button type={"submit"} className={"btn w-full"} disabled={pending}>
              Расшифровать
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
