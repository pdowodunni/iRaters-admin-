// src/components/AddAssetForm.tsx
import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { CheveronDown, CloseCircle, UploadCloud } from "../assets/icons";

interface AddAssetFormProps {
  onSubmit: (asset: FormData) => void;
  onCancel: () => void;
}

export function AddAssetForm({ onSubmit, onCancel }: AddAssetFormProps) {
  // logo dropzone
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const onDrop = useCallback((files: File[]) => {
    setLogoFile(files[0]);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] },
    maxSize: 5 * 1024 * 1024,
  });

  // form state
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [network, setNetwork] = useState("");
  const [networks, setNetworks] = useState<string[]>([]);
  const [exchangeRate, setExchangeRate] = useState("");
  const [minTrade, setMinTrade] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");
  const [about, setAbout] = useState("");

  const addNetwork = () => {
    if (network.trim()) {
      setNetworks((prev) => [...prev, network.trim()]);
      setNetwork("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData();
    if (logoFile) form.append("logo", logoFile);
    form.append("name", name);
    form.append("symbol", symbol);
    networks.forEach((n) => form.append("networks[]", n));
    form.append("exchangeRate", exchangeRate);
    form.append("minTrade", minTrade);
    form.append("status", status);
    form.append("about", about);
    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[8px] shadow-lg w-full max-w-2xl max-h-[90vh] flex flex-col"
    >
      {/* Header (sticky so close always visible) */}
      <div className="sticky top-0 z-10 w-full border-b border-[#EAECF0] flex items-center justify-between px-6 py-3 bg-white">
        <p className="text-xl font-quicksand-Semibold">Add Assets</p>
        <button type="button" onClick={onCancel} aria-label="Close">
          <CloseCircle />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="p-6 flex flex-col gap-4 overflow-y-auto">
        {/* Logo uploader */}
        <div>
          <label className="text-xl font-quicksand-Semibold mb-4 block">
            Logo
          </label>
          <div
            {...getRootProps()}
            className={`border-2 py-10 border-dashed rounded-lg p-8 flex flex-col items-center gap-3 text-center cursor-pointer ${
              isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-200"
            }`}
          >
            <input {...getInputProps()} className="hidden" />
            <UploadCloud />
            <p className="text-[#A0A4A8] text-2xl">Upload Logo</p>
            <p className="text-[#A0A4A8] text-sm">
              Supported format: jpeg, png, pdf. Max file size: 5mb
            </p>
            {logoFile && (
              <p className="mt-2 text-gray-700 break-all">{logoFile.name}</p>
            )}
          </div>
        </div>

        {/* Name & Symbol */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Asset Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bitcoin"
              className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Asset Symbol</label>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="BTC"
              className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300"
              required
            />
          </div>
        </div>

        {/* Network & Exchange Rate */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Network</label>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={network}
                onChange={(e) => setNetwork(e.target.value)}
                placeholder="e.g. ERC20"
                className="flex-1 p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300"
              />
              <button
                type="button"
                onClick={addNetwork}
                className="text-primary-2 font-medium w-fit"
              >
                + Add Network
              </button>
            </div>
            {networks.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {networks.map((n) => (
                  <li
                    key={n}
                    className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Exchange Rate</label>
            <input
              type="number"
              value={exchangeRate}
              onChange={(e) => setExchangeRate(e.target.value)}
              placeholder="52,000,000"
              className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300"
              required
            />
          </div>
        </div>

        {/* Exchange Rate & Min Trade (duplicate field removed; keeping Min Trade) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Remove duplicate Exchange Rate (already above) */}
          <div>
            <label className="block mb-1 font-medium">Minimum Trade Amount</label>
            <input
              type="number"
              value={minTrade}
              onChange={(e) => setMinTrade(e.target.value)}
              placeholder="10,000"
              className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300"
              required
            />
          </div>
          {/* spacer */}
          <div className="hidden sm:block" />
        </div>

        {/* Status */}
        <div className="w-full sm:w-1/2">
          <label className="block mb-1 font-medium">Status</label>
          <div className="relative">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
              className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300 appearance-none"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              <CheveronDown />
            </span>
          </div>
        </div>

        {/* About */}
        <div>
          <label className="block mb-1 font-medium">About Asset</label>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Describe the asset..."
            className="w-full h-32 p-4 bg-gray-100 rounded-lg border border-transparent focus:border-gray-300 resize-none"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-primary-2 text-white rounded-lg"
          >
            Add Asset
          </button>
        </div>
      </div>
    </form>
  );
}
