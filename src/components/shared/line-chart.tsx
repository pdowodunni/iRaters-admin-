// src/components/LineChart.tsx
import React from "react";
import {
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
  XAxis,
  Area,
  Tooltip,
  CartesianGrid,
} from "recharts";

export interface ChartPoint {
  x: string; // month label
  y: number;
}

interface LineChartProps {
  data: ChartPoint[];
}

export function LineChart({ data }: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={322}>
      <ReLineChart
        data={data}
        margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
      >
        <CartesianGrid stroke="#f0f0f0" />
        <XAxis
          dataKey="x"
          tick={{ fill: "#6B7280" }}
          stroke="white"
          fontSize={12}
        />
        <Tooltip
          contentStyle={{ borderRadius: 8 }}
          itemStyle={{ color: "#1F3E8F" }}
        />
        <CartesianGrid vertical={false} stroke="#EDF2FF" strokeDasharray="0" />

        {/* 3) Gradient fill under the line */}
        <defs>
          <linearGradient id="gradient-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F27B6" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#1F27B6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="y"
          stroke="none"
          fill="url(#gradient-fill)"
        />

        <Line
          type="monotone"
          dataKey="y"
          stroke="#1F27B6"
          strokeWidth={2}
          dot={{ r: 7, stroke: "#2C2C2C", strokeWidth: 4, fill: "white" }}
        />
        <Tooltip
          cursor={{ stroke: "#1F27B6", strokeWidth: 2, opacity: 0.1 }}
          contentStyle={{
            borderRadius: 8,
            border: "none",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        />
      </ReLineChart>
    </ResponsiveContainer>
  );
}
