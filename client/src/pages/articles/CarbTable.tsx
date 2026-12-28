import type { ReactNode } from "react";

export function CarbTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: readonly string[];
  rows: ReadonlyArray<readonly ReactNode[]>;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-cyan-800/25">
      <table className="block w-full text-left text-base leading-6 wrap-anywhere md:table md:table-fixed">
        <caption className="block bg-cyan-900 px-4 py-3 text-left font-semibold text-white md:table-caption">
          {caption}
        </caption>
        <thead className="sr-only bg-cyan-800 text-white md:not-sr-only md:table-header-group">
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col" className="p-3 align-top">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-cyan-800/20 md:table-row-group">
          {rows.map(([first, ...rest], i) => (
            <tr
              key={i}
              className="block pb-3 even:bg-cyan-50 md:table-row dark:even:bg-cyan-950"
            >
              <th
                scope="row"
                className="block px-3 pt-3 align-top text-cyan-900 md:table-cell md:pb-3 dark:text-cyan-200"
              >
                <span className="mr-1 md:hidden" aria-hidden="true">
                  {headers[0]} —
                </span>
                {first}
              </th>
              {rest.map((cell, j) => (
                <td
                  key={headers[j + 1]}
                  className="block px-3 pt-2 align-top md:table-cell md:py-3"
                >
                  <span
                    aria-hidden="true"
                    className="block text-sm font-medium text-cyan-800 md:hidden dark:text-cyan-200"
                  >
                    {headers[j + 1]}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
