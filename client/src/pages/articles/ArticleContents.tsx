export function ArticleContents({
  sections,
}: {
  sections: readonly (readonly string[])[];
}) {
  return (
    <nav
      aria-label="Содержание статьи"
      className="text-left leading-7 wrap-anywhere rounded-xl border border-cyan-800/20 p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
    >
      <p className="mb-3 text-lg font-medium">Содержание</p>
      <ol className="list-none space-y-2 p-0">
        {sections.map(([id, label]) => (
          <li key={id}>
            <a
              href={"#" + id}
              className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
