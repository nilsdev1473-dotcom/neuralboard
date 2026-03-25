"use client";

import { Brain, AlertTriangle, Lightbulb, RefreshCw } from "lucide-react";

interface Insight {
  icon: React.ElementType;
  borderColor: string;
  title: string;
  description: string;
}

const insights: Insight[] = [
  {
    icon: AlertTriangle,
    borderColor: "border-l-amber-500",
    title: "Risk Detected",
    description:
      "Data Pipeline Migration is 3 days behind schedule. Resource allocation suggests a bottleneck in the ETL transformation layer. Consider reassigning Thomas D. to unblock progress.",
  },
  {
    icon: Lightbulb,
    borderColor: "border-l-indigo-500",
    title: "Opportunity",
    description:
      "Sprint velocity has increased 12% over the last 3 sprints. Current capacity supports adding 2 more stories to the next sprint without risking burndown targets.",
  },
  {
    icon: RefreshCw,
    borderColor: "border-l-emerald-500",
    title: "Automation Triggered",
    description:
      "34 tasks were auto-completed this week based on CI/CD pipeline results. Auto-assignment routed 12 code reviews to available engineers, reducing review wait time by 40%.",
  },
];

export default function AIInsights() {
  return (
    <div className="rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-400 p-[1px]">
      <div className="rounded-xl bg-zinc-950 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Brain className="h-5 w-5 text-indigo-400" />
          <h3 className="text-sm font-medium text-white">AI Analysis</h3>
          <span className="text-xs text-zinc-500 ml-auto">Updated 5 minutes ago</span>
        </div>
        <div className="space-y-4">
          {insights.map((insight) => {
            const Icon = insight.icon;
            return (
              <div
                key={insight.title}
                className={`rounded-lg border border-white/10 bg-white/5 p-4 border-l-2 ${insight.borderColor}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-4 w-4 text-zinc-400" />
                  <h4 className="text-sm font-medium text-white">{insight.title}</h4>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{insight.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
