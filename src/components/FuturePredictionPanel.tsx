import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Eye, Brain } from "lucide-react";
import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";

const predictions = [
  {
    icon: TrendingUp,
    text: "If you maintain current habits, productivity will increase by 32% in 6 months.",
    confidence: 87,
    color: "neon-blue" as const,
  },
  {
    icon: Eye,
    text: "Reducing screen time by 2 hours/day could improve focus score by 18%.",
    confidence: 74,
    color: "neon-purple" as const,
  },
  {
    icon: Brain,
    text: "Adding 30 minutes of reading daily will boost knowledge score by 25%.",
    confidence: 91,
    color: "neon-pink" as const,
  },
];

const colorMap = {
  "neon-blue": { text: "neon-text-blue", dot: "glow-dot", bar: "from-primary to-primary/50", hsl: "187 100% 50%" },
  "neon-purple": { text: "neon-text-purple", dot: "glow-dot-purple", bar: "from-secondary to-secondary/50", hsl: "271 76% 53%" },
  "neon-pink": { text: "neon-text-pink", dot: "glow-dot-pink", bar: "from-accent to-accent/50", hsl: "338 100% 59%" },
};

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && (
        <span className="inline-block w-0.5 h-3.5 bg-primary/60 animate-pulse ml-0.5 align-middle" />
      )}
    </span>
  );
}

export default function FuturePredictionPanel() {
  return (
    <TiltCard className="glass-panel-glow p-5 h-full flex flex-col" glowColor="271 76% 53%">
      <div className="flex items-center gap-2 mb-5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
        </motion.div>
        <h3 className="font-display text-xs tracking-widest text-primary uppercase">
          Future Prediction Engine
        </h3>
      </div>

      <div className="space-y-4 flex-1">
        {predictions.map((pred, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.5 }}
            className="rounded-xl p-4 transition-all duration-300 cursor-default group"
            style={{
              background: "hsl(240 12% 8% / 0.6)",
              border: "1px solid hsl(var(--border) / 0.3)",
            }}
          >
            <div className="flex items-start gap-3">
              <motion.div
                className={colorMap[pred.color].dot + " mt-1.5 shrink-0"}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  <TypewriterText text={pred.text} delay={800 + i * 600} />
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${colorMap[pred.color].bar}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pred.confidence}%` }}
                      transition={{ delay: 1 + i * 0.2, duration: 1.2, ease: "easeOut" }}
                      style={{ boxShadow: `0 0 8px hsl(${colorMap[pred.color].hsl} / 0.4)` }}
                    />
                  </div>
                  <span className={`text-xs font-display ${colorMap[pred.color].text}`}>
                    {pred.confidence}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border/20">
        <div className="flex items-center justify-center gap-2">
          <div className="w-1 h-1 rounded-full bg-neon-green animate-pulse" />
          <p className="text-[10px] text-muted-foreground text-center font-display tracking-wider">
            AI ANALYSIS • REALTIME
          </p>
        </div>
      </div>
    </TiltCard>
  );
}
