import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {


  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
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
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-1">
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">אימונים החודש</span>
            <span className="font-mono text-headline-md text-on-surface tabular-nums" data-design-text-token="headline-md">14</span>
            <span className="text-label-sm text-success" data-design-text-token="label-sm">+18% מעל הממוצע</span>
          </article>
          <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-1">
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">משך אימון ממוצע</span>
            <span className="font-mono text-headline-md text-on-surface tabular-nums" data-design-text-token="headline-md">45 דק'</span>
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">ממוצע כלל המשתמשות: 39 דק'</span>
          </article>
          <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-1">
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">נפח משקל מצטבר</span>
            <span className="font-mono text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">12,480 ק"ג</span>
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">30 הימים האחרונים</span>
          </article>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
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
        </section>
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
      </main>
    </div>
  );
}
