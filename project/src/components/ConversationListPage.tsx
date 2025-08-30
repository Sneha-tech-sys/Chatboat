import { useNavigate } from "react-router-dom";
import ConversationList from "./ConversationList";

export default function ConversationListPage() {
  const navigate = useNavigate();

  const handleSelect = (id: string) => navigate(`/chat/${id}`);

  return (
    <div className="h-screen md:grid md:grid-cols-3 flex flex-col">
      {/* mobile + desktop list */}
      <aside className="flex-1 overflow-y-auto md:col-span-1 border-r dark:border-gray-700">
        <ConversationList onSelectConversation={handleSelect} />
      </aside>

      {/* desktop placeholder */}
      <div className="hidden md:flex md:col-span-2 items-center justify-center text-gray-400">
        Select a conversation
      </div>
    </div>
  );
}
