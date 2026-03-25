"use client";

import { Activity, TrendingUp, CheckCircle, Clock } from "lucide-react";
import ClientSparkline from "./charts/ClientSparkline";

interface MetricCard {
  label: string;
  value: string;
  change: string;
  changePositive: boolean;
  icon: React.ElementType;
  color: string;
  sparkData: { value: number }[];
}

const metrics: MetricCard[] = [
  {
    label: "Active Projects",
    value: "12",
    change: "+2 this week",
    changePositive: true,
    icon: Activity,
    color: "#6366f1",
    sparkData: [
      { value: 8 }, { value: 9 }, { value: 8 }, { value: 10 },
      { value: 9 }, { value: 11 }, { value: 10 }, { value: 12 },
    ],
  },
  {
    label: "Sprint Velocity",
    value: "34 pts",
    change: "+12% vs avg",
    changePositive: true,
    icon: TrendingUp,
    color: "#34d399",
    sparkData: [
      { value: 24 }, { value: 28 }, { value: 26 }, { value: 30 },
      { value: 29 }, { value: 32 }, { value: 31 }, { value: 34 },
    ],
  },
  {
    label: "Tasks Completed",
    value: "847",
    change: "+56 today",
    changePositive: true,
    icon: CheckCircle,
    color: "#a78bfa",
    sparkData: [
      { value: 680 }, { value: 710 }, { value: 730 }, { value: 760 },
      { value: 780 }, { value: 810 }, { value: 830 }, { value: 847 },
    ],
  },
  {
    label: "Avg Cycle Time",
    value: "2.4 days",
    change: "-0.3 days",
    changePositive: true,
    icon: Clock,
    color: "#f59e0b",
    sparkData: [
      { value: 3.2 }, { value: 3.0 }, { value: 2.9 }, { value: 2.8 },
      { value: 2.7 }, { value: 2.6 }, { value: 2.5 }, { value: 2.4 },
    ],
  },
];

export default function MetricsStrip() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-zinc-400" />
                <span className="text-xs text-zinc-400">{metric.label}</span>
              </div>
              <span className="text-xs text-emerald-400">{metric.change}</span>
            </div>
            <p className="text-2xl font-bold text-white mb-3">{metric.value}</p>
            <ClientSparkline data={metric.sparkData} color={metric.color} />
          </div>
        );
      })}
    </div>
  );
}
