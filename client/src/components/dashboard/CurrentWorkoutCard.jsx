
import { Link } from "react-router-dom";

export default function CurrentWorkoutCard({
  currentWorkout,
  loading
}) {
  // בזמן טעינת הנתונים
  if (loading) {
    return (
      <article className="lg:col-span-7 bg-surface-container border border-primary rounded-md p-gutter-lg">
        טוען את האימון הנוכחי...
      </article>
    );
  }

  // אם עדיין לא נבחר אימון נוכחי
  if (!currentWorkout) {
    return (
      <article className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-center gap-gutter-md">

        <h2 className="font-headline text-headline-md text-on-surface">
          עדיין לא נבחר אימון נוכחי
        </h2>

        <p className="text-body-md text-on-surface-variant">
          בחר תוכנית אימון מתוך האימונים השמורים שלך כדי להתחיל להתאמן.
        </p>

        <Link
          to="/workouts"
          className="w-fit inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg"
        >
          בחר אימון
        </Link>

      </article>
    );
  }

  const exercises = currentWorkout.exercises || [];

  const totalSets = exercises.reduce(
    (total, exercise) => total + (Number(exercise.targetSets) || 0),
    0
  );

  return (
    <article
      className="lg:col-span-7 bg-surface-container border border-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
    >

      {/* כותרת האימון */}
      <header className="flex items-start justify-between gap-gutter-sm">

        <div className="flex flex-col gap-1">

          <span className="w-fit inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
            אימון נוכחי
          </span>

          <h2 className="font-headline text-headline-md text-on-surface pt-1">
            {currentWorkout.title}
          </h2>

          <p className="text-body-md text-on-surface-variant">
            {exercises.length} תרגילים · {totalSets} סטים מתוכננים
          </p>

        </div>

        <span className="material-symbols-outlined text-primary text-headline-md">
          bolt
        </span>

      </header>

      {/* הצגת התרגילים באימון */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">

        {exercises.slice(0, 6).map((exercise, index) => (

          <div
            key={exercise._id || index}
            className="bg-surface-container-low border border-outline-variant rounded px-3 py-2"
          >

            <span className="block font-label text-label-sm text-on-surface">
              {exercise.name}
            </span>

            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
              {exercise.targetSets}×{exercise.targetReps}
              {exercise.targetWeight > 0 &&
                ` · ${exercise.targetWeight} ק"ג`}
            </span>

          </div>

        ))}

      </div>

      {exercises.length > 6 && (
        <p className="text-label-sm text-on-surface-variant">
          ועוד {exercises.length - 6} תרגילים...
        </p>
      )}

      {/* כפתורי פעולה */}
      <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">

        <Link
          to="/active-workout"
          state={{ workout: currentWorkout }}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md">
            play_arrow
          </span>

          התחל אימון עכשיו
        </Link>

        <Link
          to="/workouts"
          className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-outline transition-colors duration-state-change"
        >
          החלף אימון נוכחי
        </Link>

      </footer>

    </article>
  );
}
