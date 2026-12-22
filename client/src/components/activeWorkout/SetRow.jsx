export default function SetRow({ number, weight, reps, weightLabel, repsLabel, completed, onToggle }) { return (
<div className="grid grid-cols-12 gap-2 items-center bg-surface-container-low border border-outline-variant rounded p-2">
              <span className="col-span-2 font-mono text-mono-metric text-on-surface tabular-nums pr-2">
                {number}
              </span>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label={weightLabel}
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue={weight}
                  min={0}
                  step="any"
                />
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label={repsLabel}
                  className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-mono-metric px-3 py-1.5 tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  defaultValue={reps}
                  min={0}
                  step="1"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  aria-pressed={completed}
                  className={
                    completed
                      ? "w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center"
                      : "w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-primary flex items-center justify-center"
                  }
                  onClick={() => onToggle()}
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
); }