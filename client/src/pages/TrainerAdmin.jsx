import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function TrainerAdmin() {
  const [query, setQuery] = useState("");
  const [traineeName, setTraineeName] = useState("נועה כהן");
  const [workoutTitle, setWorkoutTitle] = useState("אימון A — פלג גוף עליון");
  const [saved, setSaved] = useState(false);
  function selectTrainee(name, workout) {
    setTraineeName(name); setWorkoutTitle(workout); setSaved(false);
  }
  function saveTrainerChanges() { setSaved(true); }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">פורטל ניהול למאמנת</h1>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">ניהול מתאמנות, מעקב היסטוריית אימונים ועריכת תוכניות אימון מרחוק.</p>
          </div>
          <div className="flex items-center gap-gutter-md">
            <div className="bg-surface-container border border-outline-variant rounded px-4 py-2 flex items-center gap-2">
              <span className="font-mono text-title-md text-primary tabular-nums">24</span>
              <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">מתאמנות פעילות</span>
            </div>
          </div>
        </header>
        <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col sm:flex-row gap-gutter-sm">
          <div className="relative flex-1 flex items-center">
            <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none" aria-hidden="true">search</span>
            <input type="search" placeholder="חיפוש מתאמנת לפי שם או אימייל..." className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant pr-10 pl-3.5 py-2 text-body-md focus:border-primary focus:ring-1 focus:ring-primary" onChange={(event) => setQuery(event.target.value)} value={query} />
          </div>
        </div>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="lg:col-span-7 w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-md">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">מתאמנת</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">אימון נוכחי</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">החודש</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">פעולה</span>
                  </th>
                </tr>
              </thead>
              <tbody id="trainees-tbody" className="divide-y divide-outline-variant">
                <tr className="trainee-row bg-surface-container-high" data-name="נועה כהן" hidden={!"נועה כהן noa@gymfit.co.il אימון a — פלג גוף עליון 14 ערוך".includes(query.trim().toLowerCase())}>
                  <td className="px-gutter-md py-3.5">
                    <span className="block font-label text-label-lg text-on-surface">נועה כהן</span>
                    <span className="text-label-sm text-on-surface-variant">noa@gymfit.co.il</span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">אימון A — פלג גוף עליון</td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-metric text-primary tabular-nums">14</td>
                  <td className="px-gutter-md py-3.5">
                    <button type="button" className="px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm" onClick={() => selectTrainee('נועה כהן', 'אימון A — פלג גוף עליון')}>ערוך</button>
                  </td>
                </tr>
                <tr className="trainee-row hover:bg-surface-container-high" data-name="תמר אברהם" hidden={!"תמר אברהם tamar@gymfit.co.il אימון b — רגליים וישבן 11 ערוך".includes(query.trim().toLowerCase())}>
                  <td className="px-gutter-md py-3.5">
                    <span className="block font-label text-label-lg text-on-surface">תמר אברהם</span>
                    <span className="text-label-sm text-on-surface-variant">tamar@gymfit.co.il</span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">אימון B — רגליים וישבן</td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-metric text-on-surface tabular-nums">11</td>
                  <td className="px-gutter-md py-3.5">
                    <button type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary" onClick={() => selectTrainee('תמר אברהם', 'אימון B — רגליים וישבן')}>ערוך</button>
                  </td>
                </tr>
                <tr className="trainee-row hover:bg-surface-container-high" data-name="שירה מזרחי" hidden={!"שירה מזרחי shira@gymfit.co.il אימון c — ליבה ואירובי 9 ערוך".includes(query.trim().toLowerCase())}>
                  <td className="px-gutter-md py-3.5">
                    <span className="block font-label text-label-lg text-on-surface">שירה מזרחי</span>
                    <span className="text-label-sm text-on-surface-variant">shira@gymfit.co.il</span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">אימון C — ליבה ואירובי</td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-metric text-on-surface tabular-nums">9</td>
                  <td className="px-gutter-md py-3.5">
                    <button type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary" onClick={() => selectTrainee('שירה מזרחי', 'אימון C — ליבה ואירובי')}>ערוך</button>
                  </td>
                </tr>
                <tr className="trainee-row hover:bg-surface-container-high" data-name="יעל גולן" hidden={!"יעל גולן yael@gymfit.co.il אימון a — פלג גוף עליון 16 ערוך".includes(query.trim().toLowerCase())}>
                  <td className="px-gutter-md py-3.5">
                    <span className="block font-label text-label-lg text-on-surface">יעל גולן</span>
                    <span className="text-label-sm text-on-surface-variant">yael@gymfit.co.il</span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">אימון A — פלג גוף עליון</td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-metric text-on-surface tabular-nums">16</td>
                  <td className="px-gutter-md py-3.5">
                    <button type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary" onClick={() => selectTrainee('יעל גולן', 'אימון A — פלג גוף עליון')}>ערוך</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
        </section>
      </main>
    </div>
  );
}
