import { isAxiosError } from "axios";
import { trackFormStage } from "@shared/config/metrica";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "@shared/store";
import Request from "@shared/transport/RestAPI.ts";
import { HandlerAxiosError } from "@shared/transport/RequestHandlersError.ts";
import { setPending } from "@entities/analysisResult";

function validationMessage(code: unknown) {
  switch (code) {
    case "invalid_age_or_gender":
      return "Проверьте пол и возраст на дату сдачи анализа.";
    case "duplicate_point":
      return "Один показатель указан дважды. Удалите повтор.";
    case "invalid_source_value":
      return "Проверьте числовые значения показателей.";
    case "invalid_source_unit_text":
    case "source_unit_not_allowed":
    case "unknown_point_or_unit":
      return "Проверьте выбранные показатели и единицы измерения.";
    default:
      return "Проверьте возраст, пол и введённые показатели. За один раз можно отправить до 200 показателей.";
  }
}

export const sendAnalysisData = createAsyncThunk(
  "analysisResult/sendData",
  async (_, { getState, dispatch, rejectWithValue }) => {
    const state = getState() as RootState;
    if (!state.analysisResult.pending) {
      try {
        dispatch(setPending(true));
        const gender = state.analysisResult.preparedData.gender;
        const ageInDays = state.analysisResult.preparedData.ageInDays;
        const pointData = state.analysisResult.preparedData.pointData;
        const response = await Request.post("/result/save", {
          gender,
          ageInDays,
          pointData: Object.values(pointData).map(
            ({ name, value, units, sourceUnitText }) => ({
              name,
              value,
              units,
              ...(sourceUnitText === undefined ? {} : { sourceUnitText }),
            }),
          ),
        });
        if (!response.data?.resultId) {
          trackFormStage("form_error");
          return rejectWithValue("Сервер не подтвердил сохранение. Повторите попытку.");
        }
        return response.data;
      } catch (error) {
        if (isAxiosError(error)) {
          if (!error.response && (error.request || ["ERR_NETWORK", "ECONNABORTED", "ETIMEDOUT"].includes(error.code ?? ""))) {
            trackFormStage("form_network_error");
            return rejectWithValue("Не удалось получить ответ. Проверьте подключение к интернету и повторите попытку.");
          }
          if (error.response?.status === 400 || error.response?.status === 422) {
            trackFormStage("form_validation_error");
            return rejectWithValue(validationMessage(error.response.data?.message));
          }
        }
        trackFormStage("form_error");
        return rejectWithValue("Не удалось сохранить результат. Повторите попытку позже.");
      } finally {
        dispatch(setPending(false));
      }
    }
  },
);

export const getAnalysisResult = createAsyncThunk(
  "analysisResult/getData",
  async (resultId: string, { getState, dispatch }) => {
    const state = getState() as RootState;
    if (!state.analysisResult.pending && resultId !== "") {
      try {
        dispatch(setPending(true));
        const response = await Request.post("/result/get", {
          resultId,
        });
        dispatch(setPending(false));
        return response.data;
      } catch (e) {
        dispatch(setPending(false));
        HandlerAxiosError(e);
      }
    }
  },
);

export const sendAnalysisResultFile = createAsyncThunk(
  "analysisResult/sendAnalysisResultFile",
  async (file: File, { dispatch, rejectWithValue }) => {
    dispatch(setPending(true));
    try {
      const response = await Request.post("/result/fromFile", { file });
      if (!Array.isArray(response.data?.findings)) {
        return rejectWithValue("Не удалось прочитать PDF. Попробуйте другой файл или ручной ввод.");
      }
      if (!response.data.findings.length) {
        trackFormStage("pdf_no_points");
        return rejectWithValue("В PDF не удалось распознать показатели. Выберите другой файл или введите значения вручную.");
      }
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && !error.response) {
        return rejectWithValue("Не удалось загрузить PDF. Проверьте подключение к интернету.");
      }
      return rejectWithValue("Не удалось обработать PDF. Повторите попытку позже или введите показатели вручную.");
    } finally {
      dispatch(setPending(false));
    }
  },
  { condition: (_, { getState }) => !(getState() as RootState).analysisResult.pending },
);
