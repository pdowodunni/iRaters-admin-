import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";
import { StatBox } from "../../components/shared/stat-box";
import { ArrowDown, DocumentDownload, FilterLines } from "../../assets/icons";
import type { FilterField } from "../../components/shared/filter-panel";
import FilterPanel from "../../components/shared/filter-panel";

type Report = {
  id: string;
  type: string;
  description: string;
  date: string;
};

export default function ReportsPage() {


  // DATA FOR STAT BOXES
  const stats = [
    {
      label: "Total Transactions",
      value: 7265,
      change: 11.01,
      bgColor: "bg-[#E8EAFC]",
    },
    {
      label: "New Signups",
      value: 3671,
      change: -0.03,
      bgColor: "bg-[#DEE9FD]",
    },
    {
      label: "Active Users",
      value: 256,
      change: 15.03,
      bgColor: "bg-[#E8EAFC]",
    },
    {
      label: "Completed Payouts",
      value: 20,
      change: 6.08,
      bgColor: "bg-[#DEE9FD]",
    },
  ];

  const mockData = useMemo<Report[]>(
    () => [
      {
        id: "r1",
        type: "Transactions",
        description: "BTC Sell, Withdrawals",
        date: "2025-04-31",
      },
      {
        id: "r2",
        type: "User Activity",
        description: "Login, Verification",
        date: "2025-05-01",
      },
      {
        id: "r3",
        type: "Payout Summary",
        description: "All banks",
        date: "2025-05-31",
      },
    ],
    []
  );

  const filterFields: FilterField[] = [
    {
      key: "type",
      label: "Report Type",
      type: "text",
    },
    { key: "date", label: "Date Range", type: "dateRange" },
  ];
  

    // SETTING UP THE FILTER 
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  const rawData = useMemo(() => mockData, []);
  const data = useMemo(() => {
    // FILTER THE TABLE ROW BASED ON INPUTS FROM FORM
    return rawData.filter((row) => {
      if (filters.type && row.type !== filters.type) return false;
      if (filters.date) {
        const d = row.date;
        const from = filters.date.from || "0000-01-01";
        const to = filters.date.to || "9999-12-31";
        if (d < from || d > to) return false;
      }
      return true;
    });
  }, [rawData, filters]);

  const columns = useMemo<ColumnDef<Report>[]>(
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
        accessorKey: "type",
        header: "Report Type",
      },
      {
        accessorKey: "description",
        header: "Description",
      },
      {
        accessorKey: "date",
        header: "Date",
      },
      {
        id: "action",
        header: "Action",
        cell: () => (
          <button
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Download report"
          >
            <DocumentDownload />
          </button>
        ),
        size: 56,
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
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatBox
            key={i}
            label={s.label}
            value={s.value}
            changePercent={s.change}
            bgColor={s.bgColor}
          />
        ))}
      </div>

      <div>
        <div className="table-wrapper">
          <div className="table-head">
            <p className="text-lg font-semibold m-0 p-0">Reports</p>
            <div className="flex justify-center gap-5 items-center">
              <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"               onClick={() => {
                setShowFilter((v) => !v);
              }}>
                <FilterLines />
                <span className="text-[14px] font-quicksand-Semibold">
                  Filters
                </span>
              </button>
              <button className="flex items-center hover:bg-gray-50">
                <span className="text-[14px] font-quicksand-Semibold text-primary-2">
                  Download All
                </span>
              </button>

              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none">
                <option>7 days</option>
                <option>14 days</option>
                <option>30 days</option>
                <option>90 days</option>
              </select>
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
        </div>
      </div>
    </div>
  );
}
