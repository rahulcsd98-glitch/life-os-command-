import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import AnimatedCounter from "./AnimatedCounter";

export default function FocusMeter({ value = 72 }: { value?: number }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 400);
    return () => clearTimeout(timer);
  }, [value]);

  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (animated / 100) * circumference;

  const getColor = () => {
    if (animated >= 80) return "150 100% 50%"; // green
    if (animated >= 50) return "271 76% 53%"; // purple
    return "338 100% 59%"; // pink
  };

  return (
    <TiltCard className="glass-panel-glow p-5 flex flex-col items-center h-full justify-center" glowColor={getColor()}>
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">
        Focus Meter
      </h3>
      <div className="relative w-28 h-28">
        {/* Pulsing background ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: `radial-gradient(circle, hsl(${getColor()} / 0.15) 50%, transparent 70%)`,
          }}
        />
        <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="hsl(var(--muted) / 0.3)" strokeWidth="5" fill="none" />
          <motion.circle
            cx="50" cy="50" r="40"
            stroke={`hsl(${getColor()})`}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 8px hsl(${getColor()} / 0.5))` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <AnimatedCounter
            value={animated}
            className="text-2xl font-display font-bold"
            suffix="%"
            duration={1.5}
          />
          <span className="text-[9px] text-muted-foreground font-display mt-0.5">
            {animated >= 80 ? "LOCKED IN" : animated >= 50 ? "ACTIVE" : "UNFOCUSED"}
          </span>
        </div>
      </div>
    </TiltCard>
  );
}
