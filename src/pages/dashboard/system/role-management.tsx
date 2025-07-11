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
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Role Management</p>
          <div className="flex justify-center gap-5 items-center">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
              <FilterLines />
              <span className="text-[14px] font-quicksand-Semibold">
                Filters
              </span>
            </button>
            <button className="flex items-center space-x-1 p-3 border border-[#D0D5DD] rounded-[8px] hover:bg-gray-50">
              <DownloadCloud />
              <span className="text-[14px] font-quicksand-Semibold">
                Export
              </span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-[1100px] text-sm w-full">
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
