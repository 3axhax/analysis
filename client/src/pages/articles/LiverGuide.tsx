import { Link } from "react-router-dom";
import { pointPath } from "@shared/catalog/article-routes.mjs";

import {
  liverTests,
  liverLink,
  liverSources,
  type LiverTest,
} from "./liver-data";
export function TestLink({ test }: { test: LiverTest }) {
  return (
    <Link className={liverLink} to={pointPath(test)}>
      {liverTests[test][0]}
    </Link>
  );
}
export function LiverImage({ test }: { test?: LiverTest }) {
  const [, file, alt] = test
    ? liverTests[test]
    : [
        "",
        "liver",
        "Печень с желчным пузырём и пробирка крови для биохимического анализа",
      ];
  const path = "/images/liver/" + file;
  return (
    <img
      className="mx-auto block h-auto w-full max-w-3xl rounded-xl"
      src={path + "-1200.webp"}
      srcSet={
        path +
        "-480.webp 480w, " +
        path +
        "-800.webp 800w, " +
        path +
        "-1200.webp 1200w"
      }
      sizes="(min-width: 1024px) 280px, (max-width: 816px) calc(100vw - 32px), 768px"
      width={1200}
      height={675}
      alt={alt}
      loading={test ? "lazy" : "eager"}
      decoding="async"
    />
  );
}

export function LiverSources({
  items,
}: {
  items: (keyof typeof liverSources)[];
}) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((key) => {
        const [label, url] = liverSources[key];
        return (
          <li key={key}>
            <a className={liverLink} href={url}>
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
