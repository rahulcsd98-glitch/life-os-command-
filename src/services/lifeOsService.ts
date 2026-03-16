import { supabase } from "@/integrations/supabase/client";

// ─── TASKS ───
export async function createTask(userId: string, task: {
  title: string;
  description?: string;
  priority?: string;
  due_date?: string;
  tags?: any;
  estimated_minutes?: number;
}) {
  const { data, error } = await supabase
    .from("tasks")
    .insert({ user_id: userId, ...task })
    .select()
    .single();
  if (error) throw error;
  await logActivity(userId, "task_created", "task", data.id, { title: task.title });
  return data;
}

export async function updateTask(id: string, updates: Record<string, any>) {
  const { data, error } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function completeTask(id: string, userId: string) {
  const { data, error } = await supabase
    .from("tasks")
    .update({ status: "completed", completed_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  await logActivity(userId, "task_completed", "task", id, { title: data.title });
  return data;
}

export async function deleteTask(id: string) {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw error;
}

// ─── HABITS ───
export async function completeHabit(habitId: string) {
  const { data, error } = await supabase.functions.invoke("update-habit-streak", {
    body: { habit_id: habitId },
  });
  if (error) throw error;
  return data;
}

export async function createHabit(userId: string, habit: {
  name: string;
  frequency?: string;
  target?: number;
  color?: string;
}) {
  const { data, error } = await supabase
    .from("habits")
    .insert({ user_id: userId, ...habit })
    .select()
    .single();
  if (error) throw error;
  await logActivity(userId, "habit_created", "habit", data.id, { name: habit.name });
  return data;
}

export async function deleteHabit(id: string) {
  const { error } = await supabase.from("habits").delete().eq("id", id);
  if (error) throw error;
}

// ─── GOALS ───
export async function createGoal(userId: string, goal: {
  title: string;
  category?: string;
  description?: string;
  target?: number;
  deadline?: string;
}) {
  const { data, error } = await supabase
    .from("goals")
    .insert({ user_id: userId, ...goal })
    .select()
    .single();
  if (error) throw error;
  await logActivity(userId, "goal_created", "goal", data.id, { title: goal.title });
  return data;
}

export async function updateGoalProgress(goalId: string, increment?: number) {
  const { data, error } = await supabase.functions.invoke("update-goal-progress", {
    body: { goal_id: goalId, progress_increment: increment },
  });
  if (error) throw error;
  return data;
}

// ─── NOTES ───
export async function createNote(userId: string, note: {
  title?: string;
  content?: string;
  tags?: string[];
}) {
  const { data, error } = await supabase
    .from("notes")
    .insert({ user_id: userId, ...note })
    .select()
    .single();
  if (error) throw error;
  await logActivity(userId, "note_created", "note", data.id, { title: note.title });
  return data;
}

export async function updateNote(id: string, updates: Record<string, any>) {
  const { data, error } = await supabase
    .from("notes")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteNote(id: string) {
  const { error } = await supabase.from("notes").delete().eq("id", id);
  if (error) throw error;
}

// ─── ACTIVITY LOG ───
export async function logActivity(
  userId: string,
  action: string,
  entityType: string,
  entityId?: string,
  metadata?: Record<string, any>
) {
  await supabase.from("activity_logs").insert({
    user_id: userId,
    action,
    action_type: entityType,
    entity_type: entityType,
    entity_id: entityId,
    metadata,
  });
}

// ─── ANALYTICS ───
export async function calculateDailyAnalytics() {
  const { data, error } = await supabase.functions.invoke("calculate-daily-analytics");
  if (error) throw error;
  return data;
}

// ─── DASHBOARD DATA ───
export async function getDashboardData(userId: string) {
  const [tasks, habits, goals, activity, analytics] = await Promise.all([
    supabase.from("tasks").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("habits").select("*").eq("user_id", userId).order("created_at", { ascending: true }),
    supabase.from("goals").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("activity_logs").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
    supabase.from("analytics_daily").select("*").eq("user_id", userId).order("date", { ascending: false }).limit(7),
  ]);

  return {
    tasks: tasks.data ?? [],
    habits: habits.data ?? [],
    goals: goals.data ?? [],
    recentActivity: activity.data ?? [],
    weeklyAnalytics: analytics.data ?? [],
  };
}
