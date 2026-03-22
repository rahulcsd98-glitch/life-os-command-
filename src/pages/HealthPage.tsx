import { useState } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, AreaChart, Area,
} from "recharts";
import { Heart, Moon, Footprints, Flame, Droplets, Brain, Eye, Dumbbell, Activity } from "lucide-react";

const weeklyHealth = [
  { day: "Mon", heartRate: 72, sleep: 7.5, steps: 8200, calories: 2100, water: 2.5, stress: 35 },
  { day: "Tue", heartRate: 68, sleep: 8, steps: 10500, calories: 1950, water: 3, stress: 28 },
  { day: "Wed", heartRate: 75, sleep: 6.5, steps: 6800, calories: 2300, water: 2, stress: 55 },
  { day: "Thu", heartRate: 70, sleep: 7, steps: 9200, calories: 2050, water: 2.8, stress: 40 },
  { day: "Fri", heartRate: 74, sleep: 7.5, steps: 7500, calories: 2200, water: 2.3, stress: 45 },
  { day: "Sat", heartRate: 65, sleep: 9, steps: 12000, calories: 1800, water: 3.2, stress: 20 },
  { day: "Sun", heartRate: 67, sleep: 8.5, steps: 5400, calories: 2400, water: 2.1, stress: 30 },
];

const radarData = [
  { metric: "Cardio", value: 82 },
  { metric: "Strength", value: 65 },
  { metric: "Flexibility", value: 55 },
  { metric: "Sleep", value: 88 },
  { metric: "Nutrition", value: 72 },
  { metric: "Mental", value: 78 },
];

const sleepBreakdown = [
  { stage: "Deep", hours: 1.8, color: "hsl(271 76% 53%)" },
  { stage: "Light", hours: 3.5, color: "hsl(187 100% 50%)" },
  { stage: "REM", hours: 1.5, color: "hsl(338 100% 59%)" },
  { stage: "Awake", hours: 0.7, color: "hsl(220 10% 50%)" },
];

const bodyMetrics = [
  { label: "BMI", value: "22.4", status: "Normal", icon: Activity, color: "hsl(150 100% 50%)" },
  { label: "Body Fat", value: "18%", status: "Healthy", icon: Dumbbell, color: "hsl(187 100% 50%)" },
  { label: "Muscle Mass", value: "42%", status: "Good", icon: Dumbbell, color: "hsl(271 76% 53%)" },
  { label: "Hydration", value: "62%", status: "Moderate", icon: Droplets, color: "hsl(187 100% 70%)" },
];

const nutritionData = [
  { nutrient: "Protein", current: 120, target: 150, unit: "g" },
  { nutrient: "Carbs", current: 250, target: 300, unit: "g" },
  { nutrient: "Fat", current: 65, target: 70, unit: "g" },
  { nutrient: "Fiber", current: 22, target: 30, unit: "g" },
];

const mentalHealthData = [
  { day: "Mon", mood: 7, focus: 8, anxiety: 3 },
  { day: "Tue", mood: 8, focus: 9, anxiety: 2 },
  { day: "Wed", mood: 5, focus: 6, anxiety: 6 },
  { day: "Thu", mood: 7, focus: 7, anxiety: 4 },
  { day: "Fri", mood: 6, focus: 5, anxiety: 5 },
  { day: "Sat", mood: 9, focus: 8, anxiety: 1 },
  { day: "Sun", mood: 8, focus: 7, anxiety: 2 },
];

const quickMetrics = [
  { label: "Heart Rate", value: "70 bpm", sub: "Resting avg", icon: Heart, color: "hsl(338 100% 59%)" },
  { label: "Sleep", value: "7.7 hrs", sub: "Avg nightly", icon: Moon, color: "hsl(271 76% 53%)" },
  { label: "Steps", value: "8,514", sub: "Daily avg", icon: Footprints, color: "hsl(187 100% 50%)" },
  { label: "Calories", value: "2,114", sub: "Daily avg", icon: Flame, color: "hsl(150 100% 50%)" },
  { label: "Water", value: "2.6 L", sub: "Daily avg", icon: Droplets, color: "hsl(187 100% 70%)" },
  { label: "Stress", value: "36%", sub: "Avg level", icon: Brain, color: "hsl(338 100% 70%)" },
];

const chartTooltipStyle = {
  background: "hsl(240 12% 8% / 0.95)",
  border: "1px solid hsl(187 100% 50% / 0.2)",
  borderRadius: 8,
  fontSize: 11,
};

function NutrientBar({ nutrient, current, target, unit }: { nutrient: string; current: number; target: number; unit: string }) {
  const pct = Math.min((current / target) * 100, 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{nutrient}</span>
        <span className="text-foreground">{current}{unit} / {target}{unit}</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: pct >= 90 ? "hsl(150 100% 50%)" : pct >= 60 ? "hsl(187 100% 50%)" : "hsl(338 100% 59%)",
            boxShadow: `0 0 6px ${pct >= 90 ? "hsl(150 100% 50% / 0.4)" : "hsl(187 100% 50% / 0.4)"}`,
          }}
        />
      </div>
    </div>
  );
}

export default function HealthPage() {
  const [tab, setTab] = useState<"vitals" | "body" | "mental">("vitals");

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Health Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Comprehensive physical and mental health monitoring</p>
        </motion.div>

        {/* Quick metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-panel p-3 text-center group hover:scale-[1.02] transition-transform"
            >
              <m.icon className="w-4 h-4 mx-auto mb-1 transition-all" style={{ color: m.color }} />
              <p className="text-[9px] font-display tracking-wider text-muted-foreground uppercase">{m.label}</p>
              <p className="text-lg font-display font-bold text-foreground mt-0.5">{m.value}</p>
              <p className="text-[9px] text-muted-foreground/60">{m.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 glass-panel p-1 w-fit">
          {(["vitals", "body", "mental"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-xs font-display tracking-wider uppercase transition-all ${
                tab === t ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "vitals" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Heart Rate & Sleep */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Heart Rate & Sleep</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={weeklyHealth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                    <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Line type="monotone" dataKey="heartRate" stroke="hsl(338 100% 59%)" strokeWidth={2} dot={false} name="Heart Rate" />
                    <Line type="monotone" dataKey="sleep" stroke="hsl(271 76% 53%)" strokeWidth={2} dot={false} name="Sleep (hrs)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Steps & Calories */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Steps & Calories</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyHealth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                    <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Bar dataKey="steps" fill="hsl(187 100% 50%)" radius={[4, 4, 0, 0]} opacity={0.8} name="Steps" />
                    <Bar dataKey="calories" fill="hsl(150 100% 50%)" radius={[4, 4, 0, 0]} opacity={0.6} name="Calories" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Wellness Radar */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Wellness Radar</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="hsl(240 10% 18%)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "hsl(220 10% 50%)" }} />
                    <Radar dataKey="value" stroke="hsl(187 100% 50%)" fill="hsl(187 100% 50%)" fillOpacity={0.15} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Stress & Water */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Stress & Hydration</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={weeklyHealth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                    <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Area type="monotone" dataKey="stress" stroke="hsl(338 100% 59%)" fill="hsl(338 100% 59%)" fillOpacity={0.1} strokeWidth={2} name="Stress %" />
                    <Area type="monotone" dataKey="water" stroke="hsl(187 100% 70%)" fill="hsl(187 100% 70%)" fillOpacity={0.1} strokeWidth={2} name="Water (L)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "body" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {bodyMetrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-panel-glow p-4 text-center"
                >
                  <m.icon className="w-5 h-5 mx-auto mb-2" style={{ color: m.color }} />
                  <p className="text-xl font-display font-bold text-foreground">{m.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                  <span
                    className="text-[9px] px-2 py-0.5 rounded-full mt-1 inline-block"
                    style={{ backgroundColor: `${m.color}20`, color: m.color }}
                  >
                    {m.status}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sleep breakdown */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Sleep Stages (Last Night)</h3>
                <div className="space-y-3">
                  {sleepBreakdown.map((s) => (
                    <div key={s.stage} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{s.stage}</span>
                        <span className="text-foreground">{s.hours} hrs</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(s.hours / 7.5) * 100}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: s.color, boxShadow: `0 0 8px ${s.color}40` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nutrition */}
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Nutrition Tracking</h3>
                <div className="space-y-4">
                  {nutritionData.map((n) => (
                    <NutrientBar key={n.nutrient} {...n} />
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-border/20 flex justify-between text-xs text-muted-foreground">
                  <span>Total Calories: 2,114 kcal</span>
                  <span>Target: 2,200 kcal</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "mental" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-panel-glow p-5">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Mood & Focus Trends</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={mentalHealthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                    <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <YAxis domain={[0, 10]} stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Line type="monotone" dataKey="mood" stroke="hsl(150 100% 50%)" strokeWidth={2} dot={{ r: 3 }} name="Mood" />
                    <Line type="monotone" dataKey="focus" stroke="hsl(187 100% 50%)" strokeWidth={2} dot={{ r: 3 }} name="Focus" />
                    <Line type="monotone" dataKey="anxiety" stroke="hsl(338 100% 59%)" strokeWidth={2} dot={{ r: 3 }} name="Anxiety" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-panel-glow p-5 space-y-4">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Mental Wellness Score</h3>
                {[
                  { label: "Overall Mood", score: 7.1, max: 10, color: "hsl(150 100% 50%)" },
                  { label: "Focus Quality", score: 7.1, max: 10, color: "hsl(187 100% 50%)" },
                  { label: "Anxiety Level", score: 3.3, max: 10, color: "hsl(338 100% 59%)", inverted: true },
                  { label: "Sleep Quality", score: 8.2, max: 10, color: "hsl(271 76% 53%)" },
                  { label: "Mindfulness", score: 6.5, max: 10, color: "hsl(187 100% 70%)" },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="text-foreground font-medium">{item.score}/10</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.score / item.max) * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}40` }}
                      />
                    </div>
                  </div>
                ))}

                <div className="mt-3 p-3 rounded-lg bg-muted/30 border border-border/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Brain className="w-4 h-4 text-primary" />
                    <span className="text-xs font-display text-foreground">AI Insight</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    Your stress levels spike mid-week. Consider scheduling breaks on Wednesday and Thursday.
                    Your weekend mood is consistently higher — try to incorporate weekend activities into weekdays.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
