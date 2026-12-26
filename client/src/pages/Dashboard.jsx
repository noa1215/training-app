import { useState, useEffect } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import CurrentWorkoutCard from "../components/dashboard/CurrentWorkoutCard";
import DashboardQuickLinks from "../components/dashboard/DashboardQuickLinks";
import WorkoutHistory from "../components/dashboard/WorkoutHistory";
import AppLayout from "../layouts/AppLayout";
import useCurrentUser from "../hooks/useCurrentUser";
// חישוב תחילת השבוע (יום שני)
function getMonday(date) {
  const monday = new Date(date);
  const day = monday.getDay();
  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);

  return monday;
}

// יצירת נתוני הגרף מתוך היסטוריית האימונים
function buildWeeklyData(workoutLogs) {
  const currentMonday = getMonday(new Date());

  return Array.from({ length: 5 }, (_, index) => {
    const weekStart = new Date(currentMonday);

    weekStart.setDate(currentMonday.getDate() - (4 - index) * 7);

    const nextWeek = new Date(weekStart);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const count = workoutLogs.filter((workout) => {
      const workoutDate = new Date(workout.startTime);

      return (
        !isNaN(workoutDate.getTime()) &&
        workoutDate >= weekStart &&
        workoutDate < nextWeek
      );
    }).length;

    return {
      label: `${weekStart.getDate()}/${weekStart.getMonth() + 1}`,
      count,
    };
  });
}

export default function Dashboard() {
  const [currentWorkout, setCurrentWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [weekly, setWeekly] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const user = useCurrentUser();

  // שליפת האימון הנוכחי
  useEffect(() => {
    async function fetchCurrentWorkout() {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/api/v1/workouts/my-workouts",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch workouts");
        }

        const workouts = Array.isArray(data.data) ? data.data : [];

        const current = workouts.find((workout) => workout.isCurrent === true);

        setCurrentWorkout(current || null);
      } catch (error) {
        console.error("Failed to load current workout:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCurrentWorkout();
  }, []);

  // שליפת היסטוריית האימונים וחישוב נתוני הגרף
  useEffect(() => {
    async function fetchWorkoutHistory() {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/api/v1/workout-logs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch workout history");
        }

        const logs = Array.isArray(data.data) ? data.data : [];
        const totalWorkouts = logs.length;

        const totalDuration = logs.reduce(
          (sum, log) => sum + log.durationSeconds,
          0,
        );

        const totalVolume = logs.reduce((sum, log) => {
          const completedSets = log.sets.filter((set) => set.isCompleted);

          return (
            sum +
            completedSets.reduce(
              (setSum, set) => setSum + set.weightUsed * set.repsCompleted,
              0,
            )
          );
        }, 0);

        setMetrics([
          {
            label: "אימונים שבוצעו",
            value: totalWorkouts,
            note: "סך כל האימונים שנשמרו",
            valueClass: "font-headline text-headline-md text-on-surface",
            noteClass: "text-label-sm text-on-surface-variant",
          },
          {
            label: "זמן אימונים",
            value: `${Math.floor(totalDuration / 60)} דקות`,
            note: "זמן אימון מצטבר",
            valueClass: "font-headline text-headline-md text-on-surface",
            noteClass: "text-label-sm text-on-surface-variant",
          },
          {
            label: "נפח אימונים",
            value: `${totalVolume.toLocaleString("he-IL")} ק"ג`,
            note: "משקל מצטבר × חזרות",
            valueClass: "font-headline text-headline-md text-on-surface",
            noteClass: "text-label-sm text-on-surface-variant",
          },
        ]);
        setWeekly(buildWeeklyData(logs));
      } catch (error) {
        console.error("Failed to load workout history:", error);
        setMetrics(null);
        setWeekly([]);
      } finally {
        setHistoryLoading(false);
      }
    }

    fetchWorkoutHistory();
  }, []);

  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <DashboardHeader name={user?.fullName} />

        <DashboardStats metrics={metrics} />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <CurrentWorkoutCard
            currentWorkout={currentWorkout}
            loading={loading}
          />

          <DashboardQuickLinks />
        </section>

        <WorkoutHistory weekly={weekly} loading={historyLoading} />
      </main>
    </AppLayout>
  );
}
