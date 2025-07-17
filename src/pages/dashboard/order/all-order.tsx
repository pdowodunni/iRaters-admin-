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
  DownloadCloud,
  Ellipses,
  Eye,
  FilterLines,
  ArrowDown,
} from "../../../assets/icons";
import StatusBadge from "../../../components/shared/status-badge";
import {
  ordersDetails,
  type OrderDetails,
} from "../../../types/dashboard-types";
import { exportTableToCsv } from "../../../utils/exportCsv";
import type { FilterField } from "../../../components/shared/filter-panel";
import FilterPanel from "../../../components/shared/filter-panel";
import { exportAllRowToCsv } from "../../../utils/exportAllRow";

export default function PendingOrdersPage() {

  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  const filterFields: FilterField[] = [
    {
      key: "userId",
      label: "User ID",
      type: "text",
    },
    {
      key: "orderType",
      label: "Order Type",
      type: "select",
      options: ["Sell Crypto", "Sell Gift Card"],
    },
  ];

    const rawData = useMemo(() => ordersDetails, []);
    const data = useMemo(() => {
      return rawData.filter((row) => {
        if (filters.userId && row.userId !== filters.userId) return false;
        if (filters.orderType && row.orderType !== filters.orderType) return false;

        return true;
      });
    }, [rawData, filters]);


const columns = useMemo<ColumnDef<OrderDetails>[]>(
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
      { accessorKey: "userId", header: "User ID" },
      { accessorKey: "orderType", header: "Order Type" },
      {
        accessorKey: "fiatAmount",
        header: "Amount",
        cell: ({ getValue }) =>
          `₦${Number(getValue<number>()).toLocaleString()}`,
      },
      { accessorKey: "cryptoAmount", header: "Crypto" },
      { accessorKey: "admin", header: "Admin" },
      // { accessorKey: "date", header: "Date" },
      {
        accessorKey: "submittedAt",
        header: "Date",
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
        accessorKey: "status", 
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex items-center justify-end space-x-2">
            <Link
              to={`/orders/review/${row.original.id}`}
              state={ordersDetails.find((u) => u.id === row.original.id)}
              className="p-1 hover:bg-gray-100 rounded"
              aria-label="View order"
            >
              <Eye />
            </Link>
            <Menu as="div" className="relative">
              <Menu.Button className="p-1 hover:bg-gray-100 rounded">
                <Ellipses />
              </Menu.Button>
              <Menu.Items className="absolute right-0 mt-2 w-32 bg-white border-[#D5D5D580] rounded shadow-lg z-10">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      className={`w-full text-left px-4 py-2 text-sm ${
                        active ? "bg-gray-100" : ""
                      }`}
                      onClick={() => console.log("Flag", row.original.id)}
                    >
                      Flag
                    </button>
                  )}
                </Menu.Item>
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

  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Crypto Orders</p>
          <div className="flex justify-center gap-5 items-center">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
                          onClick={() => {
                setShowFilter((v) => !v);
              }}
            >
              <FilterLines />
              <span className="text-[14px] font-quicksand-Semibold">
                Filters
              </span>
            </button>
            <button
              className="flex items-center space-x-1 p-3 border border-[#D0D5DD] rounded-[8px] hover:bg-gray-50"

              onClick={() => exportAllRowToCsv(table, "all-orders.csv")}
            >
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
                  {row.getVisibleCells().map((cell, idx) => (
                    <td
                      key={idx}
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
