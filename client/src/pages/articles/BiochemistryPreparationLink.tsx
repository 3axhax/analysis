import { Link } from "react-router-dom";
import { guidePath } from "@shared/catalog/article-routes.mjs";
import { newTab } from "./article-link-target";

export function BiochemistryPreparationLink({ children }: { children: string }) {
  return (
    <Link
      {...newTab}
      className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
      to={guidePath("podgotovka-k-biohimicheskomu-analizu-krovi")}
    >
      {children}
    </Link>
  );
}
