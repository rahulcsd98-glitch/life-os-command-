import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import TiltCard from "./TiltCard";

const data = [
  { day: "Mon", sleep: 85, study: 60, exercise: 70, finances: 50 },
  { day: "Tue", sleep: 78, study: 72, exercise: 65, finances: 55 },
  { day: "Wed", sleep: 90, study: 80, exercise: 75, finances: 62 },
  { day: "Thu", sleep: 72, study: 65, exercise: 80, finances: 58 },
  { day: "Fri", sleep: 88, study: 78, exercise: 60, finances: 70 },
  { day: "Sat", sleep: 95, study: 50, exercise: 85, finances: 65 },
  { day: "Sun", sleep: 92, study: 55, exercise: 90, finances: 72 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div
      className="rounded-xl p-3 text-xs font-body"
      style={{
        background: "hsl(240 15% 6% / 0.95)",
        border: "1px solid hsl(187 100% 50% / 0.2)",
        boxShadow: "0 0 20px hsl(187 100% 50% / 0.1)",
      }}
    >
      <p className="font-display text-primary mb-1.5">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 py-0.5">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color, boxShadow: `0 0 6px ${p.color}` }} />
          <span className="text-muted-foreground capitalize">{p.name}</span>
          <span className="ml-auto text-foreground font-medium">{p.value}%</span>
        </div>
      ))}
    </div>
  );
};

export default function HabitGraph() {
  return (
    <TiltCard className="glass-panel-glow p-6 h-full" glowColor="271 76% 53%">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xs tracking-widest text-muted-foreground uppercase">
          Habit Consistency
        </h3>
        <div className="flex items-center gap-3">
          {[
            { label: "Sleep", color: "#00F5FF" },
            { label: "Study", color: "#8A2BE2" },
            { label: "Exercise", color: "#FF2E88" },
            { label: "Finance", color: "#00FF80" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: l.color, boxShadow: `0 0 4px ${l.color}` }} />
              <span className="text-[10px] text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F5FF" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#00F5FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 14%)" />
          <XAxis dataKey="day" stroke="hsl(220 10% 35%)" tick={{ fontSize: 10, fontFamily: "Space Grotesk" }} />
          <YAxis stroke="hsl(220 10% 35%)" tick={{ fontSize: 10, fontFamily: "Space Grotesk" }} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="sleep" stroke="#00F5FF" strokeWidth={2} fill="url(#sleepGrad)" dot={false} />
          <Area type="monotone" dataKey="study" stroke="#8A2BE2" strokeWidth={2} fill="transparent" dot={false} />
          <Area type="monotone" dataKey="exercise" stroke="#FF2E88" strokeWidth={2} fill="transparent" dot={false} />
          <Area type="monotone" dataKey="finances" stroke="#00FF80" strokeWidth={2} fill="transparent" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </TiltCard>
  );
}
