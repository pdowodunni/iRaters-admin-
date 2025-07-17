// src/pages/dashboard/ActivityLogPage.tsx
import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";

import {
  Eye,
  FilterLines,
  CloseCircle as CloseIcon,
  ArrowDown,
  DownloadCloud,
} from "../../assets/icons";
import type { FilterField } from "../../components/shared/filter-panel";
import FilterPanel from "../../components/shared/filter-panel";
import { exportAllRowToCsv } from "../../utils/exportAllRow";

type Activity = {
  id: string;
  adminEmail: string;
  action: string;
  timestamp: string;
  transactionId?: string;
  device?: string;
  ipAddress?: string;
};

export default function ActivityLogPage() {
  const mockData = useMemo<Activity[]>(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        id: `act-${i + 1}`,
        adminEmail: "admin@iraters.com",
        action: [
          "Logged in",
          "Approved Order",
          "Changed BTC rate",
          "Rejected Order",
        ][i % 4],
        timestamp: "2025-06-26T10:01:00",
        transactionId: i % 2 === 0 ? `#ORD3722${i}` : undefined,
        device: "Chrome on MacOS",
        ipAddress: "192.168.0.23",
      })),
    []
  );

  const filterFields: FilterField[] = [
    {
      key: "adminEmail",
      label: "Admin Email",
      type: "text",
    },
    {
      key: "action",
      label: "Action",
      type: "select",
      options: [
          "Logged in",
          "Approved Order",
          "Changed BTC rate",
          "Rejected Order",
        ],
    },
  ];

    // SETTING UP THE FILTER 
    const [filters, setFilters] = useState<Record<string, any>>({});
    const [showFilter, setShowFilter] = useState(false);
  
    const rawData = useMemo(() => mockData, []);
    const data = useMemo(() => {
      // FILTER THE TABLE ROW BASED ON INPUTS FROM FORM
      return rawData.filter((row) => {
        if (filters.adminEmail && row.adminEmail !== filters.adminEmail) return false;
        if (filters.action && row.action !== filters.action) return false;
        return true;
      });
    }, [rawData, filters]);


  const columns = useMemo<ColumnDef<Activity>[]>(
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
        accessorKey: "adminEmail",
        header: "Admin Email",
        cell: ({ getValue }) => (
          <span className="text-primary-2 font-quicksand-bold">
            {getValue<string>()}
          </span>
        ),
      },
      { accessorKey: "action", header: "Action Performed" },
      {
        accessorKey: "timestamp",
        header: "Timestamp",
        cell: ({ getValue }) => {
          const d = new Date(getValue<string>());
          return (
            d.toLocaleDateString(undefined, {
              month: "long",
              day: "numeric",
              year: "numeric",
            }) +
            " " +
            d.toLocaleTimeString(undefined, {
              hour: "numeric",
              minute: "2-digit",
            })
          );
        },
      },
      {
        id: "tx",
        header: "Transactions",
        cell: ({ row }) => row.original.transactionId ?? "—",
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <button
            onClick={() => openDetails(row.original.id)}
            aria-label="View activity detail"
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye />
          </button>
        ),
        size: 48,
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

  const [openId, setOpenId] = useState<string | null>(null);
  const openDetails = (id: string) => setOpenId(id);
  const closeDetails = () => setOpenId(null);
  const details = openId ? data.find((a) => a.id === openId) : null;

  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Activity Log</p>
          <div className="flex justify-center gap-5 items-center">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"               onClick={() => {
                setShowFilter((v) => !v);
              }}>
              <FilterLines />
              <span>Filters</span>
            </button>
            {/* <button className="flex items-center text-primary-2 hover:underline">
              <span>Download All</span>
            </button> */}
                        <button className="flex items-center space-x-1 p-3 border border-[#D0D5DD] rounded-[8px] hover:bg-gray-50" onClick={() => exportAllRowToCsv(table, "activity-tracker.csv")}>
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
        <div className="overflow-x-auto">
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

        {/* 4) Modal */}
        {details && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-[600px] p-0 relative">
              <div className="w-full border-b-1 flex items-center justify-between mb-4 px-6 py-3">
                <p className="text-xl font-quicksand-Semibold mb-4">
                  Action Details
                </p>
                <button onClick={closeDetails} className="">
                  <CloseIcon />
                </button>
              </div>

              <div className="p-6">
                <div className="bg-gray-50 p-6 rounded-lg space-y-3 ">
                  <DetailRow label="Admin Email" value={details.adminEmail} />
                  <DetailRow label="Action" value={details.action} />
                  <DetailRow
                    label="Details"
                    value={
                      details.action.includes("rate")
                        ? `Changed BTC rate from ₦1,400,000 to ₦1,475,000`
                        : details.transactionId
                        ? `Order ${details.transactionId}`
                        : "—"
                    }
                  />
                  <DetailRow
                    label="Date & Time"
                    value={new Date(details.timestamp).toLocaleString(
                      undefined,
                      {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }
                    )}
                  />
                  <DetailRow
                    label="Transaction ID"
                    value={details.transactionId ?? "—"}
                  />
                  <DetailRow label="Device" value={details.device!} />
                  <DetailRow label="IP Address" value={details.ipAddress!} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// small helper component
const DetailRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="flex justify-between">
    <span className="font-medium text-gray-600">{label}</span>
    <span className="text-gray-800">{value}</span>
  </div>
);
