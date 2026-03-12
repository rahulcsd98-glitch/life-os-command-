import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

const weeklyHealth = [
  { day: "Mon", heartRate: 72, sleep: 7.5, steps: 8200 },
  { day: "Tue", heartRate: 68, sleep: 8, steps: 10500 },
  { day: "Wed", heartRate: 75, sleep: 6.5, steps: 6800 },
  { day: "Thu", heartRate: 70, sleep: 7, steps: 9200 },
  { day: "Fri", heartRate: 74, sleep: 7.5, steps: 7500 },
  { day: "Sat", heartRate: 65, sleep: 9, steps: 12000 },
  { day: "Sun", heartRate: 67, sleep: 8.5, steps: 5400 },
];

const radarData = [
  { metric: "Cardio", value: 82 },
  { metric: "Strength", value: 65 },
  { metric: "Flexibility", value: 55 },
  { metric: "Sleep", value: 88 },
  { metric: "Nutrition", value: 72 },
  { metric: "Mental", value: 78 },
];

export default function HealthPage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Health Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor your physical and mental well-being</p>
        </motion.div>

        {/* Quick metrics */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Avg Heart Rate", value: "70 bpm", color: "neon-pink" },
            { label: "Avg Sleep", value: "7.7 hrs", color: "neon-purple" },
            { label: "Avg Steps", value: "8,514", color: "neon-blue" },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-4 text-center"
            >
              <p className="text-[10px] font-display tracking-wider text-muted-foreground uppercase">{m.label}</p>
              <p className={`text-xl font-display font-bold mt-1 neon-text-${m.color === "neon-pink" ? "pink" : m.color === "neon-purple" ? "purple" : "blue"}`}>
                {m.value}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel-glow p-5"
          >
            <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Weekly Vitals</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyHealth}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 11 }} />
                <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(240 12% 8% / 0.9)", border: "1px solid hsl(187 100% 50% / 0.2)", borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="heartRate" stroke="#FF2E88" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sleep" stroke="#8A2BE2" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel-glow p-5"
          >
            <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Wellness Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(240 10% 18%)" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "hsl(220 10% 50%)" }} />
                <Radar dataKey="value" stroke="#00F5FF" fill="#00F5FF" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
