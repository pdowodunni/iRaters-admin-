// src/components/TransactionsTable.tsx
import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import type { StatusBadgeType } from "../../types/dashboard-types";
import StatusBadge from "./status-badge";
import { Ellipses, FilterLines } from "../../assets/icons";
import { useNavigate } from "react-router-dom";
import { routes } from "../../configs/route";

export interface Transaction extends StatusBadgeType {
  id: string;
  name: string;
  type: string;
  method: string;
  amount: number;
  date: string;
}

const mockData: Transaction[] = [
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "success",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "failed",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "cancelled",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "success",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "pending",
  },
  {
    id: "t1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 500_000,
    date: "2025-04-30",
    status: "success",
  },
];

export function TransactionsTable() {
  const data = useMemo(() => mockData, []);
  const columns = useMemo<ColumnDef<Transaction>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" />,
        cell: () => <input type="checkbox" />,
      },
      {
        accessorKey: "name",
        header: "User’s Name",
        cell: ({ row }) => {
          const s = row.original.name;
          return <p className="font-quicksand-bold">{s}</p>;
        },
      },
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
          return <StatusBadge status={s} />;
        },
      },
      {
        id: "actions",
        header: "",
        cell: () => (
          <span className="text-gray-500">
            <Ellipses />
          </span>
        ),
        size: 9,
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Transactions</p>
          <div className="flex justify-center gap-5 items-center">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
              <FilterLines />
              <span>Filters</span>
            </button>
            <button
              className="flex items-center text-primary-2 hover:underline"
              onClick={() => {
                navigate(routes.transactions);
              }}
            >
              <span>View All</span>
            </button>
          </div>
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
