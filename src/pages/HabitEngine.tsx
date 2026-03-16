import { motion } from "framer-motion";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import HabitGraph from "@/components/HabitGraph";
import { useSupabaseQuery } from "@/hooks/useSupabaseCrud";
import { useRealtimeSubscription } from "@/hooks/useRealtimeSubscription";
import { completeHabit, createHabit, deleteHabit } from "@/services/lifeOsService";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, Check } from "lucide-react";
import { toast } from "sonner";

export default function HabitEngine() {
  const { user } = useAuth();
  const { data: habits, loading, refetch } = useSupabaseQuery("habits", { orderBy: "created_at" });
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState(30);
  const [newColor, setNewColor] = useState("neon-blue");
  const [newFrequency, setNewFrequency] = useState("daily");

  // Realtime updates
  useRealtimeSubscription("habits", refetch);

  const handleAdd = async () => {
    if (!newName.trim() || !user) return;
    try {
      await createHabit(user.id, { name: newName.trim(), target: newTarget, color: newColor, frequency: newFrequency });
      setNewName("");
      setNewTarget(30);
      setShowAdd(false);
      refetch();
      toast.success("Habit created");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleComplete = async (habit: any) => {
    try {
      await completeHabit(habit.id);
      refetch();
      toast.success("Habit completed! Streak updated.");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteHabit(id);
      refetch();
      toast.success("Habit removed");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const colorClass = (c: string) =>
    c === "neon-blue" ? "bg-neon-blue" : c === "neon-purple" ? "bg-neon-purple" : "bg-neon-pink";
  const dotClass = (c: string) =>
    c === "neon-blue" ? "glow-dot" : c === "neon-purple" ? "glow-dot-purple" : "glow-dot-pink";

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-gradient-neon">Habit Engine</h1>
            <p className="text-sm text-muted-foreground mt-1">Track and optimize your daily routines</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAdd(!showAdd)}
            className="glass-panel px-4 py-2 flex items-center gap-2 text-xs font-display tracking-wider text-primary hover:bg-primary/10 transition-colors"
          >
            <Plus className="w-4 h-4" /> ADD HABIT
          </motion.button>
        </motion.div>

        {showAdd && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="glass-panel p-5 space-y-3">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Habit name..."
              className="w-full px-4 py-2 bg-background/50 border border-border rounded-lg font-display text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50"
            />
            <div className="flex gap-4 items-center flex-wrap">
              <div className="flex gap-2 items-center">
                <span className="text-xs text-muted-foreground">Target:</span>
                <input type="number" value={newTarget} onChange={(e) => setNewTarget(Number(e.target.value))} className="w-16 px-2 py-1 bg-background/50 border border-border rounded text-sm text-foreground" />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-xs text-muted-foreground">Freq:</span>
                <select value={newFrequency} onChange={(e) => setNewFrequency(e.target.value)} className="px-2 py-1 bg-background/50 border border-border rounded text-sm text-foreground">
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-xs text-muted-foreground">Color:</span>
                {["neon-blue", "neon-purple", "neon-pink"].map((c) => (
                  <button key={c} onClick={() => setNewColor(c)} className={`w-5 h-5 rounded-full ${colorClass(c)} ${newColor === c ? "ring-2 ring-foreground" : "opacity-50"}`} />
                ))}
              </div>
              <button onClick={handleAdd} className="ml-auto px-4 py-1.5 bg-primary/20 text-primary rounded-lg text-xs font-display tracking-wider hover:bg-primary/30 transition-colors">
                CREATE
              </button>
            </div>
          </motion.div>
        )}

        {loading ? (
          <div className="text-center py-12 text-muted-foreground font-display text-sm">Loading habits...</div>
        ) : habits.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground font-display text-sm">No habits yet. Add your first habit to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {habits.map((h: any, i: number) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-panel p-5 hover:bg-muted/20 transition-all group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={dotClass(h.color)} />
                  <span className="text-sm font-medium text-foreground flex-1">{h.name}</span>
                  <span className="text-[10px] text-muted-foreground font-display uppercase">{h.frequency}</span>
                  <button onClick={() => handleComplete(h)} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-primary/20" title="Complete today">
                    <Check className="w-4 h-4 text-neon-green" />
                  </button>
                  <button onClick={() => handleDelete(h.id)} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-destructive/20 text-xs text-destructive">✕</button>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-2xl font-display font-bold text-foreground">{h.streak}</span>
                    <span className="text-xs text-muted-foreground ml-1">/ {h.target} days</span>
                  </div>
                  {h.longest_streak > 0 && (
                    <span className="text-[10px] text-muted-foreground">Best: {h.longest_streak}</span>
                  )}
                </div>
                <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${colorClass(h.color)}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((h.streak / h.target) * 100, 100)}%` }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <HabitGraph />
      </div>
    </DashboardLayout>
  );
}
