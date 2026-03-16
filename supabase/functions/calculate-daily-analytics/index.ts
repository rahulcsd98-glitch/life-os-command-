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

    // Get user from token
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
    if (authErr || !user) throw new Error("Unauthorized");

    const today = new Date().toISOString().split("T")[0];

    // Count tasks completed today
    const { count: tasksCompleted } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "completed")
      .gte("completed_at", `${today}T00:00:00`)
      .lte("completed_at", `${today}T23:59:59`);

    // Count habits completed today
    const { count: habitsCompleted } = await supabase
      .from("habits")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("last_completed_at", `${today}T00:00:00`)
      .lte("last_completed_at", `${today}T23:59:59`);

    // Calculate productivity score (0-100)
    const { count: totalTasks } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    const { count: totalHabits } = await supabase
      .from("habits")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    const taskScore = totalTasks ? Math.min(((tasksCompleted || 0) / Math.max(totalTasks || 1, 1)) * 100, 100) : 0;
    const habitScore = totalHabits ? Math.min(((habitsCompleted || 0) / Math.max(totalHabits || 1, 1)) * 100, 100) : 0;
    const productivityScore = Math.round((taskScore * 0.6 + habitScore * 0.4));

    // Upsert analytics_daily
    const { data, error } = await supabase
      .from("analytics_daily")
      .upsert({
        user_id: user.id,
        date: today,
        tasks_completed: tasksCompleted || 0,
        habits_completed: habitsCompleted || 0,
        productivity_score: productivityScore,
      }, { onConflict: "user_id,date" })
      .select()
      .single();

    if (error) throw error;

    // Log activity
    await supabase.from("activity_logs").insert({
      user_id: user.id,
      action: "analytics_calculated",
      action_type: "system",
      entity_type: "analytics_daily",
      entity_id: data.id,
      metadata: { productivity_score: productivityScore },
    });

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
