import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import LifeScoreGauge from "@/components/LifeScoreGauge";
import HabitGraph from "@/components/HabitGraph";
import EnergyHeatmap from "@/components/EnergyHeatmap";
import FocusMeter from "@/components/FocusMeter";
import FuturePredictionPanel from "@/components/FuturePredictionPanel";
import AnimatedCounter from "@/components/AnimatedCounter";
import TiltCard from "@/components/TiltCard";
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
    { label: "Habits Tracked", value: habits.length, change: habits.length > 0 ? `+${habits.length}` : "0", icon: Target, glow: "187 100% 50%" },
    { label: "Day Streak", value: maxStreak, change: maxStreak > 0 ? "+1" : "0", icon: Zap, glow: "150 100% 50%" },
    { label: "Tasks Active", value: tasks.filter((t: any) => t.status !== "completed").length, change: `${tasks.filter((t: any) => t.status === "completed").length} done`, icon: Brain, glow: "271 76% 53%" },
    { label: "Goals", value: goals.length, change: goals.length > 0 ? `${goals.filter((g: any) => g.status === "active").length} active` : "0", icon: Activity, glow: "338 100% 59%" },
  ];

  useEffect(() => {
    if (bootIndex < bootLines.length) {
      const timer = setTimeout(() => setBootIndex((i) => i + 1), 250);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setBooting(false), 350);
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
          <BootSequence bootIndex={bootIndex} />
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full overflow-y-auto scrollbar-cyber"
          >
            <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
              <DashboardHeader todayScore={todayScore} />
              <StatsRow stats={stats} />
              <WidgetGrid />
              <ActivityFeed recentActivity={recentActivity} />
              {systemReady && <SystemStatusBar tasks={tasks} habits={habits} todayScore={todayScore} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

function BootSequence({ bootIndex }: { bootIndex: number }) {
  return (
    <motion.div
      key="boot"
      className="flex items-center justify-center h-full"
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 0.5 }}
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
              className={i === bootLines.length - 1 ? "text-neon-green" : "text-primary/70"}
            >
              {line}
            </motion.p>
          ))}
          {bootIndex < bootLines.length && (
            <span className="inline-block w-2 h-4 bg-primary animate-pulse-glow" />
          )}
        </div>
        <motion.div className="mt-6 h-1 bg-muted rounded-full overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${(bootIndex / bootLines.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            style={{ boxShadow: "0 0 10px hsl(187 100% 50% / 0.4)" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function DashboardHeader({ todayScore }: { todayScore: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", damping: 20 }}
      className="flex items-center justify-between"
    >
      <div>
        <motion.h1
          className="text-3xl font-display font-bold text-gradient-neon"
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
          transition={{ delay: 0.6 }}
        >
          <span className="flex items-center gap-1.5 text-xs text-neon-green font-display">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            ONLINE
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
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring", damping: 12 }}
        className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-xl"
        style={{
          background: "hsl(240 12% 8% / 0.6)",
          border: "1px solid hsl(187 100% 50% / 0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, hsl(187 100% 50% / 0.1), hsl(271 76% 53% / 0.1))",
            border: "1px solid hsl(187 100% 50% / 0.15)",
          }}
        >
          <span className="font-display text-xs neon-text-blue">OS</span>
        </div>
        <div>
          <p className="text-sm font-display text-foreground">
            <AnimatedCounter value={todayScore} suffix="%" duration={1.5} />
          </p>
          <p className="text-[10px] text-muted-foreground font-display tracking-wider">PRODUCTIVITY</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function StatsRow({ stats }: { stats: any[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
        >
          <TiltCard className="glass-panel p-4 cursor-default" glowColor={stat.glow}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-display tracking-wider text-muted-foreground uppercase">{stat.label}</p>
              <stat.icon className="w-3.5 h-3.5 text-primary/40" />
            </div>
            <div className="flex items-end gap-2">
              <AnimatedCounter
                value={stat.value}
                className="text-2xl font-display font-bold text-foreground"
                duration={1.2}
              />
              <motion.span
                className="text-xs text-neon-green mb-1 font-display"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                {stat.change}
              </motion.span>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}

function WidgetGrid() {
  return (
    <div className="grid grid-cols-12 gap-4 auto-rows-min">
      {/* Life Score - large, central emphasis */}
      <motion.div
        className="col-span-12 md:col-span-4 lg:col-span-3"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <LifeScoreGauge />
      </motion.div>

      {/* Habit Graph - wide */}
      <motion.div
        className="col-span-12 md:col-span-8 lg:col-span-5"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <HabitGraph />
      </motion.div>

      {/* Future Prediction - tall */}
      <motion.div
        className="col-span-12 sm:col-span-6 lg:col-span-4 row-span-2"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <FuturePredictionPanel />
      </motion.div>

      {/* Energy Heatmap */}
      <motion.div
        className="col-span-12 md:col-span-5 lg:col-span-5"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <EnergyHeatmap />
      </motion.div>

      {/* Focus Meter - compact, floating */}
      <motion.div
        className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <FocusMeter />
      </motion.div>
    </div>
  );
}

function ActivityFeed({ recentActivity }: { recentActivity: any[] }) {
  if (recentActivity.length === 0) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
      <TiltCard className="glass-panel p-5">
        <h3 className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-3 uppercase">
          Recent Activity
        </h3>
        <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-cyber">
          {recentActivity.slice(0, 8).map((a: any) => (
            <motion.div
              key={a.id}
              className="flex items-center gap-3 text-xs group"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <Clock className="w-3 h-3 text-primary/50 shrink-0 group-hover:text-primary transition-colors" />
              <span className="text-foreground/80">{a.action.replace(/_/g, " ")}</span>
              <span className="text-muted-foreground ml-auto text-[10px]">
                {formatDistanceToNow(new Date(a.created_at), { addSuffix: true })}
              </span>
            </motion.div>
          ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}

function SystemStatusBar({ tasks, habits, todayScore }: { tasks: any[]; habits: any[]; todayScore: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scaleX: 0.5 }}
      animate={{ opacity: 1, y: 0, scaleX: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="rounded-xl p-3 flex items-center justify-between text-[10px] font-display tracking-wider text-muted-foreground"
      style={{
        background: "hsl(240 12% 8% / 0.5)",
        border: "1px solid hsl(var(--border) / 0.2)",
        backdropFilter: "blur(12px)",
      }}
    >
      <span>MODULES: 7 ACTIVE</span>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-neon-green animate-pulse" /> LIVE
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
  );
}

export default Index;
