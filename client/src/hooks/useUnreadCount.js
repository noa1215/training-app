import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getContacts } from "../api/chat";
import { connectSocket, onMessageNotification } from "../socket";

export default function useUnreadCount() {
  const { pathname, search } = useLocation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = () =>
      getContacts()
        .then((res) => {
          if (cancelled) return;
          setCount(res.data.contacts.reduce((sum, c) => sum + (c.unreadCount || 0), 0));
        })
        .catch(() => {});

    // השהיה קצרה: כשפותחים שיחה, השרת מסמן "נקראו" רגע אחרי
    const timer = setTimeout(load, 400);

    connectSocket();
    const off = onMessageNotification(() => setTimeout(load, 400));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      off();
    };
  }, [pathname, search]);

  return count;
}