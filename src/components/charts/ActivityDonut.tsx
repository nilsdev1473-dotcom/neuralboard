"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Development", value: 40, color: "#6366f1" },
  { name: "Design", value: 25, color: "#8b5cf6" },
  { name: "Strategy", value: 20, color: "#34d399" },
  { name: "Operations", value: 15, color: "#f59e0b" },
];

export default function ActivityDonut() {
  return (
    <div style={{ width: "100%", height: 240 }} className="relative">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <p className="text-lg font-bold text-white">Team of 6</p>
        </div>
      </div>
    </div>
  );
}
