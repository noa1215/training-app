import { useEffect, useMemo, useState } from "react";
import { getMyWorkouts, getWorkoutLogs } from "../api/dashboard";
import { buildMetrics, buildWeeklySeries } from "../utils/dashboardStats";

export default function useDashboardData() {
  const [state, setState] = useState({ workouts: [], logs: [], loading: true, error: "" });

  useEffect(() => {
    let cancelled = false;

    // כל בקשה בנפרד: אם היומן נכשל, כרטיס האימון הנוכחי ממשיך לעבוד
    Promise.allSettled([getMyWorkouts(), getWorkoutLogs()]).then(([w, l]) => {
      if (cancelled) return;
      const failed = [w, l].find((r) => r.status === "rejected");
      setState({
        workouts: w.status === "fulfilled" ? w.value.data : [],
        logs: l.status === "fulfilled" ? l.value.data : [],
        loading: false,
        error: failed ? failed.reason.message : "",
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const currentWorkout = useMemo(
    () => state.workouts.find((w) => w.isCurrent) || null,
    [state.workouts]
  );
  const metrics = useMemo(
    () => (state.loading ? null : buildMetrics(state.logs)),
    [state.loading, state.logs]
  );
  const weekly = useMemo(() => buildWeeklySeries(state.logs), [state.logs]);

  return {
    workouts: state.workouts,
    currentWorkout,
    metrics,
    weekly,
    loading: state.loading,
    error: state.error,
  };
}