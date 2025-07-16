// src/pages/dashboard/UserManagementPage.tsx
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";
import { Menu } from "@headlessui/react";
import {
  Ellipses,
  Eye,
  FilterLines,
  AddCircle,
  CloseCircle,
  ArrowDown,
} from "../../assets/icons";
import StatusBadge from "../../components/shared/status-badge";
import type { FilterField } from "../../components/shared/filter-panel";
import FilterPanel from "../../components/shared/filter-panel";
// import { users, UserDetails } from "../../data/users";

type UserSummary = Pick<
  UserDetails,
  "id" | "name" | "email" | "phone" | "transactions" | "joinedAt" | "kycStatus"
>;

// src/data/users.ts

export interface UserDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  transactions: number;
  joinedAt: string;
  kycStatus: "verified" | "pending" | "unverified";
  // full details:
  referralCode: string;
  referrals: number;
  registrationDate: string;
  kycDocumentType: string;
  kycApprovalDate: string;
  flagged: boolean;
  accountStatus: "Active" | "Suspended" | "Banned";
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  dateLinked: string;
  lastLogin: string;
  lastIp: string;
}

export const users: UserDetails[] = Array.from({ length: 20 }).map((_, i) => {
  const id = `usr-${i + 1}`;
  return {
    id,
    name: `Jemimah Darlington ${i + 1}`,
    email: `Jemimah Darlington${i + 1}@example.com`,
    phone: `0801234${(5600 + i).toString().padStart(4, "0")}`,
    transactions: 500_000 + i * 1000,
    joinedAt: "2025-05-31T10:45:00",
    kycStatus: ["verified", "pending", "unverified"][i % 3] as any,
    referralCode: `REF${1000 + i}`,
    referrals: i % 10,
    registrationDate: "2025-05-12",
    kycDocumentType: ["NIN", "Passport"][i % 2],
    kycApprovalDate: "2025-06-22",
    flagged: i % 5 === 0,
    accountStatus: ["Active", "Suspended", "Banned"][i % 3] as any,
    bankName: ["Kuda PLC", "GTBank"][i % 2],
    accountNumber: (1234567890 + i).toString(),
    accountHolder: `User ${i + 1}`,
    dateLinked: "2025-06-23",
    lastLogin: "2025-06-30T10:45:00",
    lastIp: `+2348123456${(100 + i).toString().padStart(3, "0")}`,
  };
});

export default function UserManagementPage() {
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  const filterFields: FilterField[] = [
    {
      key: "name",
      label: "User Name",
      type: "text",
    },
    {
      key: "kycStatus",
      label: "KYC Status",
      type: "select",
      options: ["verified", "pending", "unverified"],
    },
    // {
    //   key: "accountStatus",
    //   label: "Account Status",
    //   type: "select",
    //   options: ["Active", "Suspended", "Banned"],
    // },
    // {
    //   key: "bankName",
    //   label: "Bank Name",
    //   type: "select",
    //   options: ["Kuda PLC", "GTBank"],
    // },
  ];


  const rawData = useMemo<UserSummary[]>(
    () =>
      users.map(
        ({ id, name, email, phone, transactions, joinedAt, kycStatus }) => ({
          id,
          name,
          email,
          phone,
          transactions,
          joinedAt,
          kycStatus,
        })
      ),
    []
  );

      const data = useMemo(() => {
        return rawData.filter((row) => {
          if (filters.name && row.name !== filters.name) return false;
          if (filters.kycStatus && row.kycStatus !== filters.kycStatus) return false;
          // if (filters.accountStatus && row.accountStatus !== filters.accountStatus) return false;
          // if (filters.bankName && row.bankName !== filters.bankName) return false;
  
          return true;
        });
      }, [rawData, filters]);

  const columns = useMemo<ColumnDef<UserSummary>[]>(
    () => [
{
  id: "select",
  header: ({ table }) => (
    <input
      type="checkbox"
      checked={table.getIsAllRowsSelected()}
      ref={(el) => {
        if (el) {
          el.indeterminate = table.getIsSomeRowsSelected();
        }
      }}
      onChange={table.getToggleAllRowsSelectedHandler()}
      className="scale-125 mx-auto"
    />
  ),
  cell: ({ row }) => (
    <input
      type="checkbox"
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onChange={row.getToggleSelectedHandler()}
      className="scale-125 mx-auto"
    />
  ),
  size: 48,
},
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ getValue }) => (
          <span className="font-quicksand-bold">{getValue<string>()}</span>
        ),
      },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "phone", header: "Phone Number" },
      {
        accessorKey: "transactions",
        header: "Transactions",
        cell: ({ getValue }) => Number(getValue<number>()).toLocaleString(),
      },
      {
        accessorKey: "joinedAt",
        header: "Date Joined",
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
        cell: ({ row }) => <StatusBadge status={row.original.kycStatus} />,
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex items-center justify-end space-x-2">
            <Link
              to={`/management/user/${row.original.id}`}
              state={users.find((u) => u.id === row.original.id)}
              className="p-1 hover:bg-gray-100 rounded"
              aria-label="View user details"
            >
              <Eye />
            </Link>
            <Menu as="div" className="relative">
              <Menu.Button className="p-1 hover:bg-gray-100 rounded">
                <Ellipses />
              </Menu.Button>
              <Menu.Items className="absolute right-0 mt-2 w-30 bg-white border-[#D5D5D580] rounded shadow-lg z-10">
                {["Suspend", "Reinstate", "Ban", "Restrict"].map((action) => (
                  <Menu.Item key={action}>
                    {({ active }) => (
                      <button
                        onClick={() => console.log(action, row.original.id)}
                        className={`block w-full text-left px-4 py-2.5 text-sm ${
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

  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableSorting: true,
  });

  const [addUser, setAddUser] = useState<boolean>(false);
  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head flex justify-between">
          <p className="text-lg font-semibold">Users List</p>
          <div className="flex items-center space-x-5">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"                           onClick={() => {
                setShowFilter((v) => !v);
              }}>
              <FilterLines />
              <span>Filters</span>
            </button>
            <button
              className="inline-flex items-center space-x-1 p-3 border border-primary-2 text-primary-2 rounded-[8px] font-medium hover:bg-blue-50"
              onClick={() => setAddUser(true)}
            >
              <AddCircle />
              <span className="text-sm">Add New User</span>
            </button>
          </div>
                              {showFilter && (
                                <FilterPanel
                                  fields={filterFields}
                                  setShowFilter={setShowFilter}
                                  initial={filters}
                                  onApply={(vals) => {
                                    setFilters(vals);
                                    setShowFilter(false);
                                  }}
                                  onResetAll={() => setFilters({})}
                                />
                              )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full text-sm">
            <thead className="bg-gray-100 text-left text-gray-600 font-semibold">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    const sortDir = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        className={`px-4 py-3 whitespace-nowrap ${
                          canSort ? "cursor-pointer select-none" : ""
                        }`}
                        onClick={
                          canSort
                            ? header.column.getToggleSortingHandler()
                            : undefined
                        }
                      >
                        <div className="flex font-quicksand-bold text-[15px] items-center gap-2">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {canSort && <ArrowDown />}
                        </div>
                      </th>
                    );
                  })}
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
        {addUser && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-[600px] p-0 relative">
              <div className="w-full border-b-1 border-[#EAECF0] flex items-center justify-between mb-4 px-6 py-3">
                <p className="text-xl font-quicksand-Semibold mb-4">
                  Add New User
                </p>
                <button onClick={() => setAddUser(false)} className="">
                  <CloseCircle />
                </button>
              </div>

              <div className="p-6 relative">
                {/* Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[16px] font-quicksand-Semibold mb-3">
                      Email
                    </label>
                    <div className="flex items-center bg-[#F4F6FA] rounded-lg px-4 py-5">
                      <input
                        type="mail"
                        placeholder="abolajijo@gmail.com"
                        className="flex-1 bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="flex items-center space-x-1 py-3 px-5 text-white bg-primary-2 rounded-[8px]">
                      <span className="text-[14px] font-quicksand-Semibold">
                        Add User
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
