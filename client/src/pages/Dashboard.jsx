import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import CurrentWorkoutCard from "../components/dashboard/CurrentWorkoutCard";
import DashboardQuickLinks from "../components/dashboard/DashboardQuickLinks";
import WorkoutHistory from "../components/dashboard/WorkoutHistory";
import AppLayout from "../layouts/AppLayout";
import useDashboardData from "../hooks/useDashboardData";
import useCurrentUser from "../hooks/useCurrentUser";
import useUnreadCount from "../hooks/useUnreadCount";

export default function Dashboard() {
  const user = useCurrentUser();
  const unread = useUnreadCount();
  const { workouts, currentWorkout, metrics, weekly, loading, error } = useDashboardData();

  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <DashboardHeader
          name={user?.fullName}
          currentWorkout={currentWorkout}
          loading={loading}
        />

        {error && (
          <p className="text-error" role="alert">
            לא הצלחנו לטעון חלק מהנתונים: {error}
          </p>
        )}

        <DashboardStats metrics={metrics} />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <CurrentWorkoutCard currentWorkout={currentWorkout} loading={loading} />
          <DashboardQuickLinks role={user?.role} unread={unread} workoutsCount={workouts.length} />
        </section>

        <WorkoutHistory weekly={weekly} loading={loading} />
      </main>
    </AppLayout>
  );
}