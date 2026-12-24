import { useState } from "react";
import useMessageNotifications from "../../hooks/useMessageNotifications";
import { getPermission, requestPermission } from "../../services/desktopNotifications";

export default function MessageToasts() {
  const { toasts, dismiss, open } = useMessageNotifications();
  const [permission, setPermission] = useState(getPermission);

  const enable = async () => setPermission(await requestPermission());

  return (
    <div className="fixed top-4 left-4 z-50 flex flex-col gap-2 w-80 max-w-[90vw]" aria-live="polite">
      {permission === "default" && (
        <button
          type="button"
          onClick={enable}
          className="bg-primary text-on-primary rounded-md px-3 py-2 font-label text-label-lg shadow-lg"
        >
          הפעלת התראות בשולחן העבודה
        </button>
      )}

      {permission === "denied" && (
        <p className="bg-surface-container border border-outline-variant rounded-md p-2 text-label-sm text-on-surface-variant">
          ההתראות חסומות בדפדפן. לחיצה על המנעול ליד הכתובת ← התראות ← אפשר.
        </p>
      )}

      {toasts.map((t) => (
        <div key={t.id} className="bg-surface-container border border-primary rounded-md p-3 flex items-start gap-2 shadow-lg">
          <button type="button" className="flex-1 text-right" onClick={() => open(t)}>
            <span className="block font-label text-label-lg text-primary">הודעה חדשה מ{t.fullName}</span>
            <span className="block text-body-md text-on-surface break-words">{t.text}</span>
          </button>
          <button type="button" aria-label="סגירה" className="text-on-surface-variant hover:text-primary" onClick={() => dismiss(t.id)}>
            <span className="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}