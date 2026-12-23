import { Link } from "react-router-dom";
export default function WorkoutPlans() {
  return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון A — פלג גוף עליון</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">6 תרגילים · 45 דק'</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0" data-design-text-token="label-sm">אימון נוכחי</span>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">לחיצת חזה, חתירה כנגד מוט, כתפיים, יד קדמית ופלאנק.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <Link className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change" to="/active-workout">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
                <span data-design-text-token="label-lg">התחל</span>
              </Link>
            </footer>
          </article>
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון B — רגליים וישבן</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">5 תרגילים · 50 דק'</p>
              </div>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">סקוואט כנגד מוט, דדליפט רומני, לאנג'ים, פשיטת ברכיים ותאומים.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button type="button" className="flex-1 inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">הגדר כאימון נוכחי</span>
              </button>
            </footer>
          </article>
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">אימון C — ליבה ואירובי</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">4 תרגילים · 35 דק'</p>
              </div>
            </header>
            <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">פלאנק דינמי, כפיפות בטן, ברפיז וחתירה במכשיר.</p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button type="button" className="flex-1 inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">הגדר כאימון נוכחי</span>
              </button>
            </footer>
          </article>
        </section>
  );
}
