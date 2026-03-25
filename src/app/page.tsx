"use client";

import { motion } from "framer-motion";
import { Settings as SettingsIcon } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import MetricsStrip from "@/components/MetricsStrip";
import KanbanBoard from "@/components/KanbanBoard";
import ClientBurndown from "@/components/charts/ClientBurndown";
import ProjectsSection from "@/components/ProjectsSection";
import TeamSection from "@/components/TeamSection";
import AIInsights from "@/components/AIInsights";
import AutomationsSection from "@/components/AutomationsSection";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
    },
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />
      <main className="ml-[260px] flex-1 min-h-screen p-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8 max-w-[1400px]"
        >
          {/* Dashboard */}
          <motion.section variants={item} id="dashboard">
            <h2 className="text-lg font-semibold text-white mb-4">Dashboard</h2>
            <MetricsStrip />
          </motion.section>

          {/* Burndown + Kanban */}
          <motion.section variants={item}>
            <div className="grid grid-cols-5 gap-4">
              <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h3 className="text-sm font-medium text-zinc-300 mb-4">Sprint Burndown</h3>
                <ClientBurndown />
              </div>
              <div className="col-span-3">
                <h3 className="text-sm font-medium text-zinc-300 mb-4">Task Board</h3>
                <KanbanBoard />
              </div>
            </div>
          </motion.section>

          {/* Projects */}
          <motion.section variants={item} id="projects">
            <h2 className="text-lg font-semibold text-white mb-4">Projects</h2>
            <ProjectsSection />
          </motion.section>

          {/* Team */}
          <motion.section variants={item} id="team">
            <h2 className="text-lg font-semibold text-white mb-4">Team</h2>
            <TeamSection />
          </motion.section>

          {/* AI Insights */}
          <motion.section variants={item} id="ai-insights">
            <h2 className="text-lg font-semibold text-white mb-4">AI Insights</h2>
            <AIInsights />
          </motion.section>

          {/* Automations */}
          <motion.section variants={item} id="automations">
            <h2 className="text-lg font-semibold text-white mb-4">Automations</h2>
            <AutomationsSection />
          </motion.section>

          {/* Settings */}
          <motion.section variants={item} id="settings">
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <SettingsIcon className="h-5 w-5 text-zinc-400" />
                <h2 className="text-lg font-semibold text-white">Settings</h2>
              </div>
              <p className="text-sm text-zinc-500">
                Workspace configuration, integrations, and notification preferences.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-6">
                {["General", "Integrations", "Notifications"].map((tab) => (
                  <div
                    key={tab}
                    className="rounded-lg border border-white/10 bg-white/5 p-4 text-center"
                  >
                    <p className="text-sm font-medium text-zinc-300">{tab}</p>
                    <p className="text-xs text-zinc-500 mt-1">Configure {tab.toLowerCase()}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  );
}
