import { StatBox } from "../../components/shared/stat-box";
import { LineChart, type ChartPoint } from "../../components/shared/line-chart";
import { TransactionsTable } from "../../components/shared/transaction-table";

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

  const chartData: ChartPoint[] = [
    { x: "Jan", y: 500 },
    { x: "Feb", y: 450 },
    { x: "Mar", y: 600 },
    { x: "Apr", y: 700 },
    { x: "May", y: 650 },
    { x: "Jun", y: 720 },
  ];

  return (
    <div className="space-y-16">
      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
        {/* tabs could go here */}
        <LineChart data={chartData} />
      </div>

      {/* Transactions */}
      <div>
        <TransactionsTable />
      </div>
    </div>
  );
}
