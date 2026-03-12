import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import HabitGraph from "@/components/HabitGraph";

const habits = [
  { name: "Morning Meditation", streak: 23, target: 30, color: "neon-blue" as const },
  { name: "Exercise", streak: 15, target: 30, color: "neon-purple" as const },
  { name: "Reading", streak: 47, target: 50, color: "neon-pink" as const },
  { name: "Hydration", streak: 12, target: 30, color: "neon-blue" as const },
  { name: "Journaling", streak: 8, target: 30, color: "neon-purple" as const },
  { name: "Sleep by 11pm", streak: 19, target: 30, color: "neon-pink" as const },
];

export default function HabitEngine() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Habit Engine</h1>
          <p className="text-sm text-muted-foreground mt-1">Track and optimize your daily routines</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {habits.map((h, i) => (
            <motion.div
              key={h.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel p-5 hover:bg-muted/20 transition-all group cursor-default"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={h.color === "neon-blue" ? "glow-dot" : h.color === "neon-purple" ? "glow-dot-purple" : "glow-dot-pink"} />
                <span className="text-sm font-medium text-foreground">{h.name}</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-2xl font-display font-bold text-foreground">{h.streak}</span>
                  <span className="text-xs text-muted-foreground ml-1">/ {h.target} days</span>
                </div>
              </div>
              <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${h.color === "neon-blue" ? "bg-neon-blue" : h.color === "neon-purple" ? "bg-neon-purple" : "bg-neon-pink"}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(h.streak / h.target) * 100}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <HabitGraph />
      </div>
    </DashboardLayout>
  );
}
