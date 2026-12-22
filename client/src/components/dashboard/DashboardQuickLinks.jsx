import { Link } from "react-router-dom";
export default function DashboardQuickLinks() {
  return (
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <Link data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container-high hover:border-outline transition-colors duration-state-change" to="/chat">
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">chat</span>
                  <h3 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">צ'אט ישיר עם המאמנת</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-label-sm text-success">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  <span data-design-text-token="label-sm">מחוברת</span>
                </span>
              </header>
              <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">מאיה לוי: "כל הכבוד על אימון A! העלינו משקל לסט הבא."</p>
            </Link>
            <Link data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container-high hover:border-outline transition-colors duration-state-change" to="/workouts">
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">library_add</span>
                  <h3 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">ספריית תרגילים ובונה אימונים</h3>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">arrow_back</span>
              </header>
              <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">3 תוכניות פעילות · הרכבת אימון חדש (עד 8 תרגילים)</p>
            </Link>
          </div>
  );
}
