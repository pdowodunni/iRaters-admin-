import React, { useState, type Dispatch, type SetStateAction } from "react";
import { X } from "lucide-react";
import { CloseCircle } from "../../assets/icons";

export type FilterField =
  | {
      key: string;
      label: string;
      type: "select";
      options: string[];
    }
  | {
      key: string;
      label: string;
      type: "dateRange";
    }
  | {
      key: string;
      label: string;
      type: "text";
      placeholder?: string;
    };

export interface FilterValues {
  [key: string]: any;
}

export interface FilterPanelProps {
  fields: FilterField[];
  initial?: FilterValues;
  setShowFilter: Dispatch<SetStateAction<boolean>>;
  onApply: (values: FilterValues) => void;
  onResetAll?: () => void;
}

export default function FilterPanel({
  fields,
  initial = {},
  setShowFilter,

  onApply,
  onResetAll,
}: FilterPanelProps) {
  const [values, setValues] = useState<FilterValues>(initial);

  const handleChange = (key: string, val: any) => {
    setValues((v) => ({ ...v, [key]: val }));
  };

  const handleReset = (key: string) => {
    setValues((v) => {
      const copy = { ...v };
      delete copy[key];
      return copy;
    });
  };

  return (
    <div className="absolute top-full right-5 mt-2 w-80 bg-white rounded-xl shadow-lg z-20 overflow-hidden">
      <div className="flex justify-between items-center px-4 py-3 border-b border-[#D5D5D5]">
        <div>
          <p className="font-semibold">Filter</p>
        </div>
        <button onClick={() => setShowFilter(false)}>
          <CloseCircle />
        </button>
      </div>
      <div className="p-4">
        {fields.map((f) => (
          <div key={f.key} className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <label className="text-sm font-medium">{f.label}</label>
              {values[f.key] !== undefined && (
                <button
                  onClick={() => handleReset(f.key)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            {f.type === "select" && (
              <select
                value={values[f.key] || ""}
                onChange={(e) =>
                  handleChange(f.key, e.target.value || undefined)
                }
                className="w-full border rounded-[8px] border-[#D5D5D5] text-light-text px-2 py-3 text-sm"
              >
                <option value="">All</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            )}
            {f.type === "dateRange" && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={values[f.key]?.from || ""}
                  onChange={(e) =>
                    handleChange(f.key, {
                      ...values[f.key],
                      from: e.target.value,
                    })
                  }
                  className="rounded-[8px] border border-[#D5D5D5] text-light-text px-2 py-3 text-sm"
                />
                <input
                  type="date"
                  value={values[f.key]?.to || ""}
                  onChange={(e) =>
                    handleChange(f.key, {
                      ...values[f.key],
                      to: e.target.value,
                    })
                  }
                  className="rounded-[8px] border border-[#D5D5D5] text-light-text px-2 py-3 text-sm"
                />
              </div>
            )}
            {f.type === "text" && (
              <input
                type="text"
                placeholder={f.placeholder || ""}
                value={values[f.key] || ""}
                onChange={(e) =>
                  handleChange(f.key, e.target.value || undefined)
                }
                className="w-full border rounded-[8px] border-[#D5D5D5] text-light-text px-2 py-3 text-sm"
              />
            )}
          </div>
        ))}

        <div className="flex justify-between">
          <button
            onClick={() => {
              setValues({});
              onResetAll?.();
            }}
            className="px-8 py-3 border border-primary-2 rounded-[8px] text-primary-2 text-sm"
          >
            Reset All
          </button>
          <button
            onClick={() => onApply(values)}
            className="px-8 py-3 bg-primary-2 text-white rounded-[8px] text-sm"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
