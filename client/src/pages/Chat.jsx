import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageComposer from "../components/chat/MessageComposer";
import AppLayout from "../layouts/AppLayout";
import useChat from "../hooks/useChat";

export default function Chat() {
  const chat = useChat();

  return (
    <AppLayout>
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl gap-gutter-md">
        <ChatHeader
          contact={chat.contact}
          contacts={chat.contacts}
          setContact={chat.setContact}
          connected={chat.connected}
        />

        {chat.loading && <p className="text-center text-on-surface-variant">טוענת שיחות...</p>}
        {chat.error && <p className="text-center text-error" role="alert">{chat.error}</p>}
        {!chat.loading && !chat.contact && !chat.error && (
          <p className="text-center text-on-surface-variant">עדיין אין משתמשות להתכתב איתן.</p>
        )}

        <MessageList
          messages={chat.messages}
          myId={chat.myId}
          contact={chat.contact}
          notifications={chat.notifications}
          dismissNotification={chat.dismissNotification}
        />
        <MessageComposer
          draft={chat.draft}
          setDraft={chat.setDraft}
          sendChatMessage={chat.sendChatMessage}
          contact={chat.contact}
          sending={chat.sending}
          connected={chat.connected}
        />
      </main>
    </AppLayout>
  );
}