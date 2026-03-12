import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/DashboardLayout";

interface SimState {
  study: number;
  sleep: number;
  exercise: number;
  savings: number;
}

function generateProjection(state: SimState) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  return months.map((m) => ({
    month: `M${m}`,
    skill: Math.min(100, 20 + state.study * 3.5 * (m / 12) + Math.random() * 5),
    health: Math.min(100, 30 + state.sleep * 4 * (m / 12) + state.exercise * 3 * (m / 12) + Math.random() * 5),
    finance: Math.min(100, 10 + state.savings * 0.8 * (m / 6) + Math.random() * 5),
  }));
}

const sliders: { key: keyof SimState; label: string; min: number; max: number; unit: string }[] = [
  { key: "study", label: "Study Hours / Day", min: 0, max: 12, unit: "hrs" },
  { key: "sleep", label: "Sleep Hours", min: 4, max: 10, unit: "hrs" },
  { key: "exercise", label: "Exercise Frequency", min: 0, max: 7, unit: "days/wk" },
  { key: "savings", label: "Monthly Savings", min: 0, max: 100, unit: "%" },
];

export default function FutureSimulator() {
  const [state, setState] = useState<SimState>({ study: 4, sleep: 7, exercise: 3, savings: 30 });
  const data = generateProjection(state);

  const update = useCallback((key: keyof SimState, val: number) => {
    setState((prev) => ({ ...prev, [key]: val }));
  }, []);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Future Simulator</h1>
          <p className="text-sm text-muted-foreground mt-1">Adjust parameters to project your future trajectory</p>
        </motion.div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sliders.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-5"
            >
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-foreground">{s.label}</label>
                <span className="font-display text-sm neon-text-blue">
                  {state[s.key]} {s.unit}
                </span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                value={state[s.key]}
                onChange={(e) => update(s.key, Number(e.target.value))}
                className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary
                  [&::-webkit-slider-thumb]:shadow-[0_0_10px_hsl(var(--neon-blue))]"
              />
            </motion.div>
          ))}
        </div>

        {/* Projection Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            { key: "skill", label: "Skill Growth", color: "#00F5FF" },
            { key: "health", label: "Health Score", color: "#8A2BE2" },
            { key: "finance", label: "Financial Growth", color: "#FF2E88" },
          ].map((chart, i) => (
            <motion.div
              key={chart.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass-panel-glow p-5"
            >
              <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-3 uppercase">
                {chart.label}
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                  <XAxis dataKey="month" stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} />
                  <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 10 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(240 12% 8% / 0.9)",
                      border: `1px solid ${chart.color}33`,
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey={chart.key}
                    stroke={chart.color}
                    strokeWidth={2}
                    dot={false}
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
