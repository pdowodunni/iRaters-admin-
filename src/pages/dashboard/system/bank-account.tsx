import { useState } from "react";

type BankAccount = {
  bankName: string;
  accountName: string;
  accountNumber: string;
  status: "active" | "inactive";
};

export default function BankAccountPage() {
  const [accounts, setAccounts] = useState<BankAccount[]>([
    { bankName: "", accountName: "", accountNumber: "", status: "active" },
  ]);

  const updateAccount = (
    idx: number,
    field: keyof BankAccount,
    value: string
  ) => {
    const copy = [...accounts];
    // @ts-ignore
    copy[idx][field] = value;
    setAccounts(copy);
  };

  const addAccount = () =>
    setAccounts([
      ...accounts,
      { bankName: "", accountName: "", accountNumber: "", status: "active" },
    ]);

  const removeAccount = (idx: number) =>
    setAccounts(accounts.filter((_, i) => i !== idx));

  return (
    <div className="w-full space-y-6">
      {/* Page Title */}
      <h2 className="text-xl font-semibold">Add Company Naira Bank Account</h2>

      {/* Account Forms */}
      <div className="space-y-6">
        {accounts.map((acct, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-6 relative">
            {/* Remove */}
            {accounts.length > 1 && (
              <button
                onClick={() => removeAccount(idx)}
                className="absolute top-4 right-4 text-red-500 text-sm"
              >
                &mdash; Remove
              </button>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">
                  Bank Account {idx + 1}
                </label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                  <input
                    type="text"
                    placeholder="Select Bank"
                    value={acct.bankName}
                    onChange={(e) =>
                      updateAccount(idx, "bankName", e.target.value)
                    }
                    className="flex-1 bg-transparent focus:outline-none"
                  />
                  <button className="p-1 text-gray-600 hover:text-gray-800">
                    ✎
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Account Name</label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                  <input
                    type="text"
                    placeholder="Enter Account Name"
                    value={acct.accountName}
                    onChange={(e) =>
                      updateAccount(idx, "accountName", e.target.value)
                    }
                    className="flex-1 bg-transparent focus:outline-none"
                  />
                  <button className="p-1 text-gray-600 hover:text-gray-800">
                    ✎
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Account Number
                </label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                  <input
                    type="text"
                    placeholder="Enter Account Number"
                    value={acct.accountNumber}
                    onChange={(e) =>
                      updateAccount(idx, "accountNumber", e.target.value)
                    }
                    className="flex-1 bg-transparent focus:outline-none"
                  />
                  <button className="p-1 text-gray-600 hover:text-gray-800">
                    ✎
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`status-${idx}`}
                    checked={acct.status === "active"}
                    onChange={() => updateAccount(idx, "status", "active")}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span>Active</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`status-${idx}`}
                    checked={acct.status === "inactive"}
                    onChange={() => updateAccount(idx, "status", "inactive")}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span>Inactive</span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button
          onClick={addAccount}
          className="flex items-center space-x-2 text-blue-600 hover:underline"
        >
          <span className="text-xl">+</span>
          <span>Add Bank Account</span>
        </button>
        <button
          onClick={() => console.log(accounts)}
          className="bg-blue-600 text-white font-medium rounded-lg px-6 py-3"
        >
          Save
        </button>
      </div>
    </div>
  );
}
