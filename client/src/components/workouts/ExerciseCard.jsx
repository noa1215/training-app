import MuscleDiagram from "./MuscleDiagram";
export default function ExerciseCard({ exercise, category, addExercise }) { return (
<div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat={exercise.category} hidden={category !== "all" && category !== exercise.category}>
                <div className="flex items-center gap-3">
                  <MuscleDiagram id={exercise.id} />
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">{exercise.title}</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: {exercise.target}</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">{exercise.equipment}</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise(exercise.name, exercise.group)}>+</button>
              </div>
); }
