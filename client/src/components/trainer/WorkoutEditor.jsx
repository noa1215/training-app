export default function WorkoutEditor({
  trainee, workoutTitle, changeTitle, workoutDescription, changeDescription,
  saving, saved, saveError, saveTrainerChanges,
}) {
  if (!trainee) {
    return (
      <aside className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg text-center text-on-surface-variant">
        בחרי מתאמנת מהטבלה כדי לערוך את תוכנית האימון שלה.
      </aside>
    );
  }

  const canSave = workoutTitle.trim().length >= 2 && !saving;

  return (
    <aside className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <header className="border-b border-outline-variant pb-gutter-sm">
        <span className="text-label-sm text-primary">עורך אימונים</span>
        <h2 className="font-headline text-headline-md text-on-surface">{trainee.fullName}</h2>
      </header>

      <div className="flex flex-col gap-2">
        <label htmlFor="editor-workout-title" className="font-label text-label-sm text-on-surface-variant">כותרת התוכנית</label>
        <input
          id="editor-workout-title"
          type="text"
          maxLength={100}
          className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3.5 py-2 text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
          value={workoutTitle}
          onChange={(event) => changeTitle(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="editor-workout-description" className="font-label text-label-sm text-on-surface-variant">תיאור</label>
        <textarea
          id="editor-workout-description"
          rows={6}
          maxLength={1000}
          className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3.5 py-2 text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
          value={workoutDescription}
          onChange={(event) => changeDescription(event.target.value)}
        />
      </div>

      <button
        type="button"
        disabled={!canSave}
        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change disabled:opacity-50"
        onClick={saveTrainerChanges}
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">save</span>
        <span>{saving ? "שומרת..." : "שמור שינויים למתאמנת"}</span>
      </button>

      {saved && <p className="text-label-sm text-success text-center" role="status">התוכנית נשמרה.</p>}
      {saveError && <p className="text-label-sm text-error text-center" role="alert">{saveError}</p>}
    </aside>
  );
}