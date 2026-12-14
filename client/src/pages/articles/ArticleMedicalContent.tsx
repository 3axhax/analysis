import type { ArticleCatalog, ArticlePoint } from "@shared/catalog/article-catalog";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import content from "@shared/config/article-medical-content.json";

interface MedicalContent {
  source: string;
  low: string;
  high: string;
  related: string[];
  note: string;
}
const points: Record<string, MedicalContent> = content.points;
const sources: Record<string, { name: string; url: string }> = content.sources;
const linkClass = "text-cyan-800 underline underline-offset-2 dark:text-cyan-200";

export function ArticleMedicalSources({ alias }: { alias: string }) {
  const entry = points[alias];
  const source = entry && sources[entry.source];
  return source ? <ul className="list-disc space-y-2 pl-5"><li>
    <a href={source.url} className={linkClass} target="_blank" rel="noopener noreferrer">{source.name}</a> — пояснения к оценке результата.
  </li></ul> : null;
}

export function ArticleMedicalChanges({ point }: { point: ArticlePoint }) {
  const entry = points[point.alias];
  if (!entry) return null;
  const source = sources[entry.source];
  return <div className="space-y-4">
    {entry.low && <div className="space-y-3">
      <h3 className="text-xl font-medium">Если показатель снижен</h3>
      <ul className="list-disc space-y-2 pl-5"><li>{entry.low}</li></ul>
    </div>}
    {entry.high && <div className="space-y-3">
      <h3 className="text-xl font-medium">Если показатель повышен</h3>
      <ul className="list-disc space-y-2 pl-5"><li>{entry.high}</li></ul>
    </div>}
    {entry.note && <p>{entry.note}</p>}
    <p><a href={source.url} className={linkClass} target="_blank" rel="noopener noreferrer">{source.name}</a>.</p>
  </div>;
}

export function ArticleCompanionTests({ point, catalog }: { point: ArticlePoint; catalog: ArticleCatalog }) {
  const entry = points[point.alias];
  const related = entry?.related.flatMap(alias => {
    const candidate = catalog.points.find(p => p.alias === alias);
    return candidate ? [candidate] : [];
  }) ?? [];
  return <div className="space-y-4">
    <p>Сравнивайте результат с референсом для своего возраста, пола, биоматериала и единицы измерения. Учитывайте метод лаборатории, подготовку к анализу и принимаемые препараты.</p>
    {related.length > 0 && <>
      <p>Связанные показатели, которые помогают разобраться в контексте результата:</p>
      <ul className="list-disc space-y-2 pl-5">{related.map(candidate => <li key={candidate.id}>
        <a href={pointPath(candidate.alias)} className={linkClass}>{candidate.name}</a>
      </li>)}</ul>
      <p>Этот список помогает сопоставить уже имеющиеся результаты. Необходимость дополнительных исследований обсудите с врачом.</p>
    </>}
    <p><a href="#point-general-source" className={linkClass}>Как понимать результаты лабораторных исследований</a>.</p>
  </div>;
}
