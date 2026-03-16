import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import LifeScoreGauge from "@/components/LifeScoreGauge";
import HabitGraph from "@/components/HabitGraph";
import EnergyHeatmap from "@/components/EnergyHeatmap";
import FocusMeter from "@/components/FocusMeter";
import FuturePredictionPanel from "@/components/FuturePredictionPanel";
import { Zap, Activity, Target, Brain, Shield, Wifi, Clock } from "lucide-react";
import { useDashboardData } from "@/hooks/useDashboardData";
import { formatDistanceToNow } from "date-fns";

const bootLines = [
  "INITIALIZING LIFE OS v3.7.1...",
  "LOADING NEURAL INTERFACE...",
  "SCANNING BIOMETRIC DATA...",
  "CONNECTING TO PREDICTION ENGINE...",
  "CALIBRATING HOLOGRAPHIC DISPLAY...",
  "SYSTEM ONLINE ✓",
];

const Index = () => {
  const [booting, setBooting] = useState(true);
  const [bootIndex, setBootIndex] = useState(0);
  const [systemReady, setSystemReady] = useState(false);
  const { data, loading } = useDashboardData();

  const habits = data?.habits ?? [];
  const tasks = data?.tasks ?? [];
  const goals = data?.goals ?? [];
  const recentActivity = data?.recentActivity ?? [];
  const weeklyAnalytics = data?.weeklyAnalytics ?? [];

  const maxStreak = habits.length > 0 ? Math.max(...habits.map((h: any) => h.streak)) : 0;
  const todayScore = weeklyAnalytics.length > 0 ? weeklyAnalytics[0]?.productivity_score ?? 0 : 0;

  const stats = [
    { label: "Habits Tracked", value: String(habits.length), change: habits.length > 0 ? `+${habits.length}` : "0", icon: Target, color: "primary" },
    { label: "Day Streak", value: String(maxStreak), change: maxStreak > 0 ? `+1` : "0", icon: Zap, color: "neon-green" },
    { label: "Tasks Active", value: String(tasks.filter((t: any) => t.status !== "completed").length), change: `${tasks.filter((t: any) => t.status === "completed").length} done`, icon: Brain, color: "secondary" },
    { label: "Goals", value: String(goals.length), change: goals.length > 0 ? `${goals.filter((g: any) => g.status === "active").length} active` : "0", icon: Activity, color: "accent" },
  ];

  useEffect(() => {
    if (bootIndex < bootLines.length) {
      const timer = setTimeout(() => setBootIndex((i) => i + 1), 280);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setBooting(false), 400);
      return () => clearTimeout(timer);
    }
  }, [bootIndex]);

  useEffect(() => {
    if (!booting) {
      const timer = setTimeout(() => setSystemReady(true), 200);
      return () => clearTimeout(timer);
    }
  }, [booting]);

  return (
    <DashboardLayout>
      <AnimatePresence mode="wait">
        {booting ? (
          <motion.div
            key="boot"
            className="flex items-center justify-center h-full"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-lg w-full p-8">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-8 origin-left"
                transition={{ duration: 0.5 }}
              />
              <div className="font-display text-xs tracking-[0.3em] space-y-2">
                {bootLines.slice(0, bootIndex).map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    className={`${i === bootLines.length - 1 ? "text-neon-green" : "text-primary/70"}`}
                  >
                    {line}
                  </motion.p>
                ))}
                {bootIndex < bootLines.length && (
                  <span className="inline-block w-2 h-4 bg-primary animate-pulse-glow" />
                )}
              </div>
              <motion.div
                className="mt-6 h-1 bg-muted rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${(bootIndex / bootLines.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full overflow-y-auto scrollbar-cyber"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: -60, rotateX: 40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, type: "spring", damping: 15 }}
                className="relative overflow-hidden"
                style={{ perspective: "1000px" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <motion.h1
                      className="text-3xl font-display font-bold text-gradient-neon glitch-text"
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      animate={{ clipPath: "inset(0 0% 0 0)" }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      Life Command Center
                    </motion.h1>
                    <motion.div
                      className="flex items-center gap-3 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      <span className="flex items-center gap-1.5 text-xs text-neon-green font-display">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                        SYSTEM ONLINE
                      </span>
                      <span className="text-border">|</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Shield className="w-3 h-3" /> SECURE
                      </span>
                      <span className="text-border">|</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Wifi className="w-3 h-3" /> REALTIME
                      </span>
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring", damping: 10 }}
                    className="hidden md:flex items-center gap-2 glass-panel px-4 py-2"
                  >
                    <div className="w-8 h-8 rounded-full holographic-gradient neon-border flex items-center justify-center">
                      <span className="font-display text-xs neon-text-blue">OS</span>
                    </div>
                    <div>
                      <p className="text-xs font-display text-foreground">Score: {todayScore}%</p>
                      <p className="text-[10px] text-muted-foreground">Productivity</p>
                    </div>
                  </motion.div>
                </div>
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                >
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line" />
                </motion.div>
              </motion.div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, rotateY: 90, scale: 0.5, z: -200 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1, z: 0 }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.7, type: "spring", damping: 12 }}
                    whileHover={{ scale: 1.05, y: -4, boxShadow: "0 0 30px hsl(var(--neon-blue) / 0.2)" }}
                    className="glass-panel p-4 cursor-default relative overflow-hidden group"
                    style={{ transformStyle: "preserve-3d", perspective: "600px" }}
                  >
                    <motion.div className="absolute inset-0 holographic-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] font-display tracking-wider text-muted-foreground uppercase">{stat.label}</p>
                        <stat.icon className="w-3.5 h-3.5 text-primary opacity-50" />
                      </div>
                      <div className="flex items-end gap-2">
                        <motion.span
                          className="text-2xl font-display font-bold text-foreground"
                          initial={{ opacity: 0, scale: 2, filter: "blur(10px)" }}
                          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                          transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
                        >
                          {stat.value}
                        </motion.span>
                        <motion.span
                          className="text-xs text-neon-green mb-1 font-display"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.2 + i * 0.1 }}
                        >
                          {stat.change}
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bento Grid Layout */}
              <div className="grid grid-cols-12 gap-4">
                <motion.div
                  className="col-span-12 md:col-span-4 lg:col-span-3"
                  initial={{ opacity: 0, x: -100, rotateZ: -5 }}
                  animate={{ opacity: 1, x: 0, rotateZ: 0 }}
                  transition={{ delay: 0.6, duration: 0.8, type: "spring", damping: 14 }}
                >
                  <LifeScoreGauge />
                </motion.div>

                <motion.div
                  className="col-span-12 md:col-span-8 lg:col-span-5"
                  initial={{ opacity: 0, y: 80, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.75, duration: 0.7, type: "spring", damping: 14 }}
                >
                  <HabitGraph />
                </motion.div>

                <motion.div
                  className="col-span-12 sm:col-span-6 lg:col-span-4 row-span-2"
                  initial={{ opacity: 0, x: 100, rotateY: -30 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ delay: 0.9, duration: 0.8, type: "spring", damping: 14 }}
                  style={{ perspective: "800px" }}
                >
                  <FuturePredictionPanel />
                </motion.div>

                <motion.div
                  className="col-span-12 md:col-span-5 lg:col-span-5"
                  initial={{ opacity: 0, y: 60, rotateX: 15 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 1.0, duration: 0.7, type: "spring", damping: 14 }}
                  style={{ perspective: "800px" }}
                >
                  <EnergyHeatmap />
                </motion.div>

                <motion.div
                  className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3"
                  initial={{ opacity: 0, scale: 0, rotate: 180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1.15, duration: 0.8, type: "spring", damping: 12 }}
                >
                  <FocusMeter />
                </motion.div>
              </div>

              {/* Recent Activity Feed */}
              {recentActivity.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="glass-panel p-5"
                >
                  <h3 className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-3 uppercase">Recent Activity</h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-cyber">
                    {recentActivity.slice(0, 8).map((a: any) => (
                      <div key={a.id} className="flex items-center gap-3 text-xs">
                        <Clock className="w-3 h-3 text-primary/50 shrink-0" />
                        <span className="text-foreground/80">{a.action.replace(/_/g, " ")}</span>
                        <span className="text-muted-foreground ml-auto text-[10px]">
                          {formatDistanceToNow(new Date(a.created_at), { addSuffix: true })}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* System Status Bar */}
              {systemReady && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scaleX: 0.3 }}
                  animate={{ opacity: 1, y: 0, scaleX: 1 }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="glass-panel p-3 flex items-center justify-between text-[10px] font-display tracking-wider text-muted-foreground"
                >
                  <span>MODULES: 7 ACTIVE</span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-neon-green" /> REALTIME
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-primary" /> TASKS {tasks.length}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-secondary" /> HABITS {habits.length}
                    </span>
                  </div>
                  <span>SCORE: {todayScore}%</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default Index;
