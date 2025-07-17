import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronsUp, ChevronsDown } from "lucide-react";

export interface StatusAction {
  label: string;
  value: string;
}

export interface UpdateStatusSplitButtonProps {
  label?: string;
  actions?: StatusAction[];
  onSelect?: (value: string) => void;
  disabled?: boolean;
  leftColorClass?: string;  
  rightColorClass?: string; 
  direction?: "down" | "up";
}

export default function UpdateStatusButton({
  label = "Update Status",
  actions = [
    
  ],
  onSelect,
  disabled = false,
  leftColorClass = "bg-[#1F27B6]",
  rightColorClass = "bg-[#060D8F]",
  direction = "down",
}: UpdateStatusSplitButtonProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => !disabled && setOpen((o) => !o), [disabled]);



// New test for onclick disable
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) {
        close();
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [open, close]);

  const arrowIcon = open ? <ChevronsUp size={20} /> : <ChevronsDown size={20} />;

  const dropPos =
    direction === "down"
      ? "top-full mt-1 origin-top"
      : "bottom-full mb-1 origin-bottom";

  return (
    <div ref={wrapperRef} className="relative inline-block w-[260px] select-none ">
      {/* Split Button */}
      <div className="flex w-full h-[60px] rounded-[8px] overflow-hidden shadow-sm">
        <button
          type="button"
          disabled={disabled}
          onClick={toggle}
          className={`w-[200px] h-full text-white text-[18px] font-quicksand-Semibold flex items-center justify-center transition-opacity ${
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          } ${leftColorClass}`}
        >
          {label}
        </button>
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={toggle}
          className={`hover:bg-[#4E5FF7] w-[60px] h-full flex items-center justify-center text-white transition-opacity ${
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          } ${rightColorClass}`}
        >
          {arrowIcon}
        </button>
      </div>

      {/* Dropdown */}
      <div
        role="menu"
        className={[
          "absolute left-0 w-full rounded-[12px] bg-white shadow-lg border border-gray-200",
          "transition transform duration-150 ease-out",
          open ? "scale-100 opacity-100 pointer-events-auto" : "scale-95 opacity-0 pointer-events-none",
          dropPos,
        ].join(" ")}
      >
        <ul className="list-none" style={{
          paddingLeft: 0
        }}>
          {actions.map((act) => (
            <li key={act.value} className=" w-full list-none">
              <button
                role="menuitem"
                onClick={() => {
                  onSelect?.(act.value);
                  close();
                }}
                className="w-full font-quicksand-Semibold px-4 py-2.5 text-center text-gray-700 hover:bg-gray-50 text-[18px]"
              >
                {act.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
