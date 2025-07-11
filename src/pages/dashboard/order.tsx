import { useState, useMemo } from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { BTC, TicketStar } from "../../assets/icons";
import { useLocation } from "react-router-dom";

// 1. Define your order type
type Order = {
  id: string;
  userId: string;
  orderType: string;
  fiatAmount: number;
  cryptoAmount: string;
  admin: string;
  date: string;
  status: "completed" | "pending" | "cancelled" | "failed";
};

const allOrders: Order[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `ord-${i + 1}`,
  userId: `usr__8Xf92LpTq${7 + (i % 5)}`,
  orderType: ["Buy BTC", "Buy USDT", "Buy ETH", "Sell USDT"][i % 4],
  fiatAmount: 500_000,
  cryptoAmount: ["0.0012 BTC", "100 USDT", "0.45 ETH", "0.0021 BTC"][i % 4],
  admin: "Abolaji Joseph",
  date: "2025-05-31T10:45:00",
  status: ["completed", "cancelled", "pending", "failed"][
    i % 4
  ] as Order["status"],
}));

export default function OrderManagementPage() {
  // <---------- GET CURRENT PAGE FROM URL PARAMS ---------->
  function useLastPathSegment() {
    const { pathname } = useLocation();
    const segments = pathname.split("/").filter(Boolean);
    return segments.length ? segments : "";
  }

  const subPage = useLastPathSegment()[1] || "";

  const navigate = useNavigate();
  // 3. Tabs & status filter state
  const [tab, setTab] = useState<"Crypto" | "Gift Card">("Crypto");
  const statuses = [
    {
      name: "All",
      href: "/orders/all",
    },
    {
      name: "Pending",
      href: "/orders/pending",
    },
    {
      name: "Cancelled",
      href: "/orders/cancelled",
    },
    {
      name: "Failed",
      href: "/orders/failed",
    },
  ];
  const [filterStatus, setFilterStatus] = useState<"All" | Order["status"]>(
    "All"
  );

  // 4. Filtered data
  const data = useMemo(() => {
    let d = allOrders;
    if (filterStatus !== "All") {
      d = d.filter((o) => o.status === filterStatus);
    }
    return d;
  }, [filterStatus]);

  // 5. Column definitions

  return (
    <div className="w-full space-y-6">
      {/* Top Tabs */}
      <div className=" pt-6">
        <nav className="flex space-x-8 h-[40px] relative">
          {(["Crypto", "Gift Card"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex px-4 items-center space-x-2 pb-3 z-2 ${
                tab === t
                  ? "text-primary border-b-2 border-primary"
                  : "text-text-dark hover:text-[#9CA3AF] duration-200"
              }`}
            >
              {t === "Crypto" ? (
                <span>
                  <BTC color="currentColor" />
                </span>
              ) : (
                <span>
                  <TicketStar color="currentColor" />
                </span>
              )}
              <span className="font-quicksand-bold text-[15px]">{t}</span>
            </button>
          ))}
          <div className="w-full absolute bottom-0 h-[2px] bg-gray-200 z-1" />
        </nav>

        {/* Status Filters */}
        <div className="mt-4 inline-flex space-x-2 bg-white rounded-lg p-2">
          {statuses.map((s) => (
            <button
              key={s.name}
              onClick={() => {
                navigate(s.href);
                setFilterStatus(s as any);
              }}
              className={`px-4 py-2 text-lg rounded-lg font-medium ${
                subPage.toLocaleLowerCase() === s.name.toLocaleLowerCase()
                  ? "bg-[#F4F6FA]"
                  : "text-gray-600 hover:bg-white"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
