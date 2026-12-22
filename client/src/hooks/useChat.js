import { useState } from "react";
export default function useChat() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  function sendChatMessage(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setMessages(previous => [...previous, message]);
    setDraft("");
  }

  return { draft, setDraft, messages, sendChatMessage };
}
