
import { useState } from "react";

export default function WorkoutBuilder({
  selectedExercises,
  limitAlert,
  saved,
  removeExercise,
  saveWorkout,
  builderTitle,
  setBuilderTitle,
  saveError
}) {
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!builderTitle.trim() || selectedExercises.length === 0 || saving) {
      return;
    }

    try {
      setSaving(true);
      await saveWorkout(builderTitle);
    } catch (error) {
      console.error("Failed to save workout:", error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">

      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-on-surface">
          בונה אימון חדש
        </h2>

        <span className="px-2.5 py-1 rounded-full font-mono text-label-sm bg-primary-container text-on-primary-container">
          {selectedExercises.length} / 8 תרגילים
        </span>
      </header>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-lg text-on-surface">
          שם האימון
        </span>

        <input
          type="text"
          value={builderTitle}
          onChange={(e) => setBuilderTitle(e.target.value)}
          className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3.5 py-2"
        />
      </label>

      {limitAlert && (
        <div role="alert" className="px-3.5 py-2.5 rounded bg-error-container text-on-error-container">
          אימון אינו יכול להכיל יותר מ-8 תרגילים.
        </div>
      )}

      <ul className="flex flex-col gap-2">
        {selectedExercises.length === 0 ? (
          <li className="text-center text-body-md text-on-surface-variant py-8">
            עדיין לא נבחרו תרגילים.
            <br />
            בחרי תרגילים מהספרייה כדי לבנות אימון.
          </li>
        ) : (
          selectedExercises.map((ex, index) => (
            <li
              key={ex.id}
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2.5 flex items-center justify-between gap-2"
            >
              <div>
                <span className="block font-label text-label-lg text-on-surface">
                  {ex.name}
                </span>

                <span className="text-label-sm text-on-surface-variant">
                  {ex.cat || ex.bodyPart} · 3×10
                </span>
              </div>

              <button
                type="button"
                onClick={() => removeExercise(index)}
                aria-label="הסר תרגיל"
              >
                <span className="material-symbols-outlined">
                  delete
                </span>
              </button>
            </li>
          ))
        )}
      </ul>

      <button
        type="button"
        disabled={saving || selectedExercises.length === 0 || !builderTitle.trim()}
        onClick={handleSave}
        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary disabled:opacity-50"
      >
        <span className="material-symbols-outlined">save</span>
        {saving ? "שומר אימון..." : "שמור תוכנית אימון"}
      </button>

      {saved && (
        <p className="text-label-sm text-success text-center">
          האימון נשמר בהצלחה!
        </p>
      )}

      {saveError && (
        <p role="alert" className="text-label-sm text-error text-center">
          {saveError}
        </p>
      )}
    </div>
  );
}
