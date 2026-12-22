import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageComposer from "../components/chat/MessageComposer";
import AppLayout from "../layouts/AppLayout";
import useChat from "../hooks/useChat";

export default function Chat() {
  const { draft, setDraft, messages, sendChatMessage } = useChat();
  return (
    <AppLayout>
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl gap-gutter-md">
        <ChatHeader />
        <MessageList messages={messages} />
        <MessageComposer draft={draft} setDraft={setDraft} sendChatMessage={sendChatMessage} />
      </main>
    </AppLayout>
  );
}
