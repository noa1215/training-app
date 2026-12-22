import { Link } from "react-router-dom";
export default function ActiveWorkoutHeader({ formatTime, seconds, running, finished, toggleTimer, handleFinishWorkout }) {
  return (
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
                disabled={finished}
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
              onClick={handleFinishWorkout}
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
  );
}
