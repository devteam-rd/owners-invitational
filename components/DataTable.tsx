import type { ReactNode } from "react";

export type Column<Row> = {
  header: string;
  cell: (row: Row) => ReactNode;
  className?: string;
};

export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  caption,
}: {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row, index: number) => string;
  caption: string;
}) {
  return (
    <div>
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left text-base">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-ink/20">
              {columns.map((column) => (
                <th
                  key={column.header}
                  scope="col"
                  className="px-3 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={rowKey(row, index)}
                className="border-b border-line align-top"
              >
                {columns.map((column) => (
                  <td
                    key={column.header}
                    className={`px-3 py-4 text-ink ${column.className ?? ""}`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden">
        {rows.map((row, index) => (
          <li key={rowKey(row, index)} className="border border-line bg-paper px-4 py-4">
            <p className="sr-only">{caption}</p>
            <dl className="space-y-2">
              {columns.map((column, columnIndex) => (
                <div
                  key={column.header}
                  className={
                    columnIndex === 0
                      ? ""
                      : "grid grid-cols-[6.25rem_minmax(0,1fr)] items-baseline gap-3"
                  }
                >
                  <dt
                    className={
                      columnIndex === 0
                        ? "sr-only"
                        : "text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted"
                    }
                  >
                    {column.header}
                  </dt>
                  <dd
                    className={
                      columnIndex === 0
                        ? "font-medium leading-snug text-ink"
                        : "text-ink"
                    }
                  >
                    {column.cell(row)}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
