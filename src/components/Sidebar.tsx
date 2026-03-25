"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Brain,
  Zap,
  Settings,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  sectionId: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, sectionId: "dashboard" },
  { id: "projects", label: "Projects", icon: FolderKanban, sectionId: "projects" },
  { id: "team", label: "Team", icon: Users, sectionId: "team" },
  { id: "ai-insights", label: "AI Insights", icon: Brain, sectionId: "ai-insights" },
  { id: "automations", label: "Automations", icon: Zap, sectionId: "automations" },
  { id: "settings", label: "Settings", icon: Settings, sectionId: "settings" },
];

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");

  const handleNav = (item: NavItem) => {
    setActive(item.id);
    document.getElementById(item.sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col bg-zinc-950 border-r border-white/5">
      {/* Logo */}
      <div className="px-6 py-8">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-emerald-400 bg-clip-text text-transparent">
          NeuralBoard
        </h1>
        <p className="text-xs text-zinc-500 mt-1">AI Command Center</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-white/5 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-emerald-400 text-xs font-bold text-white">
            NR
          </div>
          <div>
            <p className="text-sm font-medium text-white">Nils R.</p>
            <p className="text-xs text-zinc-500">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
