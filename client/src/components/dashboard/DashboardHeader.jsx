import { Link } from "react-router-dom";
export default function DashboardHeader() {
  return (
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">שלום, נועה כהן</h1>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">סקירת ביצועים ב-30 הימים האחרונים והאימון הפעיל שלך.</p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Link data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" to="/active-workout">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
              <span data-design-text-token="label-lg">התחל אימון</span>
            </Link>
          </div>
        </header>
  );
}
