export default function TrainerHeader({ total }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-on-surface">פורטל ניהול למאמנת</h1>
        <p className="text-body-md text-on-surface-variant">ניהול מתאמנות, מעקב היסטוריית אימונים ועריכת תוכניות אימון מרחוק.</p>
      </div>
      <div className="bg-surface-container border border-outline-variant rounded px-4 py-2 flex items-center gap-2">
        <span className="font-mono text-title-md text-primary tabular-nums">{total}</span>
        <span className="text-label-sm text-on-surface-variant">מתאמנות רשומות</span>
      </div>
    </header>
  );
}