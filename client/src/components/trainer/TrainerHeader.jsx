
export default function TrainerHeader() {
  return (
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
  );
}
