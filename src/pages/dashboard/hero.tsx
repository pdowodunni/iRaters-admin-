import { StatBox } from "../../components/shared/stat-box";
import { LineChart, type ChartPoint } from "../../components/shared/line-chart";
import { TransactionsTable } from "../../components/shared/transaction-table";
import { useState } from "react";
import { Ellipses } from "../../assets/icons";

export default function DashboardPage() {
  const stats = [
    {
      label: "Total Orders",
      value: 7_265,
      change: 11.01,
      bgColor: "bg-[#E8EAFC]",
    },
    {
      label: "Crypto Bought",
      value: 3_671,
      change: -0.03,
      bgColor: "bg-[#DEE9FD]",
    },
    {
      label: "Total Revenue",
      value: 256,
      change: 15.03,
      bgColor: "bg-[#E2E4FB]",
    },
    { label: "New Users", value: 2_318, change: 6.08, bgColor: "bg-[#E0ECFD]" },
    {
      label: "Active Users",
      value: 7_265,
      change: 11.01,
      bgColor: "bg-[#DEE9FD]",
    },
    {
      label: "Transactions",
      value: 3_671,
      change: -0.03,
      bgColor: "bg-[#E8EAFC]",
    },
    {
      label: "New Signups",
      value: 2_318,
      change: 6.08,
      bgColor: "bg-[#E0ECFD]",
    },
    {
      label: "Pending Orders",
      value: 256,
      change: 15.03,
      bgColor: "bg-[#E2E4FB]",
    },
  ];

  interface Tab {
    name: "Users" | "Transactions" | "Revenue" | "Market Overview";
  }

  const tab: Tab[] = [
    {
      name: "Users",
    },
    {
      name: "Transactions",
    },
    {
      name: "Revenue",
    },
    {
      name: "Market Overview",
    },
  ];

  const chartData: ChartPoint[] = [
    { x: "Jan", y: 500 },
    { x: "Feb", y: 450 },
    { x: "Mar", y: 600 },
    { x: "Apr", y: 700 },
    { x: "May", y: 650 },
    { x: "Jun", y: 720 },
  ];

  const [currentTab, setCurrentTab] = useState<
    "Users" | "Transactions" | "Revenue" | "Market Overview"
  >("Users");

  return (
    <div className="space-y-16">
      {/* Stats grid */}
      <div className="grid items-center grid-col-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatBox
            key={i}
            label={s.label}
            value={s.value}
            changePercent={s.change}
            bgColor={s.bgColor}
          />
        ))}
      </div>

      {/* Line graph */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="mb-3 flex overflow-y-auto max-w-full justify-between items-center">
          <div className="flex gap-4 text-[#00000066] font-quicksand-bold text-lg">
            {tab.map((itm, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentTab(itm.name)}
                className={`${
                  currentTab === itm.name && "text-primary-2"
                } cursor-pointer whitespace-nowrap`}
              >
                {itm.name}
              </div>
            ))}
          </div>

          <div className="flex gap-4 items-center ">
            <select
              name="£"
              id=""
              className="bg-[#0000000A] px-3 py-2 rounded-[8px]"
            >
              <option value="oneWeek">1 Week</option>
              <option value="twoWeek">2 Week</option>
              <option value="threeWeek">3 Week</option>
            </select>

            <div className="bg-[#0000000A] px-4 py-3 rounded-[8px] backdrop-hue-rotate-90">
              <Ellipses />
            </div>
          </div>
        </div>
        <LineChart data={chartData} />
      </div>

      {/* Transactions */}
      <div>
        <TransactionsTable />
      </div>
    </div>
  );
}
