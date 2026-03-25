"use client";

interface Project {
  name: string;
  description: string;
  progress: number;
  color: string;
  barColor: string;
  avatars: string[];
  lastUpdated: string;
}

const projects: Project[] = [
  {
    name: "Mobile App v3",
    description: "Complete redesign of the native mobile experience",
    progress: 72,
    color: "bg-indigo-500",
    barColor: "bg-indigo-500",
    avatars: ["ML", "HM", "TD"],
    lastUpdated: "2 hours ago",
  },
  {
    name: "Data Pipeline Migration",
    description: "Migrate legacy ETL pipelines to streaming architecture",
    progress: 45,
    color: "bg-amber-500",
    barColor: "bg-amber-500",
    avatars: ["LP", "CR", "TD"],
    lastUpdated: "5 hours ago",
  },
  {
    name: "Brand Refresh 2026",
    description: "New visual identity and design language system",
    progress: 100,
    color: "bg-emerald-500",
    barColor: "bg-emerald-500",
    avatars: ["ML", "LB"],
    lastUpdated: "1 day ago",
  },
  {
    name: "Customer Portal",
    description: "Self-serve portal for enterprise customers",
    progress: 63,
    color: "bg-indigo-500",
    barColor: "bg-indigo-500",
    avatars: ["HM", "LB", "TD"],
    lastUpdated: "3 hours ago",
  },
  {
    name: "AI Copilot Integration",
    description: "Integrate AI assistant across all product surfaces",
    progress: 28,
    color: "bg-indigo-500",
    barColor: "bg-indigo-500",
    avatars: ["CR", "TD", "LP"],
    lastUpdated: "1 hour ago",
  },
  {
    name: "Security Audit Q2",
    description: "Comprehensive security review and compliance check",
    progress: 89,
    color: "bg-emerald-500",
    barColor: "bg-emerald-500",
    avatars: ["LP", "HM"],
    lastUpdated: "30 min ago",
  },
];

export default function ProjectsSection() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {projects.map((project) => (
        <div
          key={project.name}
          className="flex items-center gap-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
        >
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white truncate">{project.name}</h3>
            <p className="text-xs text-zinc-500 mt-0.5 truncate">{project.description}</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${project.barColor}`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <span className="text-xs font-medium text-zinc-300 tabular-nums">
                {project.progress}%
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex -space-x-2">
              {project.avatars.map((avatar) => (
                <div
                  key={avatar}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-zinc-900 bg-zinc-700 text-[10px] font-medium text-zinc-300"
                >
                  {avatar}
                </div>
              ))}
            </div>
            <span className="text-[10px] text-zinc-500">{project.lastUpdated}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
