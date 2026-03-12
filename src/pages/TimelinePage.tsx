import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";

const milestones = [
  { year: 2026, title: "Become React Developer", desc: "Master React ecosystem and land first project.", color: "neon-blue" as const },
  { year: 2027, title: "First Tech Job", desc: "Join a startup or tech company as a frontend engineer.", color: "neon-purple" as const },
  { year: 2028, title: "Launch Side Project", desc: "Ship a SaaS product and gain first 100 users.", color: "neon-pink" as const },
  { year: 2029, title: "Financial Stability", desc: "Build 6-month emergency fund and start investing.", color: "neon-green" as const },
  { year: 2030, title: "Senior Engineer", desc: "Reach senior level with architecture and leadership skills.", color: "neon-blue" as const },
  { year: 2032, title: "Tech Lead", desc: "Lead a team and mentor junior developers.", color: "neon-purple" as const },
];

const colorClasses = {
  "neon-blue": { dot: "glow-dot", text: "neon-text-blue", bg: "bg-neon-blue" },
  "neon-purple": { dot: "glow-dot-purple", text: "neon-text-purple", bg: "bg-neon-purple" },
  "neon-pink": { dot: "glow-dot-pink", text: "neon-text-pink", bg: "bg-neon-pink" },
  "neon-green": { dot: "glow-dot", text: "neon-text-blue", bg: "bg-neon-green" },
};

export default function TimelinePage() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Life Timeline</h1>
          <p className="text-sm text-muted-foreground mt-1">Projected milestones on your journey</p>
        </motion.div>

        {/* Horizontal scroll timeline */}
        <div className="overflow-x-auto scrollbar-cyber pb-4">
          <div className="flex gap-2 items-center min-w-max px-4 py-8">
            {milestones.map((m, i) => {
              const cc = colorClasses[m.color];
              const isExpanded = expanded === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center relative"
                >
                  {/* Connector line */}
                  {i < milestones.length - 1 && (
                    <div className="absolute top-6 left-[50%] w-[200px] h-px bg-border/40" />
                  )}

                  <button
                    onClick={() => setExpanded(isExpanded ? null : i)}
                    className="relative z-10 flex flex-col items-center group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`w-4 h-4 rounded-full ${cc.bg} transition-shadow duration-300`}
                      style={{
                        boxShadow: isExpanded
                          ? `0 0 16px hsl(var(--${m.color})), 0 0 40px hsl(var(--${m.color}) / 0.3)`
                          : `0 0 6px hsl(var(--${m.color}) / 0.5)`,
                      }}
                    />
                    <span className="font-display text-xs mt-3 text-muted-foreground group-hover:text-foreground transition-colors">
                      {m.year}
                    </span>
                    <span className="text-xs mt-1 text-foreground/70 max-w-[140px] text-center leading-tight">
                      {m.title}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -10, height: 0 }}
                        className="glass-panel-glow p-4 mt-3 w-56"
                      >
                        <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Vertical timeline for detail */}
        <div className="space-y-0 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border/30" />
          {milestones.map((m, i) => {
            const cc = colorClasses[m.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                className="relative pl-12 py-4 group"
              >
                <div className={`absolute left-[11px] top-6 ${cc.dot}`} />
                <div className="glass-panel p-4 hover:bg-muted/20 transition-colors">
                  <span className="font-display text-xs text-muted-foreground">{m.year}</span>
                  <h3 className="text-sm font-semibold text-foreground mt-1">{m.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{m.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
