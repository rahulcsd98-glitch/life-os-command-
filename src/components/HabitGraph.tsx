import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { day: "Mon", sleep: 85, study: 60, exercise: 70, finances: 50 },
  { day: "Tue", sleep: 78, study: 72, exercise: 65, finances: 55 },
  { day: "Wed", sleep: 90, study: 80, exercise: 75, finances: 62 },
  { day: "Thu", sleep: 72, study: 65, exercise: 80, finances: 58 },
  { day: "Fri", sleep: 88, study: 78, exercise: 60, finances: 70 },
  { day: "Sat", sleep: 95, study: 50, exercise: 85, finances: 65 },
  { day: "Sun", sleep: 92, study: 55, exercise: 90, finances: 72 },
];

export default function HabitGraph() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-panel-glow p-6"
    >
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">
        Habit Consistency
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
          <XAxis dataKey="day" stroke="hsl(220 10% 50%)" tick={{ fontSize: 11, fontFamily: "Space Grotesk" }} />
          <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 11, fontFamily: "Space Grotesk" }} />
          <Tooltip
            contentStyle={{
              background: "hsl(240 12% 8% / 0.9)",
              border: "1px solid hsl(187 100% 50% / 0.2)",
              borderRadius: 8,
              fontFamily: "Space Grotesk",
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontFamily: "Space Grotesk", fontSize: 11 }} />
          <Line type="monotone" dataKey="sleep" stroke="#00F5FF" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="study" stroke="#8A2BE2" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="exercise" stroke="#FF2E88" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="finances" stroke="#00FF80" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
