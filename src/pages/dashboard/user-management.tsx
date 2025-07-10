// src/pages/dashboard/UserManagement.tsx
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Menu } from "@headlessui/react";
import { Ellipses, Eye, FilterLines } from "../../assets/icons";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  transactions: number;
  joinedAt: string; // ISO datetime
  kycStatus: "Verified" | "Pending" | "Unverified";
};

export default function UserManagementPage() {
  // 1. mock data
  const data = useMemo<User[]>(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: `usr-${i + 1}`,
        name: "Jemimah Darlington",
        email: "jemimahdarlington@gmail.com",
        phone: "08012345678",
        transactions: 500_000,
        joinedAt: "2025-05-31T10:45:00",
        kycStatus: ["Verified", "Pending", "Unverified"][
          i % 3
        ] as User["kycStatus"],
      })),
    []
  );

  // 2. column definitions
  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ getValue }) => (
          <span className="font-medium">{getValue<string>()}</span>
        ),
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
        accessorKey: "transactions",
        header: "Transactions",
        cell: ({ getValue }) => Number(getValue<number>()).toLocaleString(),
      },
      {
        accessorKey: "joinedAt",
        header: "Date Joined",
        cell: ({ getValue }) =>
          new Date(getValue<string>()).toLocaleDateString(undefined, {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }) +
          " " +
          new Date(getValue<string>()).toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
          }),
      },
      {
        id: "kycStatus",
        header: "KYC Status",
        cell: ({ row }) => {
          const status = row.original.kycStatus;
          const colors = {
            Verified: "bg-green-100 text-green-800",
            Pending: "bg-yellow-100 text-yellow-800",
            Unverified: "bg-gray-200 text-gray-600",
          } as const;
          return (
            <span
              className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status]}`}
            >
              {status}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex items-center justify-end space-x-2">
            {/* View details */}
            <Link
              to={`/users/${row.original.id}`}
              className="p-1 hover:bg-gray-100 rounded"
              aria-label="View user details"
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
                        className={`w-full text-left px-4 py-2 text-sm ${
                          active ? "bg-gray-100" : ""
                        }`}
                        onClick={() => console.log(action, row.original.id)}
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

  // 3. render
  return (
    <div className="w-full space-y-6">
      <h2 className="text-xl font-semibold">Users List</h2>

      <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
        <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
          <FilterLines />
          <span>Filters</span>
        </button>
        <Link
          to="/users/new"
          className="inline-flex items-center space-x-1 px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
        >
          <span className="text-xl">+</span>
          <span>Add New User</span>
        </Link>
      </div>

      <div className="table-wrapper overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-max w-full table-auto text-sm">
          <thead className="bg-gray-50 text-left text-gray-600 font-semibold">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 whitespace-nowrap">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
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
