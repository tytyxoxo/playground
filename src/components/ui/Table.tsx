import React from "react";

interface TableColumn<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  className?: string;
}

export function Table<T extends object>({ columns, data, className = "" }: TableProps<T>) {
  return (
    <div className={`w-full overflow-auto ${className}`}>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-neutral-200">
            {columns.map((col, i) => (
              <th
                key={i}
                className={`py-3 px-4 text-xs font-medium text-neutral-500 uppercase tracking-wider whitespace-nowrap ${col.className ?? ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-neutral-50 transition-colors">
              {columns.map((col, j) => (
                <td key={j} className={`py-3 px-4 text-neutral-700 whitespace-nowrap ${col.className ?? ""}`}>
                  {typeof col.accessor === "function"
                    ? col.accessor(row)
                    : (row[col.accessor] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="py-10 text-center text-neutral-400 text-sm">
                No data to display.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
