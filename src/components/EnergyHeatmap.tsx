import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import TiltCard from "./TiltCard";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"];

const heatData = [
  [1, 2, 3, 4, 3, 2, 1, 0, 0],
  [0, 1, 3, 4, 4, 3, 2, 1, 0],
  [1, 2, 4, 4, 3, 3, 2, 1, 0],
  [0, 1, 2, 3, 4, 4, 3, 2, 1],
  [1, 3, 4, 4, 3, 2, 1, 0, 0],
  [0, 0, 1, 2, 2, 3, 3, 2, 1],
  [0, 0, 1, 1, 2, 2, 1, 1, 0],
];

const levelLabels = ["Idle", "Low", "Moderate", "High", "Peak"];
const levelColors = [
  "hsl(240 10% 14% / 0.5)",
  "hsl(187 100% 50% / 0.15)",
  "hsl(187 100% 50% / 0.35)",
  "hsl(187 100% 50% / 0.55)",
  "hsl(187 100% 50% / 0.85)",
];

export default function EnergyHeatmap() {
  const [tooltip, setTooltip] = useState<{ day: string; hour: string; level: number; x: number; y: number } | null>(null);

  return (
    <TiltCard className="glass-panel-glow p-6" glowColor="150 100% 50%">
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">
        Energy Heatmap
      </h3>
      <div className="overflow-x-auto relative">
        <div className="min-w-[400px]">
          <div className="flex gap-1 mb-1 ml-10">
            {hours.map((h) => (
              <span key={h} className="text-[9px] text-muted-foreground w-8 text-center font-display">
                {h}
              </span>
            ))}
          </div>
          {days.map((day, dayIdx) => (
            <div key={day} className="flex items-center gap-1 mb-1">
              <span className="text-[10px] text-muted-foreground w-8 text-right mr-1 font-display">
                {day}
              </span>
              {heatData[dayIdx].map((level, hourIdx) => (
                <motion.div
                  key={hourIdx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: dayIdx * 0.04 + hourIdx * 0.02, duration: 0.3 }}
                  whileHover={{ scale: 1.3, zIndex: 10 }}
                  className="w-8 h-6 rounded cursor-pointer relative"
                  style={{
                    background: levelColors[level],
                    boxShadow: level >= 3 ? `0 0 ${level * 4}px hsl(187 100% 50% / ${level * 0.1})` : "none",
                  }}
                  onMouseEnter={(e) => {
                    const rect = (e.target as HTMLElement).getBoundingClientRect();
                    setTooltip({ day, hour: hours[hourIdx], level, x: rect.left, y: rect.top - 60 });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>
        {/* Legend */}
        <div className="flex items-center gap-2 mt-3 justify-end">
          <span className="text-[9px] text-muted-foreground font-display">Less</span>
          {levelColors.map((c, i) => (
            <div key={i} className="w-4 h-3 rounded-sm" style={{ background: c }} />
          ))}
          <span className="text-[9px] text-muted-foreground font-display">More</span>
        </div>
      </div>
      {/* Floating tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            className="fixed z-50 px-3 py-2 rounded-lg pointer-events-none"
            style={{
              left: tooltip.x,
              top: tooltip.y,
              background: "hsl(240 15% 6% / 0.95)",
              border: "1px solid hsl(187 100% 50% / 0.2)",
              boxShadow: "0 0 20px hsl(187 100% 50% / 0.1)",
            }}
          >
            <p className="text-xs font-display text-primary">{tooltip.day} • {tooltip.hour}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Energy: {levelLabels[tooltip.level]}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </TiltCard>
  );
}
