export default function WorkoutNotifications({ notifications, dismiss }) {
  if (!notifications.length) return null;

  return (
    <section className="flex flex-col gap-gutter-xs" aria-live="polite">
      {notifications.map((n) => (
        <div key={n.id} className="bg-surface-container border border-primary rounded-md px-gutter-md py-2 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-2 text-label-lg text-on-surface">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">notifications_active</span>
            <span>
              {n.fullName} סיימה אימון
              {n.workoutTitle ? ` (${n.workoutTitle})` : ""}
              {n.note ? `: ${n.note}` : ""}
            </span>
          </div>
          <button type="button" aria-label="סגירה" className="text-on-surface-variant hover:text-primary" onClick={() => dismiss(n.id)}>
            <span className="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>
      ))}
    </section>
  );
}