import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import LifeScoreGauge from "@/components/LifeScoreGauge";
import HabitGraph from "@/components/HabitGraph";
import EnergyHeatmap from "@/components/EnergyHeatmap";
import FocusMeter from "@/components/FocusMeter";
import FuturePredictionPanel from "@/components/FuturePredictionPanel";

const stats = [
  { label: "Habits Tracked", value: "12", change: "+3" },
  { label: "Day Streak", value: "47", change: "+1" },
  { label: "Skills Active", value: "8", change: "+2" },
  { label: "Focus Hours", value: "6.2h", change: "+0.5" },
];

const Index = () => {
  return (
    <DashboardLayout>
      <div className="flex h-full">
        {/* Center Main Panel */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto scrollbar-cyber">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-display font-bold text-gradient-neon">
              Life Command Center
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              System online • All modules operational
            </p>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="glass-panel p-4 hover:bg-muted/20 transition-colors"
              >
                <p className="text-[10px] font-display tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </p>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-2xl font-display font-bold text-foreground">{stat.value}</span>
                  <span className="text-xs text-neon-green mb-1">{stat.change}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <LifeScoreGauge />
            <div className="lg:col-span-2">
              <HabitGraph />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EnergyHeatmap />
            </div>
            <FocusMeter />
          </div>
        </div>

        {/* Right Side Panel */}
        <div className="hidden xl:block w-80 border-l border-border/30 p-4">
          <FuturePredictionPanel />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
