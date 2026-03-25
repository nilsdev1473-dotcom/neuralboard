"use client";

import { GitPullRequest, FileText, Bell, TrendingUp } from "lucide-react";

interface Automation {
  icon: React.ElementType;
  name: string;
  description: string;
  triggers: number;
  active: boolean;
}

const automations: Automation[] = [
  {
    icon: GitPullRequest,
    name: "Auto-assign Reviews",
    description: "Automatically assign code reviews based on expertise and availability",
    triggers: 47,
    active: true,
  },
  {
    icon: FileText,
    name: "Daily Standup Report",
    description: "Generate daily standup summaries from task updates and commits",
    triggers: 5,
    active: true,
  },
  {
    icon: Bell,
    name: "Deadline Alerts",
    description: "Send notifications when tasks approach their due dates",
    triggers: 12,
    active: true,
  },
  {
    icon: TrendingUp,
    name: "Sprint Velocity Tracker",
    description: "Track and report sprint velocity trends across all teams",
    triggers: 14,
    active: false,
  },
];

export default function AutomationsSection() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {automations.map((automation) => {
        const Icon = automation.icon;
        return (
          <div
            key={automation.name}
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Icon className="h-4 w-4 text-zinc-300" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{automation.name}</h4>
                  <p className="text-xs text-zinc-500">{automation.triggers} triggers</p>
                </div>
              </div>
              {/* Toggle */}
              <div
                className={`flex h-5 w-9 items-center rounded-full px-0.5 transition-colors ${
                  automation.active ? "bg-emerald-500" : "bg-zinc-700"
                }`}
              >
                <div
                  className={`h-4 w-4 rounded-full bg-white transition-transform ${
                    automation.active ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">{automation.description}</p>
          </div>
        );
      })}
    </div>
  );
}
