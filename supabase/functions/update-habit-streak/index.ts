import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("Missing auth");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
    if (authErr || !user) throw new Error("Unauthorized");

    const { habit_id } = await req.json();
    if (!habit_id) throw new Error("habit_id required");

    // Get the habit
    const { data: habit, error: hErr } = await supabase
      .from("habits")
      .select("*")
      .eq("id", habit_id)
      .eq("user_id", user.id)
      .single();
    if (hErr || !habit) throw new Error("Habit not found");

    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const lastCompleted = habit.last_completed_at
      ? new Date(habit.last_completed_at).toISOString().split("T")[0]
      : null;

    // Don't allow double-completing same day
    if (lastCompleted === today) {
      return new Response(JSON.stringify({ message: "Already completed today", habit }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check if streak continues (completed yesterday) or resets
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    let newStreak = 1;
    if (lastCompleted === yesterdayStr) {
      newStreak = habit.streak + 1;
    }

    const newLongest = Math.max(habit.longest_streak || 0, newStreak);

    // Update completion history
    const history = Array.isArray(habit.completion_history) ? [...habit.completion_history] : [];
    history.push({ date: today, completed_at: now.toISOString() });

    const { data: updated, error: uErr } = await supabase
      .from("habits")
      .update({
        streak: newStreak,
        longest_streak: newLongest,
        last_completed_at: now.toISOString(),
        completion_history: history,
      })
      .eq("id", habit_id)
      .select()
      .single();

    if (uErr) throw uErr;

    // Log activity
    await supabase.from("activity_logs").insert({
      user_id: user.id,
      action: "habit_completed",
      action_type: "habit",
      entity_type: "habit",
      entity_id: habit_id,
      metadata: { streak: newStreak, habit_name: habit.name },
    });

    return new Response(JSON.stringify(updated), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
