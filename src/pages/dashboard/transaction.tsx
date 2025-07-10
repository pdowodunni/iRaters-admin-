import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import { Menu } from "@headlessui/react";
import { DownloadCloud, Ellipses, Eye, FilterLines } from "../../assets/icons";

type Tx = {
  id: string;
  name: string;
  type: string;
  method: string;
  amount: number;
  datetime: string; // ISO
  status: "Success" | "Pending" | "Failed";
};

export default function TransactionsPage() {
  // 1. Mock data
  const data = useMemo<Tx[]>(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: `tx-${i + 1}`,
        name: "Jemimah Darlington",
        type: ["Buy BTC", "Buy ETH", "Buy USDT", "Sell USDT"][i % 4],
        method: ["Bank Transfer", "Wallet", "Credit Card", "Debit Card"][i % 4],
        amount: [12_000_000, 10_500_000, 9_700_000, 5_600_000][i % 4],
        datetime: "2025-05-31T10:45:00",
        status: ["Success", "Failed", "Pending"][i % 3] as Tx["status"],
      })),
    []
  );

  // 2. Columns
  const columns = useMemo<ColumnDef<Tx>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      { accessorKey: "name", header: "User’s Name" },
      { accessorKey: "type", header: "Transaction Type" },
      { accessorKey: "method", header: "Method" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ getValue }) =>
          `₦${Number(getValue<number>()).toLocaleString()}`,
      },
      {
        accessorKey: "datetime",
        header: "Date & Time",
        cell: ({ getValue }) => {
          const d = new Date(getValue<string>());
          return (
            d.toLocaleDateString(undefined, {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            }) +
            " " +
            d.toLocaleTimeString(undefined, {
              hour: "2-digit",
              minute: "2-digit",
            })
          );
        },
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const s = row.original.status;
          const colors = {
            Success: "bg-green-100 text-green-800",
            Pending: "bg-yellow-100 text-yellow-800",
            Failed: "bg-red-100 text-red-800",
          } as const;
          return (
            <span className={`px-2 py-1 text-xs rounded-full ${colors[s]}`}>
              {s}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex items-center justify-end space-x-2">
            {/* View */}
            <Link
              to={`/transactions/${row.original.id}`}
              aria-label="View transaction"
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Eye />
            </Link>

            {/* Dropdown */}
            <Menu as="div" className="relative">
              <Menu.Button className="p-1 hover:bg-gray-100 rounded">
                <Ellipses />
              </Menu.Button>
              <Menu.Items className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10">
                {["Suspend", "Reinstate", "Ban", "Restrict"].map((action) => (
                  <Menu.Item key={action}>
                    {({ active }) => (
                      <button
                        onClick={() => console.log(action, row.original.id)}
                        className={`block w-full text-left px-4 py-2 text-sm ${
                          active ? "bg-gray-100" : ""
                        }`}
                      >
                        {action}
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </Menu.Items>
            </Menu>
          </div>
        ),
        size: 80,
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
      <h2 className="text-xl font-semibold">Transactions</h2>

      <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
        <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
          <FilterLines />
          <span>Filters</span>
        </button>
        <button className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
          <DownloadCloud />
          <span>Export</span>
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
