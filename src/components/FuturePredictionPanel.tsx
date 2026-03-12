import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Eye, Brain } from "lucide-react";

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
  "neon-blue": { text: "neon-text-blue", dot: "glow-dot", bar: "bg-neon-blue" },
  "neon-purple": { text: "neon-text-purple", dot: "glow-dot-purple", bar: "bg-neon-purple" },
  "neon-pink": { text: "neon-text-pink", dot: "glow-dot-pink", bar: "bg-neon-pink" },
};

export default function FuturePredictionPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-panel-glow p-5 h-full flex flex-col"
    >
      <div className="flex items-center gap-2 mb-5">
        <Sparkles className="w-4 h-4 text-primary animate-pulse-glow" />
        <h3 className="font-display text-xs tracking-widest text-primary uppercase">
          Future Prediction Engine
        </h3>
      </div>

      <div className="space-y-4 flex-1">
        {predictions.map((pred, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
            className="glass-panel p-4 hover:bg-muted/20 transition-colors cursor-default group"
          >
            <div className="flex items-start gap-3">
              <div className={colorMap[pred.color].dot + " mt-1.5 shrink-0"} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {pred.text}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${colorMap[pred.color].bar}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pred.confidence}%` }}
                      transition={{ delay: 0.8 + i * 0.15, duration: 0.8, ease: "easeOut" }}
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

      <div className="mt-4 pt-4 border-t border-border/30">
        <p className="text-[10px] text-muted-foreground text-center font-display tracking-wider">
          AI ANALYSIS • UPDATED 2 MIN AGO
        </p>
      </div>
    </motion.div>
  );
}
