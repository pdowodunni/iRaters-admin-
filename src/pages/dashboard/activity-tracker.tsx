// src/pages/dashboard/ActivityLogPage.tsx
import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import { DocumentDownload, Eye, FilterLines } from "../../assets/icons";

type Activity = {
  id: string;
  adminEmail: string;
  action: string;
  timestamp: string; // ISO
  transactionId?: string;
};

export default function ActivityLogPage() {
  // 1. Mock data
  const data = useMemo<Activity[]>(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        id: `act-${i + 1}`,
        adminEmail: "admin@iraters.com",
        action: [
          "Logged in",
          "Approved Order",
          "Changed BTC rate",
          "Rejected Order",
        ][i % 4],
        timestamp: "2025-06-26T09:21:00",
        transactionId: i % 2 === 0 ? `#ORD3722${i}` : undefined,
      })),
    []
  );

  // 2. Columns
  const columns = useMemo<ColumnDef<Activity>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "adminEmail",
        header: "Admin Email",
        cell: ({ getValue }) => (
          <span className="text-blue-600 underline">{getValue<string>()}</span>
        ),
      },
      {
        accessorKey: "action",
        header: "Action Performed",
      },
      {
        accessorKey: "timestamp",
        header: "Timestamp",
        cell: ({ getValue }) => {
          const d = new Date(getValue<string>());
          return (
            d.toLocaleDateString(undefined, {
              month: "long",
              day: "numeric",
              year: "numeric",
            }) +
            " " +
            d.toLocaleTimeString(undefined, {
              hour: "numeric",
              minute: "2-digit",
            })
          );
        },
      },
      {
        id: "tx",
        header: "Transactions",
        cell: ({ row }) => row.original.transactionId ?? "—",
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <Link
            to={`/activity/${row.original.id}`}
            aria-label="View activity detail"
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye />
          </Link>
        ),
        size: 48,
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // 3. Render
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Activity Log</h2>

      <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
        <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
          <FilterLines />
          <span>Filters</span>
        </button>
        <button className="flex items-center space-x-1 text-blue-600 hover:underline">
          <DocumentDownload />
          <span>Download All</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-max w-full table-auto text-sm">
          <thead className="bg-gray-50 text-gray-600 font-semibold">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th key={h.id} className="px-4 py-3 whitespace-nowrap">
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-4 py-3 whitespace-nowrap text-gray-700"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
