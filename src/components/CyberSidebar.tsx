import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Flame,
  Cpu,
  GitBranch,
  DollarSign,
  HeartPulse,
  Clock,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Flame, label: "Habits", path: "/habits" },
  { icon: Cpu, label: "Simulator", path: "/simulator" },
  { icon: GitBranch, label: "Skills", path: "/skills" },
  { icon: DollarSign, label: "Finance", path: "/finance" },
  { icon: HeartPulse, label: "Health", path: "/health" },
  { icon: Clock, label: "Timeline", path: "/timeline" },
];

export default function CyberSidebar() {
  const [hovered, setHovered] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  return (
    <motion.aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ width: hovered ? 200 : 64 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed left-3 top-1/2 -translate-y-1/2 z-50 flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "hsl(240 15% 6% / 0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid hsl(187 100% 50% / 0.12)",
        boxShadow:
          "0 0 40px hsl(187 100% 50% / 0.06), 0 8px 32px hsl(0 0% 0% / 0.4), inset 0 1px 0 hsl(0 0% 100% / 0.05)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-14 border-b border-border/20">
        <motion.div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, hsl(187 100% 50% / 0.15), hsl(271 76% 53% / 0.15))",
            border: "1px solid hsl(187 100% 50% / 0.25)",
          }}
          whileHover={{ rotate: 90, scale: 1.1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <Cpu className="w-4 h-4 text-primary" />
        </motion.div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative overflow-hidden ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={
                isActive
                  ? {
                      background: "hsl(187 100% 50% / 0.08)",
                      boxShadow: "0 0 20px hsl(187 100% 50% / 0.08)",
                    }
                  : {}
              }
            >
              {isActive && (
                <motion.div
                  layoutId="dock-active"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    border: "1px solid hsl(187 100% 50% / 0.2)",
                    boxShadow: "inset 0 0 12px hsl(187 100% 50% / 0.05)",
                  }}
                  transition={{ type: "spring", damping: 20, stiffness: 300 }}
                />
              )}
              <item.icon
                className={`w-5 h-5 shrink-0 relative z-10 transition-all duration-200 ${
                  isActive ? "drop-shadow-[0_0_8px_hsl(187,100%,50%,0.6)]" : ""
                }`}
              />
              <AnimatePresence>
                {hovered && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="text-xs font-medium truncate relative z-10 whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-border/20 p-2">
        <motion.button
          onClick={signOut}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-destructive transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="text-xs font-display tracking-wider whitespace-nowrap"
              >
                EXIT
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  );
}
