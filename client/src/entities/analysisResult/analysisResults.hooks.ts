import { useAppDispatch } from "@shared/store/hooks.ts";
import { useEffect } from "react";
import { getAnalysisResult } from "./model/extraReducers";

export const useAnalysisResultsLoad = (resultId: string) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAnalysisResult(resultId));
  }, [dispatch, resultId]);
};
