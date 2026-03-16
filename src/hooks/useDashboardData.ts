import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getDashboardData } from "@/services/lifeOsService";
import { useRealtimeSubscription } from "./useRealtimeSubscription";

export function useDashboardData() {
  const { user } = useAuth();
  const [data, setData] = useState<Awaited<ReturnType<typeof getDashboardData>> | null>(null);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!user) return;
    try {
      const result = await getDashboardData(user.id);
      setData(result);
    } catch (e) {
      console.error("Dashboard fetch error:", e);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetch(); }, [fetch]);

  // Realtime subscriptions for all key tables
  useRealtimeSubscription("tasks", fetch);
  useRealtimeSubscription("habits", fetch);
  useRealtimeSubscription("goals", fetch);
  useRealtimeSubscription("activity_logs", fetch);
  useRealtimeSubscription("analytics_daily", fetch);

  return { data, loading, refetch: fetch };
}
