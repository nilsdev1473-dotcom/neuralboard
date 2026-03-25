"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const burndownData = [
  { day: 1, ideal: 100, actual: 105 },
  { day: 2, ideal: 93, actual: 98 },
  { day: 3, ideal: 86, actual: 92 },
  { day: 4, ideal: 79, actual: 85 },
  { day: 5, ideal: 71, actual: 76 },
  { day: 6, ideal: 64, actual: 68 },
  { day: 7, ideal: 57, actual: 60 },
  { day: 8, ideal: 50, actual: 52 },
  { day: 9, ideal: 43, actual: 40 },
  { day: 10, ideal: 36, actual: 32 },
  { day: 11, ideal: 29, actual: 24 },
  { day: 12, ideal: 21, actual: 16 },
  { day: 13, ideal: 14, actual: 9 },
  { day: 14, ideal: 7, actual: 3 },
];

export default function BurndownChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={burndownData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="day"
            tickFormatter={(v: number) => `D${v}`}
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={{ stroke: "#27272a" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "#18181b",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelFormatter={(v) => `Day ${v}`}
          />
          <Line
            type="linear"
            dataKey="ideal"
            stroke="#71717a"
            strokeWidth={1.5}
            strokeDasharray="6 3"
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
