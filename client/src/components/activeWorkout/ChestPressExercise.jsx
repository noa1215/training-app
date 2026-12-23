import SetRow from "./SetRow";

export default function ChestPressExercise({
  exercise,
  exerciseNumber,
  totalExercises,
  onUpdateSet,
}) {
  return (
    <section className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1"
            aria-label="תרשים שרירי חזה"
          >
            <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
              <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
              <path
                d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z"
                fill="#222730"
                stroke="#475569"
                strokeWidth="1"
              />
              <path
                d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z"
                fill="#222730"
                stroke="#475569"
                strokeWidth="1"
              />
              <path d="M17.5 17.5H23.2V23.5C20.5 23.5 18 22 17.5 17.5Z" fill="#D4F828" />
              <path d="M30.5 17.5H24.8V23.5C27.5 23.5 30 22 30.5 17.5Z" fill="#D4F828" />
            </svg>
          </div>

          <div>
            <span className="text-label-sm text-primary" data-design-text-token="label-sm">
              תרגיל {exerciseNumber} מתוך {totalExercises}
              {exercise.muscleGroup ? ` · מיקוד: ${exercise.muscleGroup}` : ""}
            </span>

            <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">
              {exercise.name}
            </h2>
          </div>
        </div>

        <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
          יעד: {exercise.targetSets} סטים × {exercise.targetReps} חזרות
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-12 gap-2 text-label-sm text-on-surface-variant px-2">
          <span className="col-span-2">סט</span>
          <span className="col-span-4">משקל (ק"ג)</span>
          <span className="col-span-4">חזרות</span>
          <span className="col-span-2 text-center">בוצע</span>
        </div>

        {exercise.sets.map((set) => (
          <SetRow
            key={set.setNumber}
            number={set.setNumber}
            weight={set.weight}
            reps={set.reps}
            weightLabel={`משקל סט ${set.setNumber}`}
            repsLabel={`חזרות סט ${set.setNumber}`}
            completed={set.completed}
            onWeightChange={(value) =>
              onUpdateSet(exercise.exerciseId, set.setNumber, { weight: value })
            }
            onRepsChange={(value) =>
              onUpdateSet(exercise.exerciseId, set.setNumber, { reps: value })
            }
            onToggle={() =>
              onUpdateSet(exercise.exerciseId, set.setNumber, {
                completed: !set.completed,
              })
            }
          />
        ))}
      </div>
    </section>
  );
}