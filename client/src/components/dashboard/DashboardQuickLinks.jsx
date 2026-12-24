import { Link } from "react-router-dom";

const plansText = (n) => (n === 1 ? "תוכנית שמורה אחת" : `${n} תוכניות שמורות`);

export default function DashboardQuickLinks({ role, unread, workoutsCount }) {
  const chatTitle = role === "trainer" ? "צ'אט עם המתאמנות" : "צ'אט ישיר עם המאמנת";

  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-md">
      <Link
        className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container-high hover:border-outline transition-colors duration-state-change"
        to="/chat"
      >
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">chat</span>
            <h3 className="font-headline text-headline-sm text-on-surface">{chatTitle}</h3>
          </div>
          {unread > 0 && (
            <span
              className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-primary text-on-primary font-mono text-label-sm tabular-nums"
              aria-label={`${unread} הודעות חדשות`}
            >
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </header>
        <p className="text-body-md text-on-surface-variant">
          {unread > 0
            ? `יש לך ${unread} הודעות חדשות שממתינות.`
            : "אין הודעות חדשות. אפשר לפתוח שיחה ולכתוב."}
        </p>
      </Link>

      <Link
        className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container-high hover:border-outline transition-colors duration-state-change"
        to="/workouts"
      >
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">library_add</span>
            <h3 className="font-headline text-headline-sm text-on-surface">ספריית תרגילים ובונה אימונים</h3>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">arrow_back</span>
        </header>
        <p className="text-body-md text-on-surface-variant">
          {plansText(workoutsCount)} · הרכבת אימון חדש (עד 8 תרגילים)
        </p>
      </Link>
    </div>
  );
}