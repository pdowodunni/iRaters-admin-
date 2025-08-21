// src/pages/dashboard/AssetManagement.tsx
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import StatusBadge from "../../../components/shared/status-badge";
import {
  AddCircle,
  DownloadCloud,
  Edit,
  Ellipses,
  FilterLines,
} from "../../../assets/icons";
import { AddAssetForm } from "../../../components/add-assets";
import { useGetAssets, useAddAssetsMutation } from "../../../services/dashboard";

type Asset = {
  id: string;
  logoUrl: string;
  name: string;
  network: string;
  symbol: string;
  minTrade: number;
  rate: number;
  status: string;
};

const AssetManagement = () => {
  const { assets, isLoading, isError, error } = useGetAssets();
  const { mutateAsync: addAssets, isPending } = useAddAssetsMutation();

  const data = useMemo<Asset[]>(() => assets?.data || [], [assets?.data]);


  const columns = useMemo<ColumnDef<Asset>[]>(
    () => [
      {
        id: "select",
        header: () => <input type="checkbox" className="scale-150 mx-auto" />,
        cell: () => <input type="checkbox" className="scale-150 mx-auto" />,
        size: 48,
      },
      {
        accessorKey: "logo",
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
        accessorKey: "description",
        header: "Description",
      },
      {
        accessorKey: "symbol",
        header: "Symbol",
      },
      {
        accessorKey: "minTradeAmount",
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
          const s = row.original.status;
          return <StatusBadge status={s ? "active" : "inactive"} />;
        },
      },
      {
        id: "actions",
        header: "Action",
        cell: () => (
          <div className="pr-2 not-first-of-type:flex justify-end space-x-2">
            <button
              aria-label="Edit asset"
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Edit />
            </button>
            <button
              aria-label="More options"
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Ellipses />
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

  const [addAssest, setAddAssest] = useState<boolean>(false);

  // 4. RENDER
  return (
    <div className="w-full">
      <div className="table-wrapper">
        <div className="table-head">
          <p className="text-lg font-semibold m-0 p-0">Assests</p>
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

          {/* Add Assets link at bottom */}
          <div className="p-4">
            <button
              className="flex items-center space-x-2 text-primary-2 hover:underline"
              onClick={() => setAddAssest(true)}
            >
              <span className="text-xl">
                <AddCircle />
              </span>
              <span>Add Assets</span>
            </button>
          </div>
        </div>
        {addAssest && (
          <div
            className="fixed inset-0 z-100 bg-black/40 flex items-start sm:items-center justify-center p-4 overflow-y-auto"
            onClick={() => setAddAssest(false)} // click overlay to close
          >
            <div
              className="w-full max-w-[600px]"
              onClick={(e) => e.stopPropagation()} // prevent overlay close when clicking form
            >
              <AddAssetForm
                onSubmit={addAssets}
                isLoading={isPending}
                onCancel={() => setAddAssest(false)}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AssetManagement;
