import SetRow from "./SetRow";
import { API_URL } from "../../config";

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
          {exercise.externalId ? (
            <img
              src={`${API_URL}/api/v1/exercises/${encodeURIComponent(exercise.externalId)}/heatmap`}
              alt={`תרשים השרירים לתרגיל ${exercise.name}`}
              loading="lazy"
              className="w-20 h-24 object-contain shrink-0 rounded bg-surface border border-outline-variant p-1"
            />
          ) : (
            <div
              className="w-20 h-24 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-primary text-headline-md">fitness_center</span>
            </div>
          )}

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