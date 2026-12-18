import { useRef, useState } from "react";

const examples = [
  { id: "cbc", title: "Общий анализ крови", pages: 2 },
  { id: "combined", title: "Общий анализ крови и биохимия", pages: 3 },
];

function Example({ example }: { example: typeof examples[number] }) {
  const base = `/report-examples/${example.id}`;
  return (
    <>
      <div tabIndex={0} role="region" aria-label="Страницы отчёта"
        className="min-h-0 overflow-auto overscroll-contain bg-slate-100 p-2 sm:p-4 dark:bg-slate-800">
        {Array.from({ length: example.pages }, (_, i) => (
          <img key={i} src={`${base}-${i + 1}.webp`} width={1300} height={1839}
            alt={`${example.title}, страница ${i + 1} из ${example.pages}`}
            className="w-full bg-white shadow-sm not-first:mt-3" />
        ))}
      </div>
      <div className="flex shrink-0 items-center justify-between gap-2 p-3">
        <a href={`${base}.pdf`} target="_blank" rel="noopener noreferrer"
          className="p-2 text-sm text-cyan-800 bg-underline-hover dark:text-cyan-200">Открыть PDF</a>
        <a href={`${base}.pdf`} download={`proanalize-${example.id}.pdf`}
          className="rounded-lg bg-cyan-800 px-4 py-3 text-sm font-medium text-white hover:bg-cyan-900">
          Скачать пример в PDF
        </a>
      </div>
    </>
  );
}

function Preview({ example }: { example: typeof examples[number] }) {
  return (
    <span aria-hidden="true" className="relative block h-40 overflow-hidden bg-cyan-50 px-5 pt-4 dark:bg-cyan-950">
      <img src={`/report-examples/${example.id}-preview.webp`} alt="" loading="lazy"
        width={560} height={310}
        className="mx-auto h-full w-full max-w-72 rounded-t bg-white object-cover object-top shadow-md transition-transform motion-safe:group-hover:-translate-y-1" />
      <span className="absolute right-3 bottom-3 rounded-full bg-cyan-800 p-2 text-white shadow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M7 10h6M10 7v6" />
        </svg>
      </span>
    </span>
  );
}

export function AnalysisExamples() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const move = (step: number) => setIndex(current =>
    current === null ? null : (current + step + examples.length) % examples.length);
  const control = "size-11 shrink-0 cursor-pointer rounded-full text-2xl hover:bg-cyan-50 dark:hover:bg-cyan-900";

  return (
    <section id="examples" tabIndex={-1} aria-labelledby="examples-title" className="mb-5 w-full scroll-mt-24 text-gray-800 lg:w-8/12 dark:text-gray-100">
      <h2 id="examples-title" className="text-[24px] font-light font-sans text-gray-900 dark:text-white mb-4">Пример отчёта нашего сервиса</h2>
      <p className="mb-4">Посмотрите пример отчета, сформированный сервисом</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {examples.map((example, i) => (
          <button key={example.id} type="button" aria-haspopup="dialog"
            onClick={() => { setIndex(i); dialog.current?.showModal(); }}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-cyan-800/25 bg-white text-left hover:border-cyan-600 hover:shadow-md dark:border-cyan-700 dark:bg-gray-900">
            <span className="w-full"><Preview example={example} /></span>
            <span className="w-full flex-1 bg-gradient-to-r from-cyan-800 via-cyan-500 to-cyan-800 bg-[length:300%_100%] p-4 text-white transition-all duration-400 group-hover:bg-right-top">
              <strong className="block">{example.title}</strong>
              <span className="mt-1 block text-sm">PDF · {example.pages} страницы</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="report-title" onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        className="m-auto w-[94vw] max-w-2xl rounded-2xl bg-white p-0 text-left text-gray-900 shadow-xl backdrop:bg-slate-950/60 dark:bg-gray-900 dark:text-gray-100">
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex shrink-0 items-center gap-1 border-b border-gray-200 p-2 dark:border-gray-700">
            <button type="button" className={control} aria-label="Закрыть" onClick={() => dialog.current?.close()}>×</button>
            <h3 id="report-title" aria-live="polite" className="flex-1 text-sm font-semibold sm:text-base">
              {index !== null && examples[index].title}
            </h3>
            <button type="button" className={control} aria-label="Предыдущий пример" onClick={() => move(-1)}>‹</button>
            <span className="text-sm">{index === null ? 0 : index + 1}/{examples.length}</span>
            <button type="button" className={control} aria-label="Следующий пример" onClick={() => move(1)}>›</button>
          </div>
          {index !== null && <Example key={index} example={examples[index]} />}
        </div>
      </dialog>
    </section>
  );
}
