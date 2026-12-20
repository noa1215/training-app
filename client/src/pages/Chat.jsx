// import { Link } from "react-router-dom";
import {  useState} from "react";
// import {
//   connectSocket,
//   joinChat,
//   leaveChat,
//   sendMessage,
//   onReceiveMessage,
// } from "../socket";
import Sidebar from "../components/Sidebar";

export default function Chat() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  function sendChatMessage(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setMessages(previous => [...previous, message]);
    setDraft("");
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl gap-gutter-md">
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
        <form className="bg-surface-container border border-outline-variant rounded-md p-3 flex items-center gap-gutter-sm" onSubmit={sendChatMessage}>
          <input id="chat-input" type="text" placeholder="כתבי הודעה למאיה..." className="flex-1 rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant px-3.5 py-2.5 text-body-lg focus:border-primary focus:ring-1 focus:ring-primary" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <button type="submit" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
            <span data-design-text-token="label-lg">שלח</span>
          </button>
        </form>
      </main>
    </div>
  );
}
