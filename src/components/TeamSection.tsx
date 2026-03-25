"use client";

import ClientActivityDonut from "./charts/ClientActivityDonut";

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  tasksCompleted: number;
  maxTasks: number;
  status: "Online" | "In meeting" | "Offline";
}

const statusColors: Record<string, string> = {
  Online: "bg-emerald-400",
  "In meeting": "bg-amber-400",
  Offline: "bg-zinc-500",
};

const team: TeamMember[] = [
  { initials: "ML", name: "Marie L.", role: "Lead Designer", tasksCompleted: 142, maxTasks: 200, status: "Online" },
  { initials: "TD", name: "Thomas D.", role: "Backend Engineer", tasksCompleted: 198, maxTasks: 200, status: "In meeting" },
  { initials: "LB", name: "Léa B.", role: "Product Manager", tasksCompleted: 87, maxTasks: 200, status: "Online" },
  { initials: "HM", name: "Hugo M.", role: "Frontend Engineer", tasksCompleted: 165, maxTasks: 200, status: "Offline" },
  { initials: "CR", name: "Camille R.", role: "Data Scientist", tasksCompleted: 121, maxTasks: 200, status: "Online" },
  { initials: "LP", name: "Lucas P.", role: "DevOps Engineer", tasksCompleted: 156, maxTasks: 200, status: "In meeting" },
];

const activityLegend = [
  { label: "Development", pct: "40%", color: "bg-indigo-500" },
  { label: "Design", pct: "25%", color: "bg-violet-500" },
  { label: "Strategy", pct: "20%", color: "bg-emerald-400" },
  { label: "Operations", pct: "15%", color: "bg-amber-400" },
];

export default function TeamSection() {
  return (
    <div className="grid grid-cols-5 gap-4">
      {/* Team list */}
      <div className="col-span-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4">Team Members</h3>
        <div className="space-y-3">
          {team.map((member) => (
            <div key={member.name} className="flex items-center gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-700 text-xs font-medium text-zinc-300">
                {member.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white">{member.name}</p>
                  <span className="text-xs text-zinc-500">{member.role}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-zinc-400 tabular-nums">{member.tasksCompleted} tasks</span>
                  <div className="flex-1 h-1 rounded-full bg-zinc-800 overflow-hidden max-w-[120px]">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${(member.tasksCompleted / member.maxTasks) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${statusColors[member.status]}`} />
                <span className="text-xs text-zinc-500">{member.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity donut */}
      <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-2">Activity Distribution</h3>
        <ClientActivityDonut />
        <div className="grid grid-cols-2 gap-2 mt-2">
          {activityLegend.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
              <span className="text-xs text-zinc-400">{item.label}</span>
              <span className="text-xs text-zinc-500 ml-auto">{item.pct}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
