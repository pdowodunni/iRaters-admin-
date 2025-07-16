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
      {
        accessorKey: "date",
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
        id: "status",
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
              onClick={() => {
                exportTableToCsv(table, "test.csv", [
                  "userId",
                  "orderType",
                  "fiatAmount",
                  "submittedAt",
                  "status",
                  "cryptoAmount",
                ]);
              }}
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

// // src/pages/dashboard/OrderManagementPage.tsx
// import React, { useState, useMemo } from "react";
// import { Link } from "react-router-dom";
// import {
//   useReactTable,
//   getCoreRowModel,
//   type ColumnDef,
//   flexRender,
// } from "@tanstack/react-table";
// import { Menu } from "@headlessui/react";
// import {
//   DownloadCloud,
//   Ellipses,
//   Eye,
//   FilterLines,
// } from "../../../assets/icons";
// import StatusBadge from "../../../components/shared/status-badge";

// // 1. Define your order type
// type Order = {
//   id: string;
//   userId: string;
//   orderType: string;
//   fiatAmount: number;
//   cryptoAmount: string;
//   admin: string;
//   date: string; // ISO
//   status: "completed" | "pending" | "cancelled" | "failed";
// };

// // 2. Mock data
// const allOrders: Order[] = Array.from({ length: 30 }).map((_, i) => ({
//   id: `ord-${i + 1}`,
//   userId: `usr__8Xf92LpTq${7 + (i % 5)}`,
//   orderType: ["Buy BTC", "Buy USDT", "Buy ETH", "Sell USDT"][i % 4],
//   fiatAmount: 500_000,
//   cryptoAmount: ["0.0012 BTC", "100 USDT", "0.45 ETH", "0.0021 BTC"][i % 4],
//   admin: "Abolaji Joseph",
//   date: "2025-05-31T10:45:00",
//   status: ["completed", "cancelled", "pending", "failed"][
//     i % 4
//   ] as Order["status"],
// }));

// export default function OrderManagementPage() {
//   // 3. Tabs & status filter state
//   const [tab, setTab] = useState<"Crypto" | "Gift Card">("Crypto");
//   const statuses = [
//     {
//       name: "All",
//       href: "/orders/all",
//     },
//     {
//       name: "Pending",
//       href: "/orders/pending",
//     },
//     {
//       name: "Completed",
//       href: "/orders/completed",
//     },
//     {
//       name: "Cancelled",
//       href: "/orders/cancelled",
//     },
//     {
//       name: "Failed",
//       href: "/orders/failed",
//     },
//   ];
//   const [filterStatus, setFilterStatus] = useState<"All" | Order["status"]>(
//     "All"
//   );

//   // 4. Filtered data
//   const data = useMemo(() => {
//     let d = allOrders;
//     if (filterStatus !== "All") {
//       d = d.filter((o) => o.status === filterStatus);
//     }
//     return d;
//   }, [filterStatus]);

//   // 5. Column definitions
//   const columns = useMemo<ColumnDef<Order>[]>(
//     () => [
//       {
//         id: "select",
//         header: () => <input type="checkbox" />,
//         cell: () => <input type="checkbox" />,
//       },
//       { accessorKey: "userId", header: "User ID" },
//       { accessorKey: "orderType", header: "Order Type" },
//       {
//         accessorKey: "fiatAmount",
//         header: "Amount",
//         cell: ({ getValue }) =>
//           `₦${Number(getValue<number>()).toLocaleString()}`,
//       },
//       { accessorKey: "cryptoAmount", header: "Crypto" },
//       { accessorKey: "admin", header: "Admin" },
//       {
//         accessorKey: "date",
//         header: "Date",
//         cell: ({ getValue }) => {
//           const d = new Date(getValue<string>());
//           return (
//             d.toLocaleDateString(undefined, {
//               day: "2-digit",
//               month: "2-digit",
//               year: "numeric",
//             }) +
//             " " +
//             d.toLocaleTimeString(undefined, {
//               hour: "2-digit",
//               minute: "2-digit",
//             })
//           );
//         },
//       },
//       {
//         id: "status",
//         header: "Status",
//         cell: ({ row }) => <StatusBadge status={row.original.status} />,
//       },
//       {
//         id: "actions",
//         header: "Action",
//         cell: ({ row }) => (
//           <div className="flex items-center justify-end space-x-2">
//             <Link
//               to={`/orders/${row.original.id}`}
//               className="p-1 hover:bg-gray-100 rounded"
//               aria-label="View order"
//             >
//               <Eye />
//             </Link>
//             <Menu as="div" className="relative">
//               <Menu.Button className="p-1 hover:bg-gray-100 rounded">
//                 <Ellipses />
//               </Menu.Button>
//               <Menu.Items className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
//                 <Menu.Item>
//                   {({ active }) => (
//                     <button
//                       className={`w-full text-left px-4 py-2 text-sm ${
//                         active ? "bg-gray-100" : ""
//                       }`}
//                       onClick={() => console.log("Flag", row.original.id)}
//                     >
//                       Flag
//                     </button>
//                   )}
//                 </Menu.Item>
//               </Menu.Items>
//             </Menu>
//           </div>
//         ),
//         size: 80,
//       },
//     ],
//     []
//   );

//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//   });

//   return (
//     <div className="w-full space-y-6">
//       {/* Top Tabs */}
//       <div className="bg-white rounded-t-xl px-6 pt-6">
//         <nav className="flex space-x-8 border-b border-gray-200 pb-4">
//           {(["Crypto", "Gift Card"] as const).map((t) => (
//             <button
//               key={t}
//               onClick={() => setTab(t)}
//               className={`flex items-center space-x-2 pb-2 text-sm font-medium ${
//                 tab === t
//                   ? "text-indigo-600 border-b-2 border-indigo-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               {t === "Crypto" ? <span>🪙</span> : <span>🎫</span>}
//               <span>{t}</span>
//             </button>
//           ))}
//         </nav>

//         {/* Status Filters */}
//         <div className="mt-4 inline-flex space-x-2 bg-gray-50 rounded-lg p-2">
//           {statuses.map((s) => (
//             <button
//               key={s.name}
//               onClick={() => setFilterStatus(s as any)}
//               className={`px-4 py-2 text-sm rounded-lg font-medium ${
//                 filterStatus === s.name
//                   ? "bg-white shadow"
//                   : "text-gray-600 hover:bg-white"
//               }`}
//             >
//               {s}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Table Toolbar */}
//       <div className="bg-white rounded-b-xl p-4 flex justify-between items-center shadow">
//         <h3 className="text-lg font-semibold">Crypto orders</h3>
//         <div className="flex items-center space-x-4">
//           <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
//             <FilterLines />
//             <span className="text-sm font-medium">Filters</span>
//           </button>
//           <button className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
//             <DownloadCloud />
//             <span className="text-sm font-medium">Export</span>
//           </button>
//         </div>
//       </div>

//       {/* Orders Table */}
//       <div className="table-wrapper bg-white rounded-xl shadow overflow-x-auto">
//         <table className="min-w-[1100px] w-full text-sm table-auto">
//           <thead className="bg-gray-100 text-left text-gray-600 font-semibold">
//             {table.getHeaderGroups().map((hg) => (
//               <tr key={hg.id}>
//                 {hg.headers.map((h) => (
//                   <th key={h.id} className="px-4 py-3 whitespace-nowrap">
//                     {flexRender(h.column.columnDef.header, h.getContext())}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {table.getRowModel().rows.map((row) => (
//               <tr key={row.id} className="hover:bg-gray-50">
//                 {row.getVisibleCells().map((cell) => (
//                   <td
//                     key={cell.id}
//                     className="px-4 py-3 whitespace-nowrap text-gray-700"
//                   >
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
