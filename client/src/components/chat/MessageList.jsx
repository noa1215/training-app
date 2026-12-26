import { useEffect, useRef } from "react";

const roleLabel = (role) => (role === "trainer" ? "מאמנת" : "מתאמנת");

const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

const formatDay = (iso) =>
  new Date(iso).toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" });

const dayKey = (iso) => new Date(iso).toDateString();

export default function MessageList({ messages, myId, contact, notifications, dismissNotification }) {
  const containerRef = useRef(null);
  const stickToBottom = useRef(true);

  // האם המשתמשת קרובה לתחתית: אם גללה למעלה לקרוא, לא מקפיצים אותה למטה
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };

  // גלילה בתוך התיבה בלבד (לא של כל העמוד)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const last = messages[messages.length - 1];
    if (stickToBottom.current || last?.from === myId) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, myId]);

  // בהחלפת שיחה: תמיד לתחתית
  useEffect(() => {
    stickToBottom.current = true;
  }, [contact?._id]);

  return (
   <section
  ref={containerRef}
  onScroll={handleScroll}
  role="log"
  aria-live="polite"
  aria-label={contact ? `הודעות עם ${contact.fullName}` : "הודעות"}
  className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
  style={{ flex: 1, minHeight: 0, overflowY: "auto" }}
>
      {notifications.map((n) => (
        <div key={n.id} className="mx-auto bg-surface-container-high border border-outline-variant rounded-full px-4 py-1.5 flex items-center gap-2 text-label-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">notifications_active</span>
          <span>{n.fullName} סיימה אימון{n.workoutTitle ? ` (${n.workoutTitle})` : ""}</span>
          <button type="button" aria-label="סגירת ההתראה" onClick={() => dismissNotification(n.id)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>
      ))}

      {!contact && (
        <p className="m-auto text-center text-on-surface-variant">בחרי שיחה מהרשימה כדי להתחיל.</p>
      )}

      {contact && messages.length === 0 && (
        <p className="m-auto text-center text-on-surface-variant">
          עדיין אין הודעות עם {contact.fullName}. אפשר להתחיל את השיחה.
        </p>
      )}

      {messages.map((m, i) => {
        const mine = m.from === myId;
        const newDay = i === 0 || dayKey(messages[i - 1].createdAt) !== dayKey(m.createdAt);
        const senderName = mine ? "את" : `${contact?.fullName} (${roleLabel(contact?.role)})`;

        return (
          <div key={m.id} className="flex flex-col gap-gutter-sm">
            {newDay && (
              <div className="self-center text-label-sm text-on-surface-variant bg-surface-container-high rounded-full px-3 py-1">
                {formatDay(m.createdAt)}
              </div>
            )}

            <div
              className={
                mine
                  ? "self-end max-w-[85%] md:max-w-md bg-primary-container border border-primary rounded-md p-3 flex flex-col gap-1"
                  : "self-start max-w-[85%] md:max-w-md bg-surface-container-high border border-outline-variant rounded-md p-3 flex flex-col gap-1"
              }
            >
              <span className={`text-label-sm ${mine ? "text-on-primary-container" : "text-primary"}`}>
                {senderName}
              </span>
              <p className="text-body-md text-on-surface whitespace-pre-wrap break-words">{m.text}</p>
              <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">
                {formatTime(m.createdAt)}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}