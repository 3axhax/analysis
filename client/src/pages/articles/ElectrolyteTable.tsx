import { Fragment, type ComponentProps, type ReactNode } from "react";
import { CarbTable } from "./CarbTable";
const markers = {
  "↑": [
    "выше референсного интервала",
    "text-xl text-orange-800 dark:text-orange-300",
  ],
  "↓": [
    "ниже референсного интервала",
    "text-xl text-blue-800 dark:text-blue-300",
  ],
  Н: [
    "в пределах референсного интервала",
    "text-green-700 dark:text-green-400",
  ],
};

function formatCell(cell: ReactNode) {
  if (typeof cell !== "string") return cell;
  return cell.split("\n").map((line, i) => {
    const mark = line.slice(-1);
    return (
      <Fragment key={i}>
        {i > 0 && <br />}
        {(mark === "↑" || mark === "↓" || mark === "Н") &&
        line.endsWith(" " + mark) ? (
          <>
            {line.slice(0, -2)}&nbsp;
            <span
              role="img"
              aria-label={markers[mark][0]}
              className={"font-bold " + markers[mark][1]}
            >
              {mark}
            </span>
          </>
        ) : (
          line
        )}
      </Fragment>
    );
  });
}
export function ElectrolyteTable({
  rows,
  ...props
}: ComponentProps<typeof CarbTable>) {
  const showLegend = rows.some((row) =>
    row.some((cell) => typeof cell === "string" && / [↑↓Н]$/m.test(cell)),
  );
  return (
    <div className="space-y-3 md:[&_table]:table-auto md:[&_th:first-child]:w-px md:[&_th:first-child]:whitespace-nowrap">
      <CarbTable {...props} rows={rows.map((row) => row.map(formatCell))} />
      {showLegend && (
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          {(["↑", "↓", "Н"] as const).map((mark) => (
            <span key={mark} className="inline-flex items-center gap-1">
              <strong aria-hidden="true" className={markers[mark][1]}>
                {mark}
              </strong>{" "}
              — {markers[mark][0]}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
