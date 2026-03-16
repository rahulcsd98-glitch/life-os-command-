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

    const { goal_id, progress_increment } = await req.json();
    if (!goal_id) throw new Error("goal_id required");

    const { data: goal, error: gErr } = await supabase
      .from("goals")
      .select("*")
      .eq("id", goal_id)
      .eq("user_id", user.id)
      .single();
    if (gErr || !goal) throw new Error("Goal not found");

    const newProgress = Math.min(goal.progress + (progress_increment || 1), goal.target);
    const newStatus = newProgress >= goal.target ? "completed" : goal.status;

    const { data: updated, error: uErr } = await supabase
      .from("goals")
      .update({ progress: newProgress, status: newStatus })
      .eq("id", goal_id)
      .select()
      .single();

    if (uErr) throw uErr;

    await supabase.from("activity_logs").insert({
      user_id: user.id,
      action: newStatus === "completed" ? "goal_completed" : "goal_progress",
      action_type: "goal",
      entity_type: "goal",
      entity_id: goal_id,
      metadata: { progress: newProgress, target: goal.target, title: goal.title },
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
