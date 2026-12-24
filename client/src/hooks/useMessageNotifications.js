import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connectSocket, onMessageNotification } from "../socket";
import { showDesktopNotification } from "../services/desktopNotifications";

export default function useMessageNotifications() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    connectSocket();

    // השיחה שפתוחה כרגע במסך הצ'אט
    const openId =
      pathname === "/chat" ? new URLSearchParams(search).get("with") : null;

    return onMessageNotification((m) => {
      const focused =
        document.visibilityState === "visible" && document.hasFocus();
      // console.log(
      //   `hook got notification from ${m.fullName} | focused=${focused} | openId=${openId} | from=${m.from} | permission=${Notification.permission}`,
      // );

      // מסתכלת על השיחה הזו ממש: אין צורך בהתראה
      if (focused && m.from === openId) return;

      if (focused) {
        // בתוך האתר
        setToasts((prev) =>
          [m, ...prev.filter((t) => t.id !== m.id)].slice(0, 3),
        );
        setTimeout(
          () => setToasts((prev) => prev.filter((t) => t.id !== m.id)),
          6000,
        );
      } else {
        // התראה של מערכת ההפעלה
        showDesktopNotification({
          title: `הודעה חדשה מ${m.fullName}`,
          body: m.text,
          tag: `chat-${m.from}`,
          onClick: () => navigate(`/chat?with=${m.from}`),
        });
      }
    });
  }, [pathname, search, navigate]);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const open = (toast) => {
    dismiss(toast.id);
    navigate(`/chat?with=${toast.from}`);
  };

  return { toasts, dismiss, open };
}
