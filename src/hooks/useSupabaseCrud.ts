import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

type TableName = "profiles" | "tasks" | "habits" | "goals" | "notes" | "activity_logs" | "dashboard_metrics";

export function useSupabaseQuery<T = any>(table: TableName, options?: { orderBy?: string; ascending?: boolean }) {
  const { user } = useAuth();
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    if (!user) { setData([]); setLoading(false); return; }
    setLoading(true);
    let query = (supabase.from(table) as any).select("*");
    if (table !== "profiles") {
      query = query.eq("user_id", user.id);
    }
    if (options?.orderBy) {
      query = query.order(options.orderBy, { ascending: options.ascending ?? false });
    }
    const { data: rows, error: err } = await query;
    if (err) setError(err.message);
    else setData(rows ?? []);
    setLoading(false);
  }, [user, table, options?.orderBy, options?.ascending]);

  useEffect(() => { fetch(); }, [fetch]);

  return { data, loading, error, refetch: fetch };
}

export function useSupabaseMutation(table: TableName) {
  const { user } = useAuth();

  const insert = useCallback(async (record: Record<string, any>) => {
    if (!user) throw new Error("Not authenticated");
    const payload = table === "profiles" ? { id: user.id, ...record } : { user_id: user.id, ...record };
    const { data, error } = await (supabase.from(table) as any).insert(payload).select().single();
    if (error) throw error;
    return data;
  }, [user, table]);

  const update = useCallback(async (id: string, updates: Record<string, any>) => {
    if (!user) throw new Error("Not authenticated");
    const { data, error } = await (supabase.from(table) as any).update(updates).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }, [user, table]);

  const remove = useCallback(async (id: string) => {
    if (!user) throw new Error("Not authenticated");
    const { error } = await (supabase.from(table) as any).delete().eq("id", id);
    if (error) throw error;
  }, [user, table]);

  return { insert, update, remove };
}
