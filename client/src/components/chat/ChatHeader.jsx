
export default function ChatHeader() {
  return (
        <header className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary-container border border-primary flex items-center justify-center font-headline text-title-md text-primary">מל</div>
            <div>
              <h1 className="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">מאיה לוי — מאמנת כושר אישית</h1>
              <div className="flex items-center gap-1.5 text-label-sm text-success">
                <span data-component-id="badge-dot" data-component-type="badge" data-component-variant="dot" className="inline-block w-2 h-2 rounded-full bg-success" />
                <span data-design-text-token="label-sm">מצב הדגמה — ללא חיבור Socket.io</span>
              </div>
            </div>
          </div>
        </header>
  );
}
