
import { useState } from "react";

export default function WorkoutPlans({
  workouts = [],
  workoutsLoading = false,
  onSetCurrent
}) {
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  async function handleSetCurrent(workoutId) {
    try {
      setError("");
      setUpdatingId(workoutId);

      await onSetCurrent(workoutId);

    } catch (err) {
      setError("לא הצלחנו להגדיר את האימון כנוכחי.");
      console.error("Failed to set current workout:", err);

    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section
      id="saved-workouts"
      className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
    >

      {workoutsLoading && (
        <p>טוען את תוכניות האימון...</p>
      )}

      {!workoutsLoading && workouts.length === 0 && (
        <p className="text-on-surface-variant">
          עדיין לא יצרת תוכניות אימון.
        </p>
      )}

      {error && (
        <p role="alert" className="text-error">
          {error}
        </p>
      )}

      {!workoutsLoading && workouts.map((workout) => (
        <article
          key={workout._id}
          className={`bg-surface-container rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full border ${
            workout.isCurrent
              ? "border-primary"
              : "border-outline-variant"
          }`}
        >

          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {workout.title}
              </h2>

              <p className="text-body-md text-on-surface-variant">
                {workout.exercises?.length || 0} תרגילים
              </p>
            </div>

            {workout.isCurrent && (
              <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                אימון נוכחי
              </span>
            )}
          </header>

          <div className="text-body-md text-on-surface-variant">
            {workout.exercises
              ?.map((exercise) => exercise.name)
              .filter(Boolean)
              .join(", ")}
          </div>

          <footer className="flex items-center pt-gutter-sm border-t border-outline-variant">

            {!workout.isCurrent && (
              <button
                type="button"
                disabled={updatingId !== null}
                onClick={() => handleSetCurrent(workout._id)}
                className="w-full inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors disabled:opacity-50"
              >
                {updatingId === workout._id
                  ? "מעדכן..."
                  : "הגדר כאימון נוכחי"}
              </button>
            )}

            {workout.isCurrent && (
              <span className="text-label-sm text-primary">
                תוכנית האימון הנוכחית שלך
              </span>
            )}

          </footer>

        </article>
      ))}

    </section>
  );
}
