import { AnalysisIntro } from "./AnalysisIntro";
import {
  ThyroidImage,
  ThyroidFeedback,
  ThyroidConversion,
} from "./ThyroidFigures";
import { hormones } from "./thyroid-hormones";
import { markers } from "./thyroid-markers";
import { thyroidTests, isThyroidTest } from "./thyroid-data";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { labPointContent } from "./lab-point-content";

import { newTab } from "./article-link-target";

const entries = { ...hormones, ...markers };
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
export function thyroidPointContent(
  point: ArticlePoint,
  existingSources: string[],
) {
  const { alias } = point;
  if (!isThyroidTest(alias)) return;
  const entry = entries[alias];
  return labPointContent(
    point,
    existingSources,
    entry,
    articleSeo[`/pokazateli/${alias}`].updated,
    <>
      <AnalysisIntro image={<ThyroidImage test={alias} />}>
        <p>{entry.intro}</p>
      </AnalysisIntro>
      {alias === "tsh" ? (
        <ThyroidFeedback />
      ) : alias === "ft3" || alias === "ft4" ? (
        <ThyroidConversion />
      ) : null}
      <Link
        {...newTab}
        className={link}
        to={groupPath("gormony") + "#comparison"}
      >
        Как сопоставить ТТГ и свободные Т4 и Т3
      </Link>
    </>,
    Object.entries(thyroidTests).filter(
      ([id]) =>
        id !== alias &&
        (["tsh", "ft4"].includes(id) ||
          (alias.startsWith("antibod")
            ? id.startsWith("antibod")
            : id === "ft3" || id === "antibody-to-thyroid-peroxidase")),
    ),
  );
}
