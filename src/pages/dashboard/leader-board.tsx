import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";

type User = {
  rank: number;
  userId: string;
  email: string;
  phone: string;
  amount: number;
};

const Leaderboard = () => {
  const data = useMemo<User[]>(
    () =>
      Array.from({ length: 9 }).map((_, i) => ({
        rank: i + 1,
        userId: "usr__8Xf92LPtq7",
        email: "jemimahdarlington@gmail.com",
        phone: "08012345678",
        amount: [
          12000000, 10500000, 9700000, 5600000, 4000000, 2000000, 500000,
          500000, 500000,
        ][i],
      })),
    []
  );

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" />,
        cell: () => <input type="checkbox" />,
      },
      {
        accessorKey: "rank",
        header: "Rank",
        cell: ({ row }) => {
          const rank = row.original.rank;
          return rank === 1
            ? "🥇"
            : rank === 2
            ? "🥈"
            : rank === 3
            ? "🥉"
            : rank;
        },
      },
      {
        accessorKey: "userId",
        header: "User ID",
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "phone",
        header: "Phone Number",
      },
      {
        accessorKey: "amount",
        header: "Total Amount Spent",
        cell: ({ getValue }) => `₦${Number(getValue()).toLocaleString()}`,
      },
      {
        id: "actions",
        header: "Action",
        cell: () => (
          <button className="text-sm text-blue-600 hover:underline">👁</button>
        ),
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
    <div className="overflow-x-auto h-[200vh]">
      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Top Users</h3>
          <button className="text-sm text-gray-500 flex items-center space-x-1">
            <span>Filters</span>
            <span>⚙️</span>
          </button>
        </div>

        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-600 font-semibold">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th className="px-4 py-2" key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-2">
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
};

export default Leaderboard;
