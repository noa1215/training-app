
import { useState, useEffect } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import CurrentWorkoutCard from "../components/dashboard/CurrentWorkoutCard";
import DashboardQuickLinks from "../components/dashboard/DashboardQuickLinks";
import WorkoutHistory from "../components/dashboard/WorkoutHistory";
import AppLayout from "../layouts/AppLayout";

export default function Dashboard() {
  const [currentWorkout, setCurrentWorkout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCurrentWorkout() {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/api/v1/workouts/my-workouts",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch workouts");
        }

        const current = data.data.find(
          (workout) => workout.isCurrent === true
        );

        setCurrentWorkout(current || null);

      } catch (error) {
        console.error("Failed to load current workout:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCurrentWorkout();
  }, []);

  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <DashboardHeader />

        <DashboardStats />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          <CurrentWorkoutCard
            currentWorkout={currentWorkout}
            loading={loading}
          />

          <DashboardQuickLinks />

        </section>

        <WorkoutHistory />

      </main>
    </AppLayout>
  );
}
