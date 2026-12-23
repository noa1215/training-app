const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function ChatHeader({
  contact,
  contacts,
  setContact,
  connected,
}) {
  return (
    <header className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-primary-container border border-primary flex items-center justify-center font-headline text-title-md text-primary">
          {contact ? initials(contact.fullName) : "?"}
        </div>
        <div>
          <h1 className="font-headline text-headline-sm text-on-surface">
            {contact ? contact.fullName : "אין עם מי לשוחח"}
          </h1>
          <div
            className={`flex items-center gap-1.5 text-label-sm ${connected ? "text-success" : "text-error"}`}
          >
            <span
              className={`inline-block w-2 h-2 rounded-full ${connected ? "bg-success" : "bg-error"}`}
            />
            <span>{connected ? "מחובר" : "לא מחובר, מנסה להתחבר מחדש..."}</span>
          </div>
        </div>
      </div>

      {contacts.length > 1 && (
        <select
          aria-label="בחירת שיחה"
          className="rounded bg-surface-container-high border border-outline-variant text-on-surface px-3 py-2 text-body-md"
          value={contact?._id || ""}
          onChange={(e) =>
            setContact(contacts.find((c) => c._id === e.target.value))
          }
        >
          {contacts.map((c) => (
            <option key={c._id} value={c._id}>
              {c.fullName} ({c.email})
              {c.unreadCount ? ` · ${c.unreadCount} חדשות` : ""}
            </option>
          ))}
        </select>
      )}
    </header>
  );
}
