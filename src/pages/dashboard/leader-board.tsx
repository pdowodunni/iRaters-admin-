import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { Ellipses, Eye, FilterLines, ArrowDown } from "../../assets/icons";
import type { FilterField } from "../../components/shared/filter-panel";
import FilterPanel from "../../components/shared/filter-panel";

type User = {
  rank: number;
  userId: string;
  email: string;
  phone: string;
  amount: number;
};

const filterFields: FilterField[] = [
  {
    key: "userId",
    label: "User ID",
    type: "text",
  },
  {
    key: "phone",
    label: "Phone Number",
    type: "text",
  },
];

const Leaderboard = () => {
  
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [showFilter, setShowFilter] = useState(false);

  
  const mockData = useMemo<User[]>(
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

  function RankBadge({ rank }: { rank: number }) {
    const trophy =
      rank === 1
        ? "/images/gold.png"
        : rank === 2
        ? "/images/silver.png"
        : rank === 3
        ? "/images/bronze.png"
        : null;

    return (
      <div className="flex justify-start w-8">
        {trophy ? (
          <span className="flex w-full justify-between">
            <img src={trophy} alt={`${rank} place trophy`} />
            <span className="font-bold">{rank}</span>
          </span>
        ) : (
          <span className="flex w-full justify-end font-bold">{rank}</span>
        )}
      </div>
    );
  }

    const rawData = useMemo(() => mockData, []);
    const data = useMemo(() => {
      return rawData.filter((row) => {
        if (filters.type && row.userId !== filters.userId) return false;
        if (filters.method && row.phone !== filters.phone) return false;
        return true;
      });
    }, [rawData, filters]);

  const columns = useMemo<ColumnDef<User>[]>(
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
        accessorKey: "rank",
        header: "Rank",
        cell: ({ row }) => <RankBadge rank={row.original.rank} />,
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
          <div className="flex justify-end gap-2 pr-4">
            <button aria-label="View details">
              <Eye />
            </button>
            <button aria-label="More options">
              <Ellipses />
            </button>
          </div>
        ),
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
          <p className="text-lg font-semibold m-0 p-0">Top Users</p>
          <button className="text-sm text-gray-500 flex items-center space-x-1"               onClick={() => {
                setShowFilter((v) => !v);
              }}>
            <FilterLines />
            <span>Filters</span>
          </button>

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

            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-2 whitespace-nowrap text-gray-700"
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
};

export default Leaderboard;
