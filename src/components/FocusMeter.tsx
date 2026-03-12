import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FocusMeter({ value = 72 }: { value?: number }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 400);
    return () => clearTimeout(timer);
  }, [value]);

  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (animated / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-panel p-5 flex flex-col items-center"
    >
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-3 uppercase">
        Focus Meter
      </h3>
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="hsl(var(--muted))" strokeWidth="5" fill="none" />
          <motion.circle
            cx="50" cy="50" r="40"
            stroke="hsl(var(--neon-purple))"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 6px hsl(var(--neon-purple) / 0.5))" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-display font-bold neon-text-purple">{animated}%</span>
        </div>
      </div>
    </motion.div>
  );
}
