import { useEffect, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "react-router-dom";
import { getContacts, getConversation } from "../api/chat";
import {
  connectSocket,
  getSocket,
  joinChat,
  leaveChat,
  sendMessage,
  markChatRead,
  onReceiveMessage,
  onMessageNotification,
  onWorkoutFinished,
} from "../socket";

const readMyId = () => {
  try {
    return JSON.parse(localStorage.getItem("user"))?.id || null;
  } catch {
    return null;
  }
};

const fromHistory = (m) => ({
  id: m._id,
  from: String(m.senderId),
  text: m.message,
  createdAt: m.createdAt,
});

const addUnique = (list, msg) =>
  list.some((m) => m.id === msg.id) ? list : [...list, msg];

const subscribeConnection = (callback) => {
  const socket = connectSocket();
  socket.on("connect", callback);
  socket.on("disconnect", callback);
  return () => {
    socket.off("connect", callback);
    socket.off("disconnect", callback);
  };
};

const getConnected = () => getSocket()?.connected ?? false;

export default function useChat() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get("with");

  const [myId] = useState(readMyId);
  const [contacts, setContacts] = useState([]);
  const [thread, setThread] = useState({ id: null, list: [] });
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);

  const connected = useSyncExternalStore(subscribeConnection, getConnected);

  const contact = contacts.find((c) => c._id === activeId) || null;
  const contactId = contact?._id;

  // ההודעות שייכות לשיחה אחת. כשעוברים שיחה, הרשימה הישנה לא מוצגת
  const messages = thread.id === contactId ? thread.list : [];
  const updateThread = (id, fn) =>
    setThread((prev) => ({ id, list: fn(prev.id === id ? prev.list : []) }));

  // 1. התראות סיום אימון
  useEffect(() => {
    connectSocket();
    return onWorkoutFinished((n) =>
      setNotifications((prev) =>
        [{ ...n, id: `${n.traineeId}-${n.finishedAt}` }, ...prev].slice(0, 5)
      )
    );
  }, []);

  // 2. טעינת אנשי קשר (ממוינים: השיחה האחרונה ראשונה)
  useEffect(() => {
    let cancelled = false;
    getContacts()
      .then((res) => !cancelled && setContacts(res.data.contacts))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // 3. אם לא נבחרה שיחה, נפתחת אוטומטית האחרונה
  useEffect(() => {
    if (!activeId && contacts.length) {
      setSearchParams({ with: contacts[0]._id }, { replace: true });
    }
  }, [activeId, contacts, setSearchParams]);

  // 4. בכל החלפת שיחה: היסטוריה, הצטרפות לחדר, והאזנה להודעות חדשות
  useEffect(() => {
    if (!contactId) return;
    let cancelled = false;
    const socket = getSocket();

    getConversation(contactId)
      .then((res) => {
        if (cancelled) return;
        const history = res.data.messages.map(fromHistory);
        updateThread(contactId, (prev) =>
          history
            .reduce(addUnique, prev)
            .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        );
        setError("");
        // השרת סימן את ההודעות כנקראו, מאפסים את המונה
        setContacts((prev) =>
          prev.map((c) => (c._id === contactId ? { ...c, unreadCount: 0 } : c))
        );
      })
      .catch((err) => !cancelled && setError(err.message));

    // כשחיבור נופל ועולה מחדש, השרת שוכח את החדרים, אז מצטרפים שוב
    const join = () =>
      joinChat(contactId).catch((err) => !cancelled && setError(err.message));
    if (socket.connected) join();
    socket.on("connect", join);

    const offMessage = onReceiveMessage((m) => {
      if (m.from !== contactId && m.from !== myId) return;
      updateThread(contactId, (prev) => addUnique(prev, m));
    });

    return () => {
      cancelled = true;
      socket.off("connect", join);
      offMessage();
      leaveChat(contactId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactId, myId]);

  // 5. הודעה חדשה משיחה אחרת: מונה בתפריט. משיחה פתוחה: סימון כנקראה
  useEffect(() => {
    return onMessageNotification((m) => {
      if (m.from === contactId) {
        markChatRead(m.from);
        return;
      }
      setContacts((prev) =>
        prev.map((c) =>
          c._id === m.from
            ? { ...c, unreadCount: (c.unreadCount || 0) + 1, lastMessageAt: m.createdAt }
            : c
        )
      );
    });
  }, [contactId]);

  function selectContact(next) {
    setSearchParams({ with: next._id }, { replace: true });
  }

  async function sendChatMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !contact || sending) return;

    setSending(true);
    setError("");
    try {
      // ההודעה חוזרת אלינו דרך receive_message, ולכן לא מוסיפים אותה ידנית
      await sendMessage(contact._id, text);
      setDraft("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  function dismissNotification(id) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  return {
    myId, contacts, contact, setContact: selectContact,
    messages, draft, setDraft, sendChatMessage,
    connected, loading, sending, error,
    notifications, dismissNotification,
  };
}