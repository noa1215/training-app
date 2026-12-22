import SetRow from "./SetRow";

export default function RowExercise({ completedSets, toggleSet }) {
  return (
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
            <SetRow number={1} weight="30" reps="10" weightLabel="משקל חתירה סט 1" repsLabel="חזרות חתירה סט 1" completed={completedSets[3]} onToggle={() => toggleSet(3)} />
          </div>
        </section>
  );
}
