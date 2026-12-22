import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Workouts() {
  const [category, setCategory] = useState("all");
  const [limitAlert, setLimitAlert] = useState(false);
  const [saved, setSaved] = useState(false);
  const [selectedExercises, setSelectedExercises] = useState([
    { name: 'לחיצת חזה כנגד מוט', cat: 'חזה' },
    { name: 'פולי עליון אחיזה רחבה', cat: 'גב' },
    { name: 'סקוואט כנגד מוט', cat: 'רגליים' },
    { name: 'לחיצת כתפיים דאמבלים', cat: 'כתפיים' },
    { name: 'כפיפת מרפקים דאמבלים', cat: 'זרועות' },
    { name: 'פשיטת מרפקים כבל', cat: 'זרועות' },
    { name: 'פלאנק סטטי', cat: 'ליבה' }
  ]);
  function addExercise(name, cat) {
    if (selectedExercises.length >= 8) { setLimitAlert(true); return; }
    setLimitAlert(false); setSaved(false);
    setSelectedExercises(previous => [...previous, { name, cat }]);
  }
  function removeExercise(index) {
    setLimitAlert(false); setSaved(false);
    setSelectedExercises(previous => previous.filter((_, i) => i !== index));
  }
  function saveWorkout() { setSaved(true); }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">תוכניות האימון שלי</h1>
          <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">בחרי אימון נוכחי להתחלה מהירה, או הרכיבי תוכנית חדשה מתוך ספריית התרגילים (עד 8 תרגילים לאימון).</p>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון A — פלג גוף עליון</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">6 תרגילים · 45 דק'</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0" data-design-text-token="label-sm">אימון נוכחי</span>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">לחיצת חזה, חתירה כנגד מוט, כתפיים, יד קדמית ופלאנק.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <Link className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" to="/active-workout">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
                <span data-design-text-token="label-lg">התחל</span>
              </Link>
            </footer>
          </article>
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון B — רגליים וישבן</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">5 תרגילים · 50 דק'</p>
              </div>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">סקוואט כנגד מוט, דדליפט רומני, לאנג'ים, פשיטת ברכיים ותאומים.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button type="button" className="flex-1 inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">הגדר כאימון נוכחי</span>
              </button>
            </footer>
          </article>
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון C — ליבה ואירובי</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">4 תרגילים · 35 דק'</p>
              </div>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">פלאנק דינמי, כפיפות בטן, ברפיז וחתירה במכשיר.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button type="button" className="flex-1 inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">הגדר כאימון נוכחי</span>
              </button>
            </footer>
          </article>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">ספריית תרגילים</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">לחצי על תרגיל להוספה לבונה האימונים</p>
              </div>
            </header>
            <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="סינון לפי קבוצת שריר">
              <button type="button" className={category === "all" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("all")} aria-pressed={category === "all"}>הכל</button>
              <button type="button" className={category === "chest" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("chest")} aria-pressed={category === "chest"}>חזה</button>
              <button type="button" className={category === "back" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("back")} aria-pressed={category === "back"}>גב</button>
              <button type="button" className={category === "legs" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("legs")} aria-pressed={category === "legs"}>רגליים</button>
              <button type="button" className={category === "arms" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("arms")} aria-pressed={category === "arms"}>זרועות</button>
              <button type="button" className={category === "core" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("core")} aria-pressed={category === "core"}>ליבה</button>
            </div>
            <div id="exercise-library-list" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="chest" hidden={category !== "all" && category !== "chest"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי חזה">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17.5 17.5H23.2V23.5C20.5 23.5 18 22 17.5 17.5Z" fill="#D4F828" />
                      <path d="M30.5 17.5H24.8V23.5C27.5 23.5 30 22 30.5 17.5Z" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">לחיצת חזה כנגד מוט</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: חזה עליון ותחתון</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">עם משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('לחיצת חזה כנגד מוט', 'חזה')}>+</button>
              </div>
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="back" hidden={category !== "all" && category !== "back"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי גב">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17.5 17L24 16L30.5 17L28.5 30L24 27L19.5 30L17.5 17Z" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">פולי עליון אחיזה רחבה</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: רחב גבי וטרפזים</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">עם משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('פולי עליון אחיזה רחבה', 'גב')}>+</button>
              </div>
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="legs" hidden={category !== "all" && category !== "legs"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי רגליים">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17.5 38H22.5L21.8 49H17.5V38Z" fill="#D4F828" />
                      <path d="M25.5 38H30.5V49H26.2L25.5 38Z" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">סקוואט כנגד מוט</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: ארבע ראשי וישבן</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">עם משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('סקוואט כנגד מוט', 'רגליים')}>+</button>
              </div>
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="legs" hidden={category !== "all" && category !== "legs"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי רגליים">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17.5 38H22.5L21.8 49H17.5V38Z" fill="#D4F828" />
                      <path d="M25.5 38H30.5V49H26.2L25.5 38Z" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">לאנג'ים בהליכה</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: ירכיים וישבן</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">ללא משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('לאנג׳ים בהליכה', 'רגליים')}>+</button>
              </div>
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="arms" hidden={category !== "all" && category !== "arms"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי זרועות">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M13.5 19L16.2 19L15 27L12.5 26.5L13.5 19Z" fill="#D4F828" />
                      <path d="M31.8 19L34.5 19L35.5 26.5L33 27L31.8 19Z" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">כפיפת מרפקים דאמבלים</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: דו-ראשי (יד קדמית)</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">עם משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('כפיפת מרפקים דאמבלים', 'זרועות')}>+</button>
              </div>
              <div className="ex-item bg-surface-container-low border border-outline-variant rounded p-3 flex items-center justify-between gap-3" data-cat="core" hidden={category !== "all" && category !== "core"}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1" aria-label="תרשים שרירי ליבה">
                    <svg viewBox="0 0 48 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="24" cy="9" r="5" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M14 17C14 15.5 16 15 24 15C32 15 34 15.5 34 17L37 32L33 33L31 22V37H17V22L15 33L11 32L14 17Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <path d="M17 37H23L22 58H17L17 37ZM25 37H31V58H26L25 37Z" fill="#222730" stroke="#475569" strokeWidth="1" />
                      <rect x="20" y="24.5" width="8" height="10.5" rx="1.5" fill="#D4F828" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">פלאנק סטטי</h3>
                    <span className="block text-label-sm text-primary" data-design-text-token="label-sm">מטרה: שרירי ליבה ובטן</span>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">ללא משקל</span>
                  </div>
                </div>
                <button type="button" className="px-2.5 py-1.5 rounded bg-surface-container-high border border-outline-variant text-primary font-label text-label-sm hover:border-primary shrink-0" onClick={() => addExercise('פלאנק סטטי', 'ליבה')}>+</button>
              </div>
            </div>
          </div>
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
        </section>
      </main>
    </div>
  );
}
