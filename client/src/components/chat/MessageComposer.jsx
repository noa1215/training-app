export default function MessageComposer({ draft, setDraft, sendChatMessage, contact, sending, connected }) {
  const disabled = !contact || !connected || sending || !draft.trim();

  return (
    <form
      className="bg-surface-container border border-outline-variant rounded-md p-3 flex items-center gap-gutter-sm"
      onSubmit={sendChatMessage}
    >
      <input
        type="text"
        maxLength={1000}
        disabled={!contact}
        placeholder={contact ? `כתבי הודעה ל${contact.fullName}...` : "אין שיחה פעילה"}
        className="flex-1 rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant px-3.5 py-2.5 text-body-lg focus:border-primary focus:ring-1 focus:ring-primary"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <button
        type="submit"
        disabled={disabled}
        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change disabled:opacity-50"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
        <span>{sending ? "שולחת..." : "שלח"}</span>
      </button>
    </form>
  );
}