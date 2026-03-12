import { motion } from "framer-motion";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"];

// Productivity level 0-4
const heatData = [
  [1, 2, 3, 4, 3, 2, 1, 0, 0],
  [0, 1, 3, 4, 4, 3, 2, 1, 0],
  [1, 2, 4, 4, 3, 3, 2, 1, 0],
  [0, 1, 2, 3, 4, 4, 3, 2, 1],
  [1, 3, 4, 4, 3, 2, 1, 0, 0],
  [0, 0, 1, 2, 2, 3, 3, 2, 1],
  [0, 0, 1, 1, 2, 2, 1, 1, 0],
];

const levelColors = [
  "bg-muted/30",
  "bg-neon-blue/20",
  "bg-neon-blue/40",
  "bg-neon-blue/60",
  "bg-neon-blue/90",
];

const levelShadows = [
  "",
  "",
  "shadow-[0_0_4px_hsl(var(--neon-blue)/0.2)]",
  "shadow-[0_0_8px_hsl(var(--neon-blue)/0.3)]",
  "shadow-[0_0_12px_hsl(var(--neon-blue)/0.5)]",
];

export default function EnergyHeatmap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-panel-glow p-6"
    >
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">
        Energy Heatmap
      </h3>
      <div className="overflow-x-auto">
        <div className="min-w-[400px]">
          {/* Hour labels */}
          <div className="flex gap-1 mb-1 ml-10">
            {hours.map((h) => (
              <span key={h} className="text-[10px] text-muted-foreground w-8 text-center">
                {h}
              </span>
            ))}
          </div>
          {/* Grid */}
          {days.map((day, dayIdx) => (
            <div key={day} className="flex items-center gap-1 mb-1">
              <span className="text-[10px] text-muted-foreground w-8 text-right mr-1">
                {day}
              </span>
              {heatData[dayIdx].map((level, hourIdx) => (
                <motion.div
                  key={hourIdx}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: dayIdx * 0.05 + hourIdx * 0.02, duration: 0.3 }}
                  className={`w-8 h-6 rounded-sm ${levelColors[level]} ${levelShadows[level]} transition-all duration-300 hover:scale-110 cursor-pointer`}
                  title={`${day} ${hours[hourIdx]}: Level ${level}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
