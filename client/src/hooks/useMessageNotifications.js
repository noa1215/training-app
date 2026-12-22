import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connectSocket, onMessageNotification } from "../socket";

export default function useMessageNotifications() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    connectSocket();

    // השיחה שפתוחה כרגע במסך הצ'אט: לא מציגים עליה התראה
    const openId = pathname === "/chat" ? new URLSearchParams(search).get("with") : null;

    return onMessageNotification((m) => {
      if (m.from === openId) return;
      setToasts((prev) => [m, ...prev.filter((t) => t.id !== m.id)].slice(0, 3));
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== m.id)), 6000);
    });
  }, [pathname, search]);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const open = (toast) => {
    dismiss(toast.id);
    navigate(`/chat?with=${toast.from}`);
  };

  return { toasts, dismiss, open };
}