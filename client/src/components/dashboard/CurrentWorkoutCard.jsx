import { Link } from "react-router-dom";
export default function CurrentWorkoutCard() {
  return (
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="lg:col-span-7 bg-surface-container border border-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" className="w-fit inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  <span data-design-text-token="label-sm">אימון נוכחי</span>
                </span>
                <h2 className="font-headline text-headline-md text-on-surface pt-1" data-design-text-token="headline-md">אימון A — פלג גוף עליון</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">6 תרגילים · 18 סטים מתוכננים · כ-45 דקות</p>
              </div>
              <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">bolt</span>
            </header>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
              <div className="bg-surface-container-low border border-outline-variant rounded px-3 py-2">
                <span className="block font-label text-label-sm text-on-surface" data-design-text-token="label-sm">לחיצת חזה</span>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums" data-design-text-token="label-sm">3×10 · 35 ק"ג</span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded px-3 py-2">
                <span className="block font-label text-label-sm text-on-surface" data-design-text-token="label-sm">חתירה כנגד מוט</span>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums" data-design-text-token="label-sm">3×10 · 30 ק"ג</span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded px-3 py-2">
                <span className="block font-label text-label-sm text-on-surface" data-design-text-token="label-sm">לחיצת כתפיים</span>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums" data-design-text-token="label-sm">3×12 · 10 ק"ג</span>
              </div>
            </div>
            <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <Link className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" to="/active-workout">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
                <span data-design-text-token="label-lg">התחל אימון עכשיו</span>
              </Link>
              <Link className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-outline transition-colors duration-state-change" to="/workouts">
                <span data-design-text-token="label-lg">החלף אימון נוכחי</span>
              </Link>
            </footer>
          </article>
  );
}
