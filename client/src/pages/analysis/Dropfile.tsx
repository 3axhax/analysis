import { useDropzone } from "react-dropzone";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import {
  SelectAnalysisResultError,
  SelectAnalysisResultPending,
  sendAnalysisResultFile,
} from "@entities/analysisResult";
import { PDF } from "@shared/ui/Icons";

export const DropFile = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(SelectAnalysisResultPending);
  const error = useAppSelector(SelectAnalysisResultError);

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    dispatch(sendAnalysisResultFile(file));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024,
  });

  return (
    <div className={"mx-auto text-left relative w-full"}>
      <div
        {...getRootProps({ role: "button" })}
        className={`rounded-[calc(var(--border-radius)*1px)] border-3 border-orange-600 border-dashed p-4 lg:p-8 cursor-grab mb-5 ${isDragActive ? "bg-orange-600/40" : "bg-orange-400/10"}`}
      >
        {error !== "" ? (
          <div className={"bg-red-300 mb-2 p-2 rounded-lg"}>{error}</div>
        ) : null}
        <input {...getInputProps({ "aria-label": "Выбрать PDF с анализами" })} />
        {loading ? (
          <div className={"text-center my-5"}>
            <div>Обработка PDF...</div>
          </div>
        ) : isDragActive ? (
          <p>Перетащите PDF файл сюда...</p>
        ) : (
          <div className={"flex items-center"}>
            <PDF
              className={"size-10 inline mr-3 text-gray-400 dark:text-gray-200"}
            />
            <div>
              <p>Перетащите PDF файл сюда или нажмите для выбора</p>
              <p className={"text-sm text-gray-500 dark:text-gray-300"}>
                Поддерживаются только PDF файлы (макс. 10MB)
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DropFile;
