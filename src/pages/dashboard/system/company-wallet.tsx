// src/pages/dashboard/CompanyWallet.tsx
import { useState } from "react";
import { AddCircle, Edit } from "../../../assets/icons";

type WalletEntry = {
  asset: string;
  network: string;
  address: string;
  status: "active" | "inactive";
};

const CompanyWalletPage = () => {
  const [wallets, setWallets] = useState<WalletEntry[]>([
    { asset: "", network: "", address: "", status: "active" },
  ]);

  const updateWallet = (
    idx: number,
    field: keyof WalletEntry,
    value: string
  ) => {
    const updated = [...wallets];
    // @ts-ignore
    updated[idx][field] = value;
    setWallets(updated);
  };

  const addWallet = () =>
    setWallets([
      ...wallets,
      { asset: "", network: "", address: "", status: "active" },
    ]);

  const removeWallet = (idx: number) =>
    setWallets(wallets.filter((_, i) => i !== idx));

  return (
    <div className="w-full space-y-1 bg-white py-6 table-wrapper">
      {/* Page Title */}
      <div className="px-6">
        <p className="text-lg font-semibold m-0 p-0">
          Add Company Crypto Wallet
        </p>
      </div>
      {/* Wallet Forms */}
      <div className="space-y-6">
        {wallets.map((w, idx) => (
          <div key={idx} className="p-6 relative">
            {/* Remove button */}
            {wallets.length > 1 && (
              <button
                onClick={() => removeWallet(idx)}
                className="absolute top-4 right-4 text-red-500 text-sm"
              >
                &mdash; Remove
              </button>
            )}

            {/* Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Asset {idx + 1}
                </label>
                <select
                  value={w.asset}
                  onChange={(e) => updateWallet(idx, "asset", e.target.value)}
                  className="w-full bg-[#F4F6FA] rounded-lg px-4 py-5 focus:outline-none focus:ring-2 focus:ring-primary-2"
                >
                  <option value="">Select Asset</option>
                  <option value="btc">Bitcoin</option>
                  <option value="eth">Ethereum</option>
                  <option value="usdt">Tether</option>
                </select>
              </div>

              <div>
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Network
                </label>
                <select
                  value={w.network}
                  onChange={(e) => updateWallet(idx, "network", e.target.value)}
                  className="w-full bg-[#F4F6FA] rounded-lg px-4 py-5 focus:outline-none focus:ring-2 focus:ring-primary-2"
                >
                  <option value="">Select Network</option>
                  <option value="trc20">TRC20</option>
                  <option value="erc20">ERC20</option>
                </select>
              </div>

              <div>
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Wallet Address
                </label>
                <div className="flex items-center bg-[#F4F6FA] rounded-lg px-4 py-5">
                  <input
                    type="text"
                    value={w.address}
                    onChange={(e) =>
                      updateWallet(idx, "address", e.target.value)
                    }
                    placeholder="Enter wallet address"
                    className="flex-1 bg-transparent focus:outline-none"
                  />
                  <button className="p-1 text-gray-600 hover:text-gray-800">
                    <Edit />
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`status-${idx}`}
                    checked={w.status === "active"}
                    onChange={() => updateWallet(idx, "status", "active")}
                    className="h-4 w-4 text-primary-2"
                  />
                  <span>Active</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`status-${idx}`}
                    checked={w.status === "inactive"}
                    onChange={() => updateWallet(idx, "status", "inactive")}
                    className="h-4 w-4 text-primary-2"
                  />
                  <span>Inactive</span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add + Save */}
      <div className="flex justify-end items-center px-6">
        <button
          onClick={() => console.log(wallets)}
          className="bg-primary-2 text-white font-medium rounded-lg px-10 py-3 disabled:bg-gray-300"
        >
          Save
        </button>
      </div>

      <div className="w-full flex justify-center items-center mt-20">
        <button
          onClick={addWallet}
          className="flex items-center space-x-2 text-primary-2 hover:underline"
        >
          <span className="text-xl">
            <AddCircle />
          </span>
          <span>Add New Wallet Address</span>
        </button>
      </div>
    </div>
  );
};

export default CompanyWalletPage;
