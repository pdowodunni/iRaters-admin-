import React, { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import { StatBox } from "../../components/shared/stat-box";
import { DocumentDownload, FilterLines } from "../../assets/icons";

type Report = {
  id: string;
  type: string;
  description: string;
  date: string; // YYYY-MM-DD
};

export default function ReportsPage() {
  // --- stats for top row
  const stats = [
    { label: "Total Transactions", value: 7265, change: 11.01 },
    { label: "New Signups", value: 3671, change: -0.03 },
    { label: "Active Users", value: 256, change: 15.03 },
    { label: "Completed Payouts", value: 20, change: 6.08 },
  ];

  // --- mock table data
  const data = useMemo<Report[]>(
    () => [
      {
        id: "r1",
        type: "Transactions",
        description: "BTC Sell, Withdrawals",
        date: "2025-04-31",
      },
      {
        id: "r2",
        type: "User Activity",
        description: "Login, Verification",
        date: "2025-05-01",
      },
      {
        id: "r3",
        type: "Payout Summary",
        description: "All banks",
        date: "2025-05-31",
      },
    ],
    []
  );

  // --- column definitions
  const columns = useMemo<ColumnDef<Report>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "type",
        header: "Report Type",
      },
      {
        accessorKey: "description",
        header: "Description",
      },
      {
        accessorKey: "date",
        header: "Date",
      },
      {
        id: "action",
        header: "Action",
        cell: () => (
          <button
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Download report"
          >
            <DocumentDownload />
          </button>
        ),
        size: 56,
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatBox
            key={i}
            label={s.label}
            value={s.value}
            changePercent={s.change}
          />
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex justify-end items-center space-x-4">
        <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
          <FilterLines />
          <span>Filter</span>
        </button>
        <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none">
          <option>7 days</option>
          <option>14 days</option>
          <option>30 days</option>
          <option>90 days</option>
        </select>
      </div>

      {/* Reports Table */}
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
