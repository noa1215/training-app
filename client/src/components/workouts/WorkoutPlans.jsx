import { Link } from "react-router-dom";
export default function WorkoutPlans({
  workouts = [],
  workoutsLoading = false
}) {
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

      {!workoutsLoading && workouts.map((workout) => (
        <article
          key={workout._id}
          className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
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
            {workout.exercises?.map((exercise) => exercise.name).filter(Boolean).join(", ")}
          </div>

         <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">

  <Link
    to="/active-workout"
    state={{ workout }}
    className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change"
  >
    <span className="material-symbols-outlined">
      play_arrow
    </span>

    <span>התחל אימון</span>
  </Link>

</footer>
        </article>
      ))}

    </section>
  );
}
