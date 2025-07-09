// src/pages/dashboard/RoleManagement.tsx
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import { DownloadCloud, Edit, FilterLines } from "../../../assets/icons";

type Role = {
  id: string;
  name: string;
  userCount: number;
  permissions: string;
  createdOn: string; // ISO date
};

export default function RoleManagementPage() {
  // 1. MOCK DATA
  const data = useMemo<Role[]>(
    () => [
      {
        id: "r1",
        name: "Super Admin",
        userCount: 2,
        permissions: "All permissions",
        createdOn: "2025-05-31",
      },
      {
        id: "r2",
        name: "Finance Manager",
        userCount: 4,
        permissions: "Transaction, Reports",
        createdOn: "2025-05-31",
      },
      {
        id: "r3",
        name: "Support Staff",
        userCount: 5,
        permissions: "Tickets, View-only Transaction",
        createdOn: "2025-05-31",
      },
      {
        id: "r4",
        name: "Admin Editor",
        userCount: 3,
        permissions: "Update Announcements",
        createdOn: "2025-05-31",
      },
      {
        id: "r5",
        name: "Auditor",
        userCount: 2,
        permissions: "Read-only access to reports",
        createdOn: "2025-05-31",
      },
    ],
    []
  );

  // 2. COLUMN DEFINITIONS
  const columns = useMemo<ColumnDef<Role>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "name",
        header: "Role Name",
        cell: ({ getValue }) => (
          <span className="font-medium">{getValue<string>()}</span>
        ),
      },
      {
        accessorKey: "userCount",
        header: "No. of Users",
        cell: ({ getValue }) => getValue<number>(),
      },
      {
        accessorKey: "permissions",
        header: "Permission Summary",
      },
      {
        accessorKey: "createdOn",
        header: "Created On",
        cell: ({ getValue }) =>
          new Date(getValue<string>()).toLocaleDateString(undefined, {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }),
      },
      {
        id: "actions",
        header: "Action",
        cell: () => (
          <button
            aria-label="Edit role"
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Edit />
          </button>
        ),
        size: 64,
      },
    ],
    []
  );

  // 3. TABLE INSTANCE
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // 4. RENDER
  return (
    <div className="w-full space-y-6">
      {/* Header with title + controls */}
      <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold">Role Management</h2>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
            <FilterLines />
            <span>Filters</span>
          </button>
          <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
            <DownloadCloud />
            <span>Assign Role</span>
          </button>
        </div>
      </div>

      {/* Table */}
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
