
import type { Table } from "@tanstack/react-table";


export function exportAllRowToCsv<T>(
  table: Table<T>,
  fileName = "data.csv",
  columnsToExport?: string[]
) {
  const headerGroups = table.getHeaderGroups();
  if (!headerGroups.length) return;

  const allHeaders = headerGroups[0].headers;


  let exportHeaders = allHeaders.filter(
    (h) => h.id !== "select" && h.id !== "actions"
  );


  if (columnsToExport) {
    exportHeaders = exportHeaders.filter((h) =>
      columnsToExport.includes(h.id)
    );
  }
  if (!exportHeaders.length) return;


  const headers = exportHeaders.map((h) => {
    const def = h.column.columnDef.header;
    if (typeof def === "string") return def;
    if (typeof def === "function") return String(def(h.getContext()));
    return String(h.id);
  });


  const rows = table.getRowModel().rows.map((row) =>
    exportHeaders.map((h) => {
      // try to get via table API first
      let v: unknown;
      try {
        v = row.getValue(h.id);
      } catch {
        // fallback to row.original if accessor missing
        // @ts-expect-error generic
        v = (row.original as any)?.[h.id];
      }
      return csvCell(v);
    })
  );

  const csv = [headers.map(csvCell).join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

function csvCell(v: unknown): string {
  if (v == null) return "";
  let s = typeof v === "object" ? JSON.stringify(v) : String(v);
  if (s.includes('"') || s.includes(",") || s.includes("\n")) {
    s = `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}
