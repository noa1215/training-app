
export default function WorkoutHistory() {
  return (
        <section className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">ממוצע ביצועים ותדירות אימונים (30 הימים האחרונים)</h2>
              <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">השוואת תדירות האימונים השבועית שלך מול ממוצע כלל המשתמשות באפליקציה</p>
            </div>
            <div className="flex items-center gap-gutter-md text-label-sm">
              <span className="inline-flex items-center gap-2 text-on-surface">
                <span className="w-3 h-3 rounded-sm bg-primary" />
                <span data-design-text-token="label-sm">הביצועים שלך (נועה)</span>
              </span>
              <span className="inline-flex items-center gap-2 text-on-surface-variant">
                <span className="w-3 h-3 rounded-sm bg-secondary" />
                <span data-design-text-token="label-sm">ממוצע כלל המשתמשות</span>
              </span>
            </div>
          </header>
          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 800 240" className="w-full min-w-[540px] h-60" role="img" aria-label="גרף השוואת ביצועים מול ממוצע כלל המשתמשות">
              <line x1="48" y1="30" x2="770" y2="30" stroke="#262B35" strokeDasharray="4 4" />
              <line x1="48" y1="80" x2="770" y2="80" stroke="#262B35" strokeDasharray="4 4" />
              <line x1="48" y1="130" x2="770" y2="130" stroke="#262B35" strokeDasharray="4 4" />
              <line x1="48" y1="180" x2="770" y2="180" stroke="#262B35" />
              <text x="36" y="34" fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">5</text>
              <text x="36" y="84" fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">4</text>
              <text x="36" y="134" fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">2</text>
              <text x="36" y="184" fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">0</text>
              <polygon points="80,105 220,85 360,95 500,60 640,45 750,40 750,180 80,180" fill="#D4F828" fillOpacity="0.10" />
              <polyline fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 4" points="80,130 220,122 360,128 500,118 640,120 750,115" />
              <polyline fill="none" stroke="#D4F828" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="80,105 220,85 360,95 500,60 640,45 750,40" />
              <circle cx="80" cy="105" r="4.5" fill="#D4F828" />
              <circle cx="220" cy="85" r="4.5" fill="#D4F828" />
              <circle cx="360" cy="95" r="4.5" fill="#D4F828" />
              <circle cx="500" cy="60" r="4.5" fill="#D4F828" />
              <circle cx="640" cy="45" r="4.5" fill="#D4F828" />
              <circle cx="750" cy="40" r="5.5" fill="#D4F828" stroke="#0E1013" strokeWidth="2" />
              <text x="80" y="206" fill="#94A3B8" fontSize="12" textAnchor="middle">שבוע 1</text>
              <text x="220" y="206" fill="#94A3B8" fontSize="12" textAnchor="middle">שבוע 2</text>
              <text x="360" y="206" fill="#94A3B8" fontSize="12" textAnchor="middle">שבוע 3</text>
              <text x="500" y="206" fill="#94A3B8" fontSize="12" textAnchor="middle">שבוע 4</text>
              <text x="640" y="206" fill="#94A3B8" fontSize="12" textAnchor="middle">שבוע 5</text>
              <text x="750" y="206" fill="#D4F828" fontSize="12" fontWeight="600" textAnchor="middle">היום</text>
            </svg>
          </div>
        </section>
  );
}
