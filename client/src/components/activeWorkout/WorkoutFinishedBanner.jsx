import { Link } from "react-router-dom";
export default function WorkoutFinishedBanner({ finished }) {
  return (
        <div
          id="finish-banner"
          role="status"
          className="bg-primary-container border border-primary rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          hidden={!finished}
        >
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-primary text-headline-md"
              aria-hidden="true"
            >
              task_alt
            </span>
            <div>
              <h2
                className="font-headline text-headline-sm text-on-primary-container"
                data-design-text-token="headline-sm"
              >
                האימון הסתיים!
              </h2>
              <p
                className="text-body-md text-on-surface"
                data-design-text-token="body-md"
              >
                הטיימר נעצר. הנתונים זמינים במסך זה בלבד (הדגמה מקומית).
              </p>
            </div>
          </div>
          <Link
            className="px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg shrink-0 text-center"
            to="/dashboard"
          >
            חזרה לדשבורד
          </Link>
        </div>
  );
}
