const roleLabel = (role) => (role === "trainer" ? "מאמנת" : "מתאמנת");

const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

const readMe = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export default function ChatHeader({ contact, contacts, setContact, connected }) {
  const me = readMe();

  return (
    <header className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-12 h-12 shrink-0 rounded-full bg-primary-container border border-primary flex items-center justify-center font-headline text-title-md text-primary"
            aria-hidden="true"
          >
            {contact ? initials(contact.fullName) : "?"}
          </div>
          <div className="min-w-0">
            <span className="block text-label-sm text-on-surface-variant">את מדברת עם:</span>
            <h1 className="font-headline text-headline-sm text-on-surface">
              {contact ? contact.fullName : "לא נבחרה שיחה"}
            </h1>
            {contact && (
              <span className="block text-label-sm text-on-surface-variant" dir="ltr">
                {roleLabel(contact.role)} · {contact.email}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start gap-1">
          {me && (
            <span className="text-label-sm text-on-surface-variant">
              את מחוברת בתור: <strong className="text-primary">{me.fullName}</strong> ({roleLabel(me.role)})
            </span>
          )}
          <span
            role="status"
            className={`flex items-center gap-1.5 text-label-sm ${connected ? "text-success" : "text-error"}`}
          >
            <span
              className={`inline-block w-2 h-2 rounded-full ${connected ? "bg-success" : "bg-error"}`}
              aria-hidden="true"
            />
            {connected ? "מחובר" : "לא מחובר, מנסה להתחבר מחדש..."}
          </span>
        </div>
      </div>

      {/* בחירת שיחה: תפריט נפתח */}
      <div className="flex flex-col gap-1">
        <label htmlFor="chat-contact-select" className="font-label text-label-sm text-on-surface-variant">
          בחירת שיחה
        </label>
        <select
          id="chat-contact-select"
          disabled={contacts.length === 0}
          value={contact?._id || ""}
          onChange={(e) => {
            const next = contacts.find((c) => c._id === e.target.value);
            if (next) setContact(next);
          }}
          className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface px-3 py-2.5 text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {contacts.length === 0 && <option value="">אין אנשי קשר</option>}
          {contacts.map((c) => (
            <option key={c._id} value={c._id}>
              {c.fullName} · {roleLabel(c.role)} · {c.email}
              {c.unreadCount ? ` · ${c.unreadCount} הודעות חדשות` : ""}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}