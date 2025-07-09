// src/pages/dashboard/AssetManagement.tsx
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
// import { ReactComponent as FilterIcon } from "../../assets/icons/filter.svg";
// import { ReactComponent as ExportIcon } from "../../assets/icons/export.svg";
// import { ReactComponent as EditIcon } from "../../assets/icons/edit.svg";
// import { ReactComponent as MoreIcon } from "../../assets/icons/more.svg";

type Asset = {
  id: string;
  logoUrl: string;
  name: string;
  network: string;
  symbol: string;
  minTrade: number;
  rate: number;
  isActive: boolean;
};

const AssetManagement = () => {
  // 1. MOCK DATA
  const data = useMemo<Asset[]>(
    () => [
      {
        id: "btc",
        logoUrl: "/images/bitcoin.png",
        name: "Bitcoin",
        network: "Bitcoin",
        symbol: "BTC",
        minTrade: 10000,
        rate: 52000000,
        isActive: true,
      },
      {
        id: "eth",
        logoUrl: "/images/ethereum.png",
        name: "Ethereum",
        network: "TRC20",
        symbol: "ETH",
        minTrade: 5520,
        rate: 1520,
        isActive: true,
      },
      {
        id: "usdt",
        logoUrl: "/images/tether.png",
        name: "Tether",
        network: "ERC20",
        symbol: "USDT",
        minTrade: 7000,
        rate: 38000000,
        isActive: false,
      },
    ],
    []
  );

  // 2. COLUMN DEFINITIONS
  const columns = useMemo<ColumnDef<Asset>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "logoUrl",
        header: "Logo",
        cell: ({ getValue }) => (
          <img
            src={getValue() as string}
            alt="token logo"
            className="h-6 w-6 object-contain mx-auto"
          />
        ),
        size: 64,
      },
      {
        accessorKey: "name",
        header: "Token Name",
      },
      {
        accessorKey: "network",
        header: "Network",
      },
      {
        accessorKey: "symbol",
        header: "Symbol",
      },
      {
        accessorKey: "minTrade",
        header: "Min Trade",
        cell: ({ getValue }) => `₦${Number(getValue()).toLocaleString()}`,
      },
      {
        accessorKey: "rate",
        header: "Rate",
        cell: ({ getValue }) => `₦${Number(getValue()).toLocaleString()}`,
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const active = (row.original as Asset).isActive;
          return (
            <span
              className={`px-2 py-1 text-xs font-medium rounded-full ${
                active
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {active ? "Active" : "Inactive"}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: "Action",
        cell: () => (
          <div className="flex justify-end space-x-2">
            <button
              aria-label="Edit asset"
              className="p-1 hover:bg-gray-100 rounded"
            >
              {/* <EditIcon className="h-5 w-5 text-gray-600" /> */}
            </button>
            <button
              aria-label="More options"
              className="p-1 hover:bg-gray-100 rounded"
            >
              {/* <MoreIcon className="h-5 w-5 text-gray-600" /> */}
            </button>
          </div>
        ),
        size: 80,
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
      {/* Header with title + controls */}
      <div className="bg-white rounded-xl shadow p-4 mb-6 flex justify-between items-center">
        <h2 className="text-lg font-semibold">Assets</h2>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
            {/* <FilterIcon className="h-5 w-5" /> */}
            <span>Filters</span>
          </button>
          <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
            {/* <ExportIcon className="h-5 w-5" /> */}
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-max w-full table-auto text-sm">
          <thead className="bg-gray-50 text-left text-gray-600 font-semibold">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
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

        {/* Add Assets link at bottom */}
        <div className="p-4">
          <button className="flex items-center space-x-2 text-blue-600 hover:underline">
            <span className="text-xl">+</span>
            <span>Add Assets</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetManagement;
