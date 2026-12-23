import { useEffect, useRef } from "react";

const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

export default function MessageList({ messages, myId, contact, notifications, dismissNotification }) {
  const bottomRef = useRef(null);

  // גלילה אוטומטית להודעה האחרונה
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <section className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md min-h-[420px] max-h-[60vh] overflow-y-auto">
      {notifications.map((n) => (
        <div key={n.id} className="mx-auto bg-surface-container-high border border-outline-variant rounded-full px-4 py-1.5 flex items-center gap-2 text-label-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">notifications_active</span>
          <span>{n.fullName} סיימה אימון{n.workoutTitle ? ` (${n.workoutTitle})` : ""}</span>
          <button type="button" aria-label="סגירה" onClick={() => dismissNotification(n.id)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>
      ))}

      {contact && messages.length === 0 && (
        <p className="text-center text-on-surface-variant">עדיין אין הודעות. אפשר להתחיל את השיחה.</p>
      )}

      {messages.map((m) => {
        const mine = m.from === myId;
        return (
          <div
            key={m.id}
            className={
              mine
                ? "self-end max-w-md bg-primary-container border border-primary rounded-md p-3.5 flex flex-col gap-1"
                : "self-start max-w-md bg-surface-container-high border border-outline-variant rounded-md p-3.5 flex flex-col gap-1"
            }
          >
            <span className={`text-label-sm ${mine ? "text-on-primary-container" : "text-primary"}`}>
              {mine ? "את" : contact?.fullName}
            </span>
            <p className="text-body-md text-on-surface whitespace-pre-wrap break-words">{m.text}</p>
            <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">
              {formatTime(m.createdAt)}
            </span>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </section>
  );
}