// src/pages/dashboard/DailyRate.tsx
import { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Bank,
  BitcoinRefresh,
  Money,
  People,
  Wallet,
} from "../../assets/icons";

const tabs = [
  { to: "/system/daily-rate", label: "Daily Rate", icon: Money },
  {
    to: "/system/asset-management",
    label: "Asset Management",
    icon: BitcoinRefresh,
  },
  {
    to: "/system/company-wallet",
    label: "Company Wallet",
    icon: Wallet,
  },
  {
    to: "/system/bank-account",
    label: "Bank Account",
    icon: Bank,
  },
  {
    to: "/system/role-management",
    label: "Role Management",
    icon: People,
  },
];

const System = () => {
  const [rate, setRate] = useState<string>("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    // TODO: fetch existing rate from API
    // Example:
    // fetch("/api/system/daily-rate").then(r=>r.json()).then(data=>{
    //   setRate(data.rate);
    //   setLastUpdated(new Date(data.updatedAt));
    // });
    setLastUpdated(new Date("2025-06-06T10:05:00")); // mock
  }, []);

  const saveRate = () => {
    // TODO: POST rate to API
    setLastUpdated(new Date());
  };

  return (
    <div className="w-full">
      {/* <----------- Tab -----------> */}
      <div className="p-4 mb-20 overflow-x-auto z-1">
        <nav className="flex flex-nowrap justify-between relative">
          {tabs.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex px-4 items-center space-x-2 pb-3 z-2 ${
                  isActive
                    ? "text-primary border-b-2 border-primary"
                    : "text-text-dark hover:text-[#9CA3AF] duration-200"
                }`
              }
            >
              <span className="">
                <Icon color="currentColor" />
              </span>
              <span className="font-medium whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
          {/* <----------- Bottom Line -----------> */}
          <div className="w-full absolute bottom-0 h-[2px] bg-gray-200 z-1" />
        </nav>
      </div>
      {/* <----------- Card -----------> */}

      <Outlet />
    </div>
  );
};

export default System;
