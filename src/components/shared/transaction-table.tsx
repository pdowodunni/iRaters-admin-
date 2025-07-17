// src/components/TransactionsTable.tsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";
import { Menu } from "@headlessui/react";
import { Ellipses, FilterLines, ArrowDown } from "../../assets/icons";
import StatusBadge from "./status-badge";
import type { StatusBadgeType } from "../../types/dashboard-types";
import { routes } from "../../configs/route";
import type { FilterField } from "./filter-panel";
import FilterPanel from "./filter-panel";

export interface Transaction extends StatusBadgeType {
  id: string;
  name: string;
  type: string;
  method: string;
  amount: number;
  date: string;
}

const filterFields: FilterField[] = [
  {
    key: "type",
    label: "Transaction Type",
    type: "select",
    options: ["Buy Crypto", "Sell Crypto", "Wallet Top-up"],
  },
  {
    key: "method",
    label: "Payment Method",
    type: "select",
    options: ["Bank Transfer", "Wallet", "Credit Card", "Debit Card"],
  },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["success", "pending", "failed", "cancelled"],
  },
  { key: "date", label: "Date Range", type: "dateRange" },
];

export const mockData: Transaction[] = [
  {
    id: "tx-1",
    name: "Jemimah Darlington",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 420_000,
    date: "2025-01-15",
    status: "success",
  },
  {
    id: "tx-2",
    name: "James Ayomide",
    type: "Sell Crypto",
    method: "Wallet",
    amount: 150_000,
    date: "2025-02-10",
    status: "pending",
  },
  {
    id: "tx-3",
    name: "Deborah Adeyemi",
    type: "Wallet Top-up",
    method: "Credit Card",
    amount: 75_000,
    date: "2025-03-22",
    status: "failed",
  },
  {
    id: "tx-4",
    name: "Damilola Lekan",
    type: "Sell Giftcards",
    method: "Debit Card",
    amount: 210_000,
    date: "2025-04-05",
    status: "cancelled",
  },
  {
    id: "tx-5",
    name: "Amaka Johnson",
    type: "Buy Crypto",
    method: "Bank Transfer",
    amount: 300_000,
    date: "2025-04-30",
    status: "success",
  },
  {
    id: "tx-6",
    name: "Chukwuemeka Obi",
    type: "Sell Crypto",
    method: "Wallet",
    amount: 95_000,
    date: "2025-05-12",
    status: "pending",
  },
  {
    id: "tx-7",
    name: "Ngozi Okafor",
    type: "Wallet Top-up",
    method: "Credit Card",
    amount: 120_000,
    date: "2025-05-20",
    status: "success",
  },
  {
    id: "tx-8",
    name: "Tunde Balogun",
    type: "Sell Giftcards",
    method: "Bank Transfer",
    amount: 50_000,
    date: "2025-06-01",
    status: "failed",
  },
  {
    id: "tx-9",
    name: "Funke Adeyinka",
    type: "Buy Crypto",
    method: "Debit Card",
    amount: 270_000,
    date: "2025-06-15",
    status: "cancelled",
  },
  {
    id: "tx-10",
    name: "Oluwaseun Martins",
    type: "Sell Crypto",
    method: "Wallet",
    amount: 180_000,
    date: "2025-06-28",
    status: "success",
  },
];

export function TransactionsTable() {
  const navigate = useNavigate();

  const [sorting, setSorting] = useState<SortingState>([]);

  // SETTING UP THE FILTER 
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  const rawData = useMemo(() => mockData, []);
  const data = useMemo(() => {
    // FILTER THE TABLE ROW BASED ON INPUTS FROM FORM
    return rawData.filter((row) => {
      if (filters.type && row.type !== filters.type) return false;
      if (filters.method && row.method !== filters.method) return false;
      if (filters.status && row.status !== filters.status) return false;
      if (filters.date) {
        const d = row.date;
        const from = filters.date.from || "0000-01-01";
        const to = filters.date.to || "9999-12-31";
        if (d < from || d > to) return false;
      }
      return true;
    });
  }, [rawData, filters]);

  const columns = useMemo<ColumnDef<Transaction>[]>(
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
        header: "User’s Name",
      },
      {
        accessorKey: "type",
        header: "Type",
      },
      {
        accessorKey: "method",
        header: "Payment Method",
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ getValue }) =>
          `₦${Number(getValue<number>()).toLocaleString()}`,
      },
      {
        accessorKey: "date",
        header: "Date",
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex items-center justify-end space-x-2">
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
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableSorting: true,
  });

  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Transactions</p>
          <div className="flex justify-center gap-5 items-center">
            <button
              className="flex items-center cursor-pointer space-x-1 text-gray-600 hover:text-gray-800"
              onClick={() => {
                setShowFilter((v) => !v);
              }}
            >
              <FilterLines />
              <span>Filters</span>
            </button>
            <button
              className="flex items-center text-primary-2 hover:underline"
              onClick={() => navigate(routes.transactions)}
            >
              <span>View All</span>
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

        <div className="w-full overflow-x-auto">
          <table className="min-w-[1100px] text-sm">
            <thead className="bg-gray-100 text-left text-gray-600 font-semibold">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    // const sortDir = header.column.getIsSorted();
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
                        <div className="flex items-center gap-2">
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
