import { trackFormStage } from "@shared/config/metrica";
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
  const started = useRef(false);
  const start = () => {
    if (started.current) return;
    started.current = trackFormStage("form_start");
  };
  const invalid = useRef(false);
  const onInvalid = () => {
    // Browsers fire one invalid event per field in the same submission.
    if (invalid.current) return;
    invalid.current = true;
    queueMicrotask(() => { invalid.current = false; });
    start();
    trackFormStage("form_invalid");
  };
  const [manualOpen, setManualOpen] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const pending = useAppSelector(SelectAnalysisResultPending);
  const redirectTo = useAppSelector(SelectAnalysisResultRedirectTo);
  const ageInDays = useAppSelector(SelectAnalysisResultPrepareDataAgeInDays);
  const gender = useAppSelector(SelectAnalysisResultPrepareDataGender);

  const points = useAppSelector(state => state.analysisResult.preparedData.pointData);
  const [uploadError, setUploadError] = useState("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    dispatch(resetPrepareData());
    dispatch(resetSelectedPoints());
  }, [dispatch]);

  useEffect(() => {
    if (redirectTo) {
      trackFormStage("form_saved");
      navigate(redirectTo);
      dispatch(clearRedirect());
    }
  }, [dispatch, navigate, redirectTo]);

  useEffect(() => {
    setError("");
  }, [ageInDays, gender, points]);

  const handlerAgeSelect = (value: number) => {
    dispatch(setPrepareDataAgeInDays(value));
  };

  const handlerGenderSelect = (value: GenderType) => {
    dispatch(setPrepareDataGender(value));
  };

  const handlerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    start();
    setUploadError("");
    if (!Object.keys(points).length) {
      trackFormStage("form_empty");
      setError("Загрузите PDF с результатами анализов или введите хотя бы один показатель вручную.");
      return;
    }
    if (ageInDays && gender) {
      setError("");
      trackFormStage("form_submit");
      const action = await dispatch(sendAnalysisData());
      if (sendAnalysisData.rejected.match(action)) {
        setError(typeof action.payload === "string" ? action.payload : "Не удалось сохранить результат. Повторите попытку.");
      }
    } else {
      trackFormStage("form_invalid");
      setError("Не заполнен пол или возраст");
    }
  };

  return (
    <div ref={formContainer} className="mx-auto text-left relative">
      <div className="b-border">
        <div className="trail hidden lg:block"></div>
      </div>
      <div className="b-border__content lg:p-8">
        <DropFile onStart={() => { start(); setError(""); }} onError={setUploadError} />
        {uploadError && (
          <div role="alert" className="bg-red-100 text-red-900 p-2 rounded-lg text-center">
            {uploadError}
            {Object.keys(points).length > 0 && " Проверьте данные в форме перед отправкой."}
          </div>
        )}
        <form
          className="space-y-2 p-4 lg:p-0 text-gray-600 dark:text-gray-300"
          onInvalidCapture={onInvalid}
          onChangeCapture={start}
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
          <AnalysisPointList manualOpen={manualOpen} onManualChange={(open) => { if (open) start(); setManualOpen(open); }} onUpload={() => formContainer.current?.querySelector<HTMLInputElement>('input[type="file"]')?.click()} />

          <div className="pt-6 max-lg:sticky max-lg:bottom-0 max-lg:z-10 max-lg:bg-[var(--canvas)] max-lg:pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            {error && <div role="alert" className="bg-red-100 text-red-900 mb-2 p-2 rounded-lg text-center">{error}</div>}
            <button type={"submit"} className={"btn w-full"} disabled={pending}>
              Расшифровать
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
