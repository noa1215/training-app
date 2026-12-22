
export default function MessageComposer({ draft, setDraft, sendChatMessage }) {
  return (
        <form className="bg-surface-container border border-outline-variant rounded-md p-3 flex items-center gap-gutter-sm" onSubmit={sendChatMessage}>
          <input id="chat-input" type="text" placeholder="כתבי הודעה למאיה..." className="flex-1 rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant px-3.5 py-2.5 text-body-lg focus:border-primary focus:ring-1 focus:ring-primary" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <button type="submit" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
            <span data-design-text-token="label-lg">שלח</span>
          </button>
        </form>
  );
}
