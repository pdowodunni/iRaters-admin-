import { useState } from "react";
import { AddCircle, Edit } from "../../../assets/icons";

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
    <div className="w-full space-y-1 bg-white py-6 table-wrapper">
      {/* Page Title */}
      <div className="px-6">
        <p className="text-lg font-semibold m-0 p-0">
          Add Company Naira Bank Account
        </p>
      </div>
      {/* Account Forms */}
      <div className="space-y-6">
        {accounts.map((acct, idx) => (
          <div key={idx} className="p-6 relative">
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
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Bank Account {idx + 1}
                </label>
                <div className="flex items-center bg-[#F4F6FA] rounded-lg px-4 py-5">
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
                    <Edit />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Account Name
                </label>
                <div className="flex items-center bg-[#F4F6FA] rounded-lg px-4 py-5">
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
                    <Edit />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[16px] font-quicksand-Semibold mb-3">
                  Account Number
                </label>
                <div className="flex items-center bg-[#F4F6FA] rounded-lg px-4 py-5">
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
                    <Edit />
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
      <div className="flex justify-end items-center px-6">
        <button
          onClick={() => console.log(accounts)}
          className="bg-primary-2 text-white font-medium rounded-lg px-10 py-3 disabled:bg-gray-300"
        >
          Save
        </button>
      </div>

      <div className="w-full flex justify-center items-center mt-20">
        <button
          onClick={addAccount}
          className="flex items-center space-x-2 text-primary-2 hover:underline"
        >
          <span className="text-xl">
            <AddCircle />
          </span>
          <span>Add Bank Account</span>
        </button>
      </div>
    </div>
  );
}
