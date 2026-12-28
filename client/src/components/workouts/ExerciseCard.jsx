

export default function ExerciseCard({ exercise, addExercise }) {
 const API_URL = import.meta.env.VITE_API_URL;

  return (
    <div
      className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3"
      data-cat={exercise.bodyPart}
    >
      <div className="flex items-center gap-3">
        <img
    src={`$API_URL}exercises/${exercise.id}/heatmap`}
    alt={exercise.name}
    loading="lazy"
    className="w-20 h-24 object-contain shrink-0"
/>

        <div>
          <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">
            {exercise.name}
          </h3>

          <span className="block text-label-sm text-primary" data-design-text-token="label-sm">
            מטרה: {exercise.primaryGroups?.join(", ") || exercise.bodyPart}
          </span>

          <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
            {exercise.equipment}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0"
        onClick={() => addExercise(exercise.name, exercise.bodyPart, exercise)}
        aria-label={`הוספת ${exercise.name} לאימון`}
      >
        +
      </button>
    </div>
  );
}
