// src/pages/dashboard/CompanyWallet.tsx
import { useState } from "react";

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
    <div className="w-full space-y-6">
      {/* Page Title */}
      <h2 className="text-xl font-semibold">Add Company Crypto Wallet</h2>

      {/* Wallet Forms */}
      <div className="space-y-6">
        {wallets.map((w, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-6 relative">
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
                <label className="block text-gray-700 mb-1">
                  Asset {idx + 1}
                </label>
                <select
                  value={w.asset}
                  onChange={(e) => updateWallet(idx, "asset", e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Asset</option>
                  <option value="btc">Bitcoin</option>
                  <option value="eth">Ethereum</option>
                  <option value="usdt">Tether</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Network</label>
                <select
                  value={w.network}
                  onChange={(e) => updateWallet(idx, "network", e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Network</option>
                  <option value="trc20">TRC20</option>
                  <option value="erc20">ERC20</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Wallet Address
                </label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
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
                    {/* pencil/edit icon */}✎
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
                    className="h-4 w-4 text-blue-600"
                  />
                  <span>Active</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`status-${idx}`}
                    checked={w.status === "inactive"}
                    onChange={() => updateWallet(idx, "status", "inactive")}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span>Inactive</span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add + Save */}
      <div className="flex justify-between items-center">
        <button
          onClick={addWallet}
          className="flex items-center space-x-2 text-blue-600 hover:underline"
        >
          <span className="text-xl">+</span>
          <span>Add New Wallet Address</span>
        </button>
        <button
          onClick={() => console.log(wallets)}
          className="bg-blue-600 text-white font-medium rounded-lg px-6 py-3 disabled:bg-gray-300"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CompanyWalletPage;
