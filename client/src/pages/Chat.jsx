import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageComposer from "../components/chat/MessageComposer";
import AppLayout from "../layouts/AppLayout";
import useChat from "../hooks/useChat";
import LoadingState from "../components/LoadingState";
export default function Chat() {
  const chat = useChat();

  return (
    <AppLayout>
      <main
        className="flex-1 w-full max-w-4xl mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-md"
        style={{ minWidth: 0 }}
      >
        <ChatHeader
          contact={chat.contact}
          contacts={chat.contacts}
          setContact={chat.setContact}
          connected={chat.connected}
        />

        {chat.loading && <LoadingState text="טוענים את השיחות..." />}
        {chat.error && (
          <p className="text-center text-error" role="alert">
            {chat.error}
          </p>
        )}

        {/* הגובה קבוע, וההודעות גוללות בתוכו ולא בעמוד */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            height: "58vh",
            minHeight: 360,
          }}
        >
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
        </div>
      </main>
    </AppLayout>
  );
}
