import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { connectSocket, finishWorkout as emitWorkoutFinished } from "../socket";
export default function ActiveWorkout() {
  const [seconds, setSeconds] = useState(28 * 60 + 45);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(false);
  const [completedSets, setCompletedSets] = useState([
    true,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    if (!running || finished) return;
    const timer = setInterval(
      () => setSeconds((previous) => previous + 1),
      1000,
    );
    return () => clearInterval(timer);
  }, [running, finished]);
  useEffect(() => {
    connectSocket();
  }, []);
  function formatTime(sec) {
    return [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  }
  function toggleTimer() {
    if (!finished) setRunning((previous) => !previous);
  }
  function toggleSet(index) {
    setCompletedSets((previous) =>
      previous.map((value, i) => (i === index ? !value : value)),
    );
  }
  async function handleFinishWorkout() {
  try {
    await emitWorkoutFinished("האימון הסתיים");

    setRunning(false);
    setFinished(true);
  } catch (error) {
    console.error("שגיאה בסיום האימון:", error);
  }
}

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-surface-container-low border-b border-outline-variant px-gutter-md lg:px-gutter-xl py-gutter-md">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <Link
              aria-label="חזרה לאימונים"
              className="w-10 h-10 rounded bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface hover:border-outline"
              to="/workouts"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
            <div>
              <span
                className="text-label-sm text-primary"
                data-design-text-token="label-sm"
              >
                אימון פעיל בלייב
              </span>
              <h1
                className="font-headline text-headline-sm lg:text-headline-md text-on-surface"
                data-design-text-token="headline-md"
              >
                אימון A — פלג גוף עליון
              </h1>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-gutter-md">
            <div className="flex items-center gap-gutter-sm bg-surface-container border border-outline-variant rounded px-3.5 py-2">
              <span
                className="material-symbols-outlined text-primary"
                aria-hidden="true"
              >
                timer
              </span>
              <span
                id="live-stopwatch"
                dir="ltr"
                className="font-mono text-mono-timer-mobile lg:text-mono-timer text-primary tabular-nums"
                data-design-text-token="mono-timer"
              >
                {formatTime(seconds)}
              </span>
              <button
                type="button"
                id="pause-btn"
                aria-label="השהה או המשך טיימר"
                className="p-1 text-on-surface-variant hover:text-on-surface"
                onClick={toggleTimer}
                disabled={handleFinishWorkout}
              >
                <span
                  id="pause-icon"
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  {running ? "pause" : "play_arrow"}
                </span>
              </button>
            </div>
            <button
              type="button"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change"
              onClick={finishWorkout}
              disabled={finished}
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span data-design-text-token="label-lg">סיום אימון</span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
        <div
          id="finish-banner"
          role="status"
          className="bg-primary-container border border-primary rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          hidden={!finished}
        >
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-primary text-headline-md"
              aria-hidden="true"
            >
              task_alt
            </span>
            <div>
              <h2
                className="font-headline text-headline-sm text-on-primary-container"
                data-design-text-token="headline-sm"
              >
                האימון הסתיים!
              </h2>
              <p
                className="text-body-md text-on-surface"
                data-design-text-token="body-md"
              >
                הטיימר נעצר. הנתונים זמינים במסך זה בלבד (הדגמה מקומית).
              </p>
            </div>
          </div>
          <Link
            className="px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg shrink-0 text-center"
            to="/dashboard"
          >
            חזרה לדשבורד
          </Link>
        </div>
        <section className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1"
                aria-label="תרשים שרירי חזה"
              >
                <svg
                  viewBox="0 0 48 64"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="9"
                    r="5"
                    fill="#222730"
                    stroke="#475569"
                    strokeWidth="1"
                  />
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
                  <path
                    d="M17.5 17.5H23.2V23.5C20.5 23.5 18 22 17.5 17.5Z"
                    fill="#D4F828"
                  />
                  <path
                    d="M30.5 17.5H24.8V23.5C27.5 23.5 30 22 30.5 17.5Z"
                    fill="#D4F828"
                  />
                </svg>
              </div>
              <div>
                <span
                  className="text-label-sm text-primary"
                  data-design-text-token="label-sm"
                >
                  תרגיל 1 מתוך 6 · מיקוד: חזה
                </span>
                <h2
                  className="font-headline text-headline-sm text-on-surface"
                  data-design-text-token="headline-sm"
                >
                  לחיצת חזה כנגד מוט
                </h2>
              </div>
            </div>
            <span
              className="text-label-sm text-on-surface-variant"
              data-design-text-token="label-sm"
            >
              יעד: 3 סטים × 10 חזרות
            </span>
          </header>
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-12 gap-2 text-label-sm text-on-surface-variant px-2">
              <span className="col-span-2">סט</span>
              <span className="col-span-4">משקל (ק"ג)</span>
              <span className="col-span-4">חזרות</span>
              <span className="col-span-2 text-center">בוצע</span>
            </div>
            <div className="grid grid-cols-12 gap-2 items-center bg-surface-container-low border border-outline-variant rounded p-2">
              <span className="col-span-2 font-mono text-mono-metric text-on-surface tabular-nums pr-2">
                1
              </span>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label="משקל סט 1"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="35"
                  min={0}
                  step="any"
                />
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="חזרות סט 1"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="10"
                  min={0}
                  step="1"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  aria-pressed={completedSets[0]}
                  className={
                    completedSets[0]
                      ? "w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center"
                      : "w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-primary flex items-center justify-center"
                  }
                  onClick={() => toggleSet(0)}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    check
                  </span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-2 items-center bg-surface-container-low border border-outline-variant rounded p-2">
              <span className="col-span-2 font-mono text-mono-metric text-on-surface tabular-nums pr-2">
                2
              </span>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label="משקל סט 2"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="35"
                  min={0}
                  step="any"
                />
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="חזרות סט 2"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="10"
                  min={0}
                  step="1"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  aria-pressed={completedSets[1]}
                  className={
                    completedSets[1]
                      ? "w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center"
                      : "w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-primary flex items-center justify-center"
                  }
                  onClick={() => toggleSet(1)}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    check
                  </span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-2 items-center bg-surface-container-low border border-outline-variant rounded p-2">
              <span className="col-span-2 font-mono text-mono-metric text-on-surface tabular-nums pr-2">
                3
              </span>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label="משקל סט 3"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="37.5"
                  min={0}
                  step="any"
                />
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="חזרות סט 3"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="8"
                  min={0}
                  step="1"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  aria-pressed={completedSets[2]}
                  className={
                    completedSets[2]
                      ? "w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center"
                      : "w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-primary flex items-center justify-center"
                  }
                  onClick={() => toggleSet(2)}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    check
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-14 shrink-0 rounded bg-surface border border-outline-variant flex items-center justify-center p-1"
                aria-label="תרשים שרירי גב"
              >
                <svg
                  viewBox="0 0 48 64"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="9"
                    r="5"
                    fill="#222730"
                    stroke="#475569"
                    strokeWidth="1"
                  />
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
                  <path
                    d="M17.5 17L24 16L30.5 17L28.5 30L24 27L19.5 30L17.5 17Z"
                    fill="#D4F828"
                  />
                </svg>
              </div>
              <div>
                <span
                  className="text-label-sm text-primary"
                  data-design-text-token="label-sm"
                >
                  תרגיל 2 מתוך 6 · מיקוד: גב
                </span>
                <h2
                  className="font-headline text-headline-sm text-on-surface"
                  data-design-text-token="headline-sm"
                >
                  חתירה כנגד מוט
                </h2>
              </div>
            </div>
            <span
              className="text-label-sm text-on-surface-variant"
              data-design-text-token="label-sm"
            >
              יעד: 3 סטים × 10 חזרות
            </span>
          </header>
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-12 gap-2 text-label-sm text-on-surface-variant px-2">
              <span className="col-span-2">סט</span>
              <span className="col-span-4">משקל (ק"ג)</span>
              <span className="col-span-4">חזרות</span>
              <span className="col-span-2 text-center">בוצע</span>
            </div>
            <div className="grid grid-cols-12 gap-2 items-center bg-surface-container-low border border-outline-variant rounded p-2">
              <span className="col-span-2 font-mono text-mono-metric text-on-surface tabular-nums pr-2">
                1
              </span>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label="משקל חתירה סט 1"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="30"
                  min={0}
                  step="any"
                />
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="חזרות חתירה סט 1"
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue="10"
                  min={0}
                  step="1"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  aria-pressed={completedSets[3]}
                  className={
                    completedSets[3]
                      ? "w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center"
                      : "w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-primary flex items-center justify-center"
                  }
                  onClick={() => toggleSet(3)}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    check
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
