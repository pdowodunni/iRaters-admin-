// src/components/TransactionsTable.tsx
import React, { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";

export interface Transaction {
  id: string;
  name: string;
  type: string;
  method: string;
  amount: number;
  date: string;
  status: "Completed" | "Pending" | "Failed";
}

const mockData: Transaction[] = [
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "Completed",
  },
];

export function TransactionsTable() {
  const data = useMemo(() => mockData, []);
  const columns = useMemo<ColumnDef<Transaction>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-125 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-125 mx-auto" />,
        size: 48,
      },
      { accessorKey: "name", header: "User’s Name" },
      { accessorKey: "type", header: "Type" },
      { accessorKey: "method", header: "Payment Method" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ getValue }) => Number(getValue<number>()).toLocaleString(),
      },
      { accessorKey: "date", header: "Date" },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const s = row.original.status;
          const colors = {
            Completed: "bg-green-100 text-green-800",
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
        cell: () => <span className="text-gray-500">⋮</span>,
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

  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Transactions</p>
          {/* replace with your Filter & View All */}
        </div>

        <div className="w-full overflow-x-auto">
          <table className="min-w-[1100px] text-sm">
            <thead className="bg-gray-100 text-left text-gray-600 font-semibold">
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

            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3 whitespace-nowrap text-gray-700"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
