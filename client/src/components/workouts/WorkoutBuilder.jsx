
export default function WorkoutBuilder({ selectedExercises, limitAlert, saved, removeExercise, saveWorkout }) {
  return (
          <div className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">בונה אימון חדש</h2>
              <span id="builder-count-badge" className={"px-2.5 py-1 rounded-full font-mono text-label-sm tabular-nums " + (selectedExercises.length >= 8 ? "bg-warning text-on-warning" : "bg-primary-container text-on-primary-container")} data-design-text-token="label-sm">{selectedExercises.length} / 8 תרגילים</span>
            </header>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">שם האימון</span>
              <input type="text" className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3.5 py-2 text-body-lg focus:border-primary focus:ring-1 focus:ring-primary" defaultValue="אימון D — כוח משולב" />
            </label>
            <div id="limit-alert" role="alert" className="px-3.5 py-2.5 rounded bg-error-container border border-error text-on-error-container text-body-md flex items-center gap-2" hidden={!limitAlert}>
              <span className="material-symbols-outlined text-error text-title-md" aria-hidden="true">block</span>
              <span data-design-text-token="body-md">חסם מערכת: אימון אינו יכול להכיל יותר מ-8 תרגילים.</span>
            </div>
            <ul id="builder-list" className="flex flex-col gap-2">
              {selectedExercises.map((ex, index) => (
  <li key={index} className="bg-surface-container-low border border-outline-variant rounded px-3 py-2.5 flex items-center justify-between gap-2">
    <div className="flex items-center gap-2.5">
      <span className="font-mono text-label-sm text-primary tabular-nums">{index + 1}.</span>
      <div>
        <span className="block font-label text-label-lg text-on-surface">{ex.name}</span>
        <span className="text-label-sm text-on-surface-variant">{ex.cat} · 3×10</span>
      </div>
    </div>
    <button type="button" onClick={() => removeExercise(index)} aria-label="הסר תרגיל" className="p-1 text-on-surface-variant hover:text-error">
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
    </button>
  </li>
))}
            </ul>
            <button type="button" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" onClick={saveWorkout}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">save</span>
              <span data-design-text-token="label-lg">שמור תוכנית אימון</span>
            </button>
            <p id="save-toast" className="text-label-sm text-success text-center" hidden={!saved}>התוכנית סומנה לשמירה (הדגמה מקומית).</p>
          </div>
  );
}
