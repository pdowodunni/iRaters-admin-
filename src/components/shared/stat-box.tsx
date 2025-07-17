import { StatTrend } from "../../assets/icons";

interface StatBoxProps {
  label: string;
  value: number | string;
  changePercent: number;
  bgColor?: string;
}

export function StatBox({
  label,
  value,
  changePercent,
  bgColor = "bg-blue-50",
}: StatBoxProps) {
  const isPositive = changePercent >= 0;
  return (
    <div
      className={`${bgColor} rounded-[24px] p-[24px] flex flex-col justify-between min-w-[270px] max-w-full h-[132px]`}
    >
      <div className="flex items-center justify-between">
        <span className="text-light-text text-[16px]">{label}</span>
        <div
  className={`
      flex flex-row justify-center items-center
    py-1 px-2
    w-[44px] h-[36px]
    bg-[rgba(255,255,255,0.04)]
    shadow-[0_1px_0_rgba(0,0,0,0.1)]
    rounded-[80px]
    flex-none order-1 grow-0`}
>
  <span className={`${isPositive && "rotate-180"}`}><StatTrend/></span>
  
</div>

      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-[32px] text-light-text font-bold">{value}</span>
        <span
          className={`text-sm font-medium 
            ${isPositive ? "text-light-text" : "text-light-text"}
          `}
        >
          {isPositive ? "+" : ""}
          {changePercent.toFixed(2)}%
        </span>
      </div>
    </div>
  );
}
