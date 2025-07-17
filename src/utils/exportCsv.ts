// src/utils/exportCsv.ts
import type { Table, HeaderGroup, Row } from "@tanstack/react-table";

/**
 * Export a @tanstack/react-table Table instance as CSV.
 * @param table         The table returned by useReactTable(...)
 * @param fileName      The desired download filename (defaults to "data.csv")
 * @param columnsToExport  Optional array of column IDs to include (in order).
 *                         If omitted, exports all visible columns.
 */
export function exportTableToCsv<T>(
  table: Table<T>,
  fileName = "data.csv",
  columnsToExport?: string[]
) {
  const headerGroups = table.getHeaderGroups();
  if (headerGroups.length === 0) return;

  // Determine which headers to include
  const allHeaders = headerGroups[0].headers;
  const headers = (
    columnsToExport
      ? allHeaders.filter((h) => columnsToExport.includes(h.id))
      : allHeaders
  ).map((h) => {
    const def = h.column.columnDef.header;
    return typeof def === "string" ? def : String(def(h.getContext()));
  });

  // Extract rows for those same columns
  const rows = table.getRowModel().rows.map((row) => {
    const cells = columnsToExport
      ? columnsToExport.map((colId) => {
          const cell = row.getVisibleCells().find((c) => c.column.id === colId);
          return cell ? cell.getValue() : "";
        })
      : row.getVisibleCells().map((c) => c.getValue());

    return cells.map((v) =>
      v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v)
    );
  });

  // Build CSV
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  // Download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}
