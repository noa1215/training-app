const X = [80, 245, 410, 575, 740];
const TOP = 30;
const BOTTOM = 180;

export default function WorkoutHistory( { weekly = [], loading = false } ) {
const safeWeekly = Array.isArray(weekly) ? weekly : [];

const total = safeWeekly.reduce((s, w) => s + w.count, 0);
const maxY = Math.max(5, ...safeWeekly.map((w) => w.count));  
  const y = (count) => BOTTOM - (count / maxY) * (BOTTOM - TOP);

  const points = weekly.map((w, i) => `${X[i]},${y(w.count)}`).join(" ");
  const area = `${points} ${X[X.length - 1]},${BOTTOM} ${X[0]},${BOTTOM}`;
  const ticks = [...new Set([maxY, Math.round(maxY / 2)])];

  return (
    <section className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">תדירות האימונים שלך (5 השבועות האחרונים)</h2>
          <p className="text-body-md text-on-surface-variant">מספר האימונים שביצעת בכל שבוע</p>
        </div>
        <span className="inline-flex items-center gap-2 text-on-surface text-label-sm">
          <span className="w-3 h-3 rounded-sm bg-primary" />
          <span>הביצועים שלך</span>
        </span>
      </header>

      {!loading && total === 0 && (
        <p className="text-body-md text-on-surface-variant">
          עדיין אין אימונים שנשמרו. אחרי האימון הראשון הגרף יתמלא.
        </p>
      )}

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 800 240" className="w-full min-w-[540px] h-60" role="img" aria-label="גרף תדירות האימונים השבועית שלך">
          {ticks.map((t) => (
            <g key={t}>
              <line x1="48" y1={y(t)} x2="770" y2={y(t)} stroke="#262B35" strokeDasharray="4 4" />
              <text x="36" y={y(t) + 4} fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">{t}</text>
            </g>
          ))}
          <line x1="48" y1={BOTTOM} x2="770" y2={BOTTOM} stroke="#262B35" />
          <text x="36" y={BOTTOM + 4} fill="#94A3B8" fontSize="11" textAnchor="end" fontFamily="Source Code Pro">0</text>

          <polygon points={area} fill="#D4F828" fillOpacity="0.10" />
          <polyline fill="none" stroke="#D4F828" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={points} />

          {weekly.map((w, i) => (
            <g key={w.label}>
              <circle cx={X[i]} cy={y(w.count)} r={i === weekly.length - 1 ? 5.5 : 4.5} fill="#D4F828" />
              <text x={X[i]} y={y(w.count) - 12} fill="#E2E8F0" fontSize="12" textAnchor="middle" fontFamily="Source Code Pro">{w.count}</text>
              <text
                x={X[i]}
                y="206"
                fill={i === weekly.length - 1 ? "#D4F828" : "#94A3B8"}
                fontSize="12"
                fontWeight={i === weekly.length - 1 ? "600" : "400"}
                textAnchor="middle"
              >
                {w.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}