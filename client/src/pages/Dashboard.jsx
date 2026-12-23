import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import CurrentWorkoutCard from "../components/dashboard/CurrentWorkoutCard";
import DashboardQuickLinks from "../components/dashboard/DashboardQuickLinks";
import WorkoutHistory from "../components/dashboard/WorkoutHistory";
import AppLayout from "../layouts/AppLayout";

export default function Dashboard() {
  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <DashboardHeader />
        <DashboardStats />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        <CurrentWorkoutCard />
        <DashboardQuickLinks />
        </section>
        <WorkoutHistory />
      </main>
    </AppLayout>
  );
}
