import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Flame,
  Cpu,
  GitBranch,
  DollarSign,
  HeartPulse,
  Clock,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: LayoutDashboard, label: "Life Dashboard", path: "/" },
  { icon: Flame, label: "Habit Engine", path: "/habits" },
  { icon: Cpu, label: "Future Simulator", path: "/simulator" },
  { icon: GitBranch, label: "Skill Tree", path: "/skills" },
  { icon: DollarSign, label: "Financial Projection", path: "/finance" },
  { icon: HeartPulse, label: "Health Analytics", path: "/health" },
  { icon: Clock, label: "Timeline", path: "/timeline" },
];

export default function CyberSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative h-screen flex flex-col glass-panel border-r border-border/30 z-20 overflow-hidden"
      style={{ minWidth: collapsed ? 72 : 240 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border/30">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center neon-border">
          <Cpu className="w-4 h-4 text-primary" />
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-display text-sm tracking-wider neon-text-blue"
          >
            LIFE OS
          </motion.span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 scrollbar-cyber overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 group relative ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r"
                  style={{
                    boxShadow: "0 0 8px hsl(var(--neon-blue)), 0 0 20px hsl(var(--neon-blue) / 0.3)",
                  }}
                />
              )}
              <item.icon
                className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                  isActive ? "drop-shadow-[0_0_6px_hsl(var(--neon-blue))]" : "group-hover:drop-shadow-[0_0_4px_hsl(var(--neon-blue)/0.5)]"
                }`}
              />
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={signOut}
        className="flex items-center justify-center gap-2 h-10 mx-2 mb-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors text-xs font-display tracking-wider"
      >
        <LogOut className="w-4 h-4" />
        {!collapsed && "DISCONNECT"}
      </button>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-12 border-t border-border/30 text-muted-foreground hover:text-primary transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
      </button>
    </motion.aside>
  );
}
