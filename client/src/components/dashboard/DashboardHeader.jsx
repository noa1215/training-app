import { Link } from "react-router-dom";

export default function DashboardHeader({ name, currentWorkout, loading }) {
  const startWorkoutPath = currentWorkout
    ? `/active-workout/${currentWorkout._id}`
    : "/workouts";

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-on-surface">
          שלום{name ? `, ${name}` : ""}
        </h1>
        <p className="text-body-md text-on-surface-variant">
          סקירת ביצועים ב-30 הימים האחרונים והאימון הפעיל שלך.
        </p>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <Link
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change"
          to={loading ? "/workouts" : startWorkoutPath}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
          <span>התחל אימון</span>
        </Link>
      </div>
    </header>
  );
}