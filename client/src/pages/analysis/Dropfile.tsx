import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import {
  SelectAnalysisResultPending,
  sendAnalysisResultFile,
} from "@entities/analysisResult";
import { PDF } from "@shared/ui/Icons";

export const DropFile = ({ onStart, onError }: { onStart: () => void; onError: (message: string) => void }) => {
  const dispatch = useAppDispatch();
  const [uploading, setUploading] = useState(false);
  const loading = useAppSelector(SelectAnalysisResultPending);

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    onStart();
    onError("");
    setUploading(true);
    const action = await dispatch(sendAnalysisResultFile(file));
    setUploading(false);
    if (sendAnalysisResultFile.rejected.match(action)) {
      onError(typeof action.payload === "string" ? action.payload : "Не удалось прочитать PDF.");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: loading,
    onDropRejected: () => {
      onStart();
      onError("Выберите один PDF-файл размером до 10 МБ.");
    },
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024,
  });

  return (
    <div
      className={
        "-mx-[calc(var(--border-width)*1px)] -mt-[calc(var(--border-width)*1px)] relative w-[calc(100%+var(--border-width)*2px)] text-left lg:mx-auto lg:mt-0 lg:w-full"
      }
    >
      <div
        {...getRootProps({ role: "button" })}
        className={`rounded-t-[calc(var(--border-radius)*1px)] lg:rounded-[calc(var(--border-radius)*1px)] border-3 border-orange-600 border-dashed p-4 lg:p-8 cursor-grab lg:mb-5 ${isDragActive ? "bg-orange-600/40" : "bg-orange-400/10"}`}
      >
        <input {...getInputProps({ "aria-label": "Выбрать PDF с анализами" })} />
        {uploading ? (
          <div className={"text-center my-5"}>
            <div>Обработка PDF...</div>
          </div>
        ) : isDragActive ? (
          <p>Перетащите PDF файл сюда...</p>
        ) : (
          <div className={"grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 lg:gap-y-0"}>
            <PDF
              className={"size-10 text-orange-600 lg:row-span-2 lg:text-gray-400 lg:dark:text-gray-200"}
            />
            <p>
              <strong>Перетащите</strong> PDF файл сюда или <strong>нажмите</strong> для выбора
            </p>
            <p className={"col-span-2 text-sm text-gray-500 dark:text-gray-300 lg:col-span-1 lg:col-start-2"}>
              Поддерживаются только PDF файлы (макс. 10MB)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DropFile;
