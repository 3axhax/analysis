export function LipidFoodTable({
  columns,
  rows,
}: {
  columns: [string, string];
  rows: [string, string][];
}) {
  return (
    <table className="w-full table-fixed text-left text-sm leading-snug [overflow-wrap:anywhere] sm:text-base">
      <thead className="bg-cyan-900 text-white">
        <tr>
          {columns.map((label) => (
            <th key={label} scope="col" className="p-2 sm:p-3">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([item, detail]) => (
          <tr key={item} className="border-b border-cyan-700/25 align-top">
            <th scope="row" className="p-2 font-medium sm:p-3">
              {item}
            </th>
            <td className="p-2 sm:p-3">{detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
