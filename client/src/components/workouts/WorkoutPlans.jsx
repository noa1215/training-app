
import { useState } from "react";

export default function WorkoutPlans({
  workouts = [],
  workoutsLoading = false,
  onSetCurrent,
  onDelete
}) {
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  async function handleSetCurrent(workoutId) {
    try {
      setError("");
      setBusyId(workoutId);

      await onSetCurrent(workoutId);

    } catch (err) {
      setError("לא הצלחנו להגדיר את האימון כנוכחי.");
      console.error(err);

    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(workout) {
    const message = workout.isCurrent
      ? `האימון "${workout.title}" הוא האימון הנוכחי. מחיקתו תסיר אותו גם מה-Dashboard. להמשיך?`
      : `האם למחוק את האימון "${workout.title}"?`;

    if (!window.confirm(message)) {
      return;
    }

    try {
      setError("");
      setBusyId(workout._id);

      await onDelete(workout._id);

    } catch (err) {
      setError("מחיקת האימון נכשלה.");
      console.error(err);

    } finally {
      setBusyId(null);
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
        <p role="alert" className="text-error md:col-span-3">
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

          <footer className="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant">

            {!workout.isCurrent && (
              <button
                type="button"
                disabled={busyId !== null}
                onClick={() => handleSetCurrent(workout._id)}
                className="w-full inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors disabled:opacity-50"
              >
                {busyId === workout._id
                  ? "מעדכן..."
                  : "הגדר כאימון נוכחי"}
              </button>
            )}

            {workout.isCurrent && (
              <p className="text-label-sm text-primary text-center">
                תוכנית האימון הנוכחית שלך
              </p>
            )}

            <button
              type="button"
              disabled={busyId !== null}
              onClick={() => handleDelete(workout)}
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded border border-error text-error font-label text-label-lg hover:bg-error-container transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-title-md">
                delete
              </span>

              {busyId === workout._id
                ? "מוחק..."
                : "מחק אימון"}
            </button>

          </footer>

        </article>
      ))}

    </section>
  );
}
