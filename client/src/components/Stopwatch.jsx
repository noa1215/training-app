function Stopwatch({ seconds = 0, running = false, onToggle, onReset }) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formatTime = (value) => String(value).padStart(2, "0");

  const actionLabel = running
    ? "עצירה"
    : seconds === 0
      ? "התחלה"
      : "המשך";

  return (
    <section
      className="stopwatch bg-surface-container border border-outline-variant rounded-md px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
      aria-label="שעון מדידת זמן האימון"
    >
      <div className="flex items-center gap-gutter-md">
        <span
          className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="material-symbols-outlined text-title-md">timer</span>
        </span>

        <div>
          <p className="text-label-sm text-on-surface-variant">משך האימון</p>
          <h2
            dir="ltr"
            className="font-mono text-headline-md text-primary tabular-nums text-right"
          >
            {formatTime(minutes)}:{formatTime(remainingSeconds)}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center justify-center gap-gutter-sm min-w-28 px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {running ? "pause" : "play_arrow"}
          </span>
          <span>{actionLabel}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={seconds === 0}
          className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change"
          aria-label="איפוס הטיימר"
          title="איפוס"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            restart_alt
          </span>
        </button>
      </div>
    </section>
  );
}

export default Stopwatch;
