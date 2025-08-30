// components/ChatPage.tsx
import { useParams } from "react-router-dom";
import ConversationList from "./ConversationList";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatPage() {
  const { id } = useParams();

  return (
    <div className="h-screen md:grid md:grid-cols-3 flex flex-col">
      {/* sidebar */}
      <aside className="hidden md:block md:col-span-1 border-r dark:border-gray-700 overflow-y-auto">
        <ConversationList />
      </aside>

      {/* chat */}
      <section className="flex flex-col md:col-span-2 flex-1">
        <div className="flex-1 overflow-y-auto">
          <MessageList conversationId={id ?? undefined} />
        </div>
        <MessageInput conversationId={id ?? undefined} />
      </section>
    </div>
  );
}
