"use client";

interface Task {
  title: string;
  priority: "P1" | "P2" | "P3";
  assignee: string;
  dueDate: string;
}

interface Column {
  name: string;
  tasks: Task[];
}

const priorityColors: Record<string, string> = {
  P1: "border-l-rose-500",
  P2: "border-l-amber-500",
  P3: "border-l-indigo-500",
};

const priorityBadgeColors: Record<string, string> = {
  P1: "bg-rose-500/10 text-rose-400",
  P2: "bg-amber-500/10 text-amber-400",
  P3: "bg-indigo-500/10 text-indigo-400",
};

const columns: Column[] = [
  {
    name: "Backlog",
    tasks: [
      { title: "Redesign onboarding flow", priority: "P2", assignee: "ML", dueDate: "Apr 2" },
      { title: "API rate limiter", priority: "P1", assignee: "TD", dueDate: "Mar 28" },
      { title: "Sprint retrospective doc", priority: "P3", assignee: "LB", dueDate: "Apr 5" },
    ],
  },
  {
    name: "In Progress",
    tasks: [
      { title: "Q2 revenue forecast", priority: "P1", assignee: "LB", dueDate: "Mar 30" },
      { title: "Mobile push notifications", priority: "P2", assignee: "HM", dueDate: "Apr 1" },
      { title: "Database migration script", priority: "P1", assignee: "LP", dueDate: "Mar 29" },
      { title: "Update billing module", priority: "P2", assignee: "TD", dueDate: "Apr 3" },
    ],
  },
  {
    name: "Review",
    tasks: [
      { title: "Design system v2", priority: "P2", assignee: "ML", dueDate: "Mar 27" },
      { title: "Customer feedback loop", priority: "P3", assignee: "CR", dueDate: "Apr 4" },
    ],
  },
  {
    name: "Done",
    tasks: [
      { title: "CI/CD pipeline optimization", priority: "P2", assignee: "LP", dueDate: "Mar 24" },
      { title: "Analytics dashboard", priority: "P1", assignee: "HM", dueDate: "Mar 22" },
      { title: "OAuth2 integration", priority: "P3", assignee: "TD", dueDate: "Mar 20" },
    ],
  },
];

export default function KanbanBoard() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((column) => (
        <div key={column.name}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-zinc-300">{column.name}</h3>
            <span className="text-xs text-zinc-500">{column.tasks.length}</span>
          </div>
          <div className="space-y-3">
            {column.tasks.map((task) => (
              <div
                key={task.title}
                className={`rounded-lg border border-white/10 bg-white/5 backdrop-blur-xl p-4 border-l-2 ${priorityColors[task.priority]}`}
              >
                <p className="text-sm font-medium text-white mb-2">{task.title}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${priorityBadgeColors[task.priority]}`}>
                    {task.priority}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-700 text-[10px] font-medium text-zinc-300">
                      {task.assignee}
                    </div>
                    <span className="text-[10px] text-zinc-500">{task.dueDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
