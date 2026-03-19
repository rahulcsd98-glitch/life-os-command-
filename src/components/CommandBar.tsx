import { motion } from "framer-motion";
import { Search, Command, Zap, Plus } from "lucide-react";
import { useState } from "react";

export default function CommandBar() {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4"
    >
      <motion.div
        animate={focused ? { scale: 1.02 } : { scale: 1 }}
        className="relative flex items-center gap-3 px-4 py-2.5 rounded-2xl"
        style={{
          background: "hsl(240 15% 6% / 0.8)",
          backdropFilter: "blur(24px)",
          border: `1px solid hsl(187 100% 50% / ${focused ? "0.3" : "0.1"})`,
          boxShadow: focused
            ? "0 0 30px hsl(187 100% 50% / 0.1), 0 8px 32px hsl(0 0% 0% / 0.3)"
            : "0 4px 20px hsl(0 0% 0% / 0.3)",
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
      >
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          type="text"
          placeholder="Search or run command..."
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none font-body"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <div className="flex items-center gap-1.5">
          <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-display text-muted-foreground bg-muted/40 border border-border/30">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-accent hover:bg-accent/10 transition-colors"
          >
            <Zap className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
