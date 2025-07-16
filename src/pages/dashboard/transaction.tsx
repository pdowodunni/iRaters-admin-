import { useMemo, useState } from "react";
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
  ArrowDown,
  DownloadCloud,
  Ellipses,
  Eye,
  FilterLines,
} from "../../assets/icons";
import StatusBadge from "../../components/shared/status-badge";
import type { FilterField } from "../../components/shared/filter-panel";
import FilterPanel from "../../components/shared/filter-panel";

type Tx = {
  id: string;
  name: string;
  type: string;
  method: string;
  amount: number;
  date: string; // ISO
  status: "success" | "pending" | "failed";
};

export default function TransactionsPage() {
  const filterFields: FilterField[] = [
    {
      key: "method",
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

  const mockData = useMemo<Tx[]>(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: `tx-${i + 1}`,
        name: "Jemimah Darlington",
        type: ["Buy BTC", "Buy ETH", "Buy USDT", "Sell USDT"][i % 4],
        method: ["Buy Crypto", "Sell Crypto", "Wallet Top-up"][i % 3],
        amount: [12_000_000, 10_500_000, 9_700_000, 5_600_000][i % 4],
        date: "2025-05-31",
        status: ["success", "failed", "pending"][i % 3] as Tx["status"],
      })),
    []
  );

  const [sorting, setSorting] = useState<SortingState>([]);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  const rawData = useMemo(() => mockData, []);
  const data = useMemo(() => {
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

  const columns = useMemo<ColumnDef<Tx>[]>(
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
        cell: ({ row }) => {
          const s = row.original.name;
          return <p className="font-quicksand-bold">{s}</p>;
        },
      },
      { accessorKey: "type", header: "Transaction Type" },
      { accessorKey: "method", header: "Method" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ getValue }) =>
          `₦${Number(getValue<number>()).toLocaleString()}`,
      },
      {
        accessorKey: "date",
        header: "Date",
        cell: ({ getValue }) => {
          const d = new Date(getValue<string>());
          return d.toLocaleDateString(undefined, {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          });
          // " " +
          // d.toLocaleTimeString(undefined, {
          //   hour: "2-digit",
          //   minute: "2-digit",
          // })
        },
      },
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
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
              onClick={() => {
                setShowFilter((v) => !v);
              }}
            >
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
          <table className="min-w-[1100px] text-sm w-full">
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
      </div>
    </div>
  );
}
