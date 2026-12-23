
export default function MessageList({ messages }) {
  return (
        <section id="chat-messages" className="flex-1 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md min-h-[420px]">
          <div className="mx-auto bg-surface-container-high border border-outline-variant rounded-full px-4 py-1.5 flex items-center gap-2 text-label-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">notifications_active</span>
            <span data-design-text-token="label-sm">התראה אוטומטית: המתאמנת סיימה את אימון A ב-45 דקות</span>
          </div>
          <div className="self-start max-w-md bg-surface-container-high border border-outline-variant rounded-md p-3.5 flex flex-col gap-1">
            <span className="text-label-sm text-primary" data-design-text-token="label-sm">מאיה לוי</span>
            <p className="text-body-md text-on-surface text-balance" data-design-text-token="body-md">היי נועה! ראיתי שסיימת את אימון A ב-45 דקות. איך הרגשת בלחיצת החזה עם 35 ק"ג?</p>
            <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">10:14</span>
          </div>
          <div className="self-end max-w-md bg-primary-container border border-primary rounded-md p-3.5 flex flex-col gap-1">
            <span className="text-label-sm text-on-primary-container" data-design-text-token="label-sm">את (נועה כהן)</span>
            <p className="text-body-md text-on-surface" data-design-text-token="body-md">היה מאתגר בסט השלישי אבל הצלחתי להשלים 10 חזרות נקיות!</p>
            <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">10:16</span>
          </div>
          <div className="self-start max-w-md bg-surface-container-high border border-outline-variant rounded-md p-3.5 flex flex-col gap-1">
            <span className="text-label-sm text-primary" data-design-text-token="label-sm">מאיה לוי</span>
            <p className="text-body-md text-on-surface" data-design-text-token="body-md">אלופה! עדכנתי לך את המשקל המומלץ ל-37.5 ק"ג לאימון הבא. בהצלחה מחר באימון B.</p>
            <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">10:18</span>
          </div>
          {messages.map((message, index) => (
  <div key={index} className="self-end max-w-md bg-primary-container border border-primary rounded-md p-3.5 flex flex-col gap-1">
    <span className="text-label-sm text-on-primary-container">את (נועה כהן)</span>
    <p className="text-body-md text-on-surface">{message}</p>
    <span className="font-mono text-label-sm text-on-surface-variant self-end tabular-nums" dir="ltr">עכשיו</span>
  </div>
))}
        </section>
  );
}
