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
      className={`${bgColor} rounded-[24px] p-[24px] flex flex-col justify-between max-w-[272px] h-[132px]`}
    >
      <div className="text-light-text text-[16px]">{label}</div>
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
