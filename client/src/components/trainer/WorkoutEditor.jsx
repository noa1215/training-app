
export default function WorkoutEditor({ traineeName, workoutTitle, setWorkoutTitle, setSaved, saved, saveTrainerChanges }) {
  return (
          <aside className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
              <div>
                <span className="text-label-sm text-primary" data-design-text-token="label-sm">עורך אימונים מתקדם</span>
                <h2 id="editor-trainee-name" className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">{traineeName}</h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant font-mono text-label-sm text-on-surface-variant tabular-nums">3/8 תרגילים</span>
            </header>
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">תוכנית עריכה פעילה</span>
              <input id="editor-workout-title" type="text" className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3.5 py-2 text-body-md focus:border-primary focus:ring-1 focus:ring-primary" value={workoutTitle} onChange={(event) => { setWorkoutTitle(event.target.value); setSaved(false); }} />
            </div>
            <div className="flex flex-col gap-2">
              <div className="bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-2">
                <div>
                  <span className="block font-label text-label-lg text-on-surface">לחיצת חזה כנגד מוט</span>
                  <span className="text-label-sm text-on-surface-variant">חזה</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-label-sm shrink-0">
                  <input type="number" aria-label="סטים" className="w-12 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="3" />
                  <span>×</span>
                  <input type="number" aria-label="חזרות" className="w-14 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="10" />
                  <input type="number" aria-label="משקל יעד" className="w-20 rounded bg-surface-container-high border border-outline-variant text-primary text-center px-1 py-1 tabular-nums" defaultValue="37.5" />
                </div>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-2">
                <div>
                  <span className="block font-label text-label-lg text-on-surface">חתירה כנגד מוט</span>
                  <span className="text-label-sm text-on-surface-variant">גב</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-label-sm shrink-0">
                  <input type="number" aria-label="סטים" className="w-12 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="3" />
                  <span>×</span>
                  <input type="number" aria-label="חזרות" className="w-14 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="10" />
                  <input type="number" aria-label="משקל יעד" className="w-20 rounded bg-surface-container-high border border-outline-variant text-primary text-center px-1 py-1 tabular-nums" defaultValue="32.5" />
                </div>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-2">
                <div>
                  <span className="block font-label text-label-lg text-on-surface">לחיצת כתפיים דאמבלים</span>
                  <span className="text-label-sm text-on-surface-variant">כתפיים</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-label-sm shrink-0">
                  <input type="number" aria-label="סטים" className="w-12 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="3" />
                  <span>×</span>
                  <input type="number" aria-label="חזרות" className="w-14 rounded bg-surface-container-high border border-outline-variant text-on-surface text-center px-1 py-1 tabular-nums" defaultValue="12" />
                  <input type="number" aria-label="משקל יעד" className="w-20 rounded bg-surface-container-high border border-outline-variant text-primary text-center px-1 py-1 tabular-nums" defaultValue="12" />
                </div>
              </div>
            </div>
            <button type="button" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" onClick={saveTrainerChanges}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">save</span>
              <span data-design-text-token="label-lg">שמור שינויים למתאמנת</span>
            </button>
            <p id="trainer-save-msg" className="text-label-sm text-success text-center" hidden={!saved}>השינויים סומנו לשמירה (הדגמה מקומית).</p>
          </aside>
  );
}
