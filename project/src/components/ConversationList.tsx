import React from 'react';
import { Search } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { User, Conversation } from '../types';

interface ConversationItemProps {
  conversation: Conversation;
  contact: User;
  isActive: boolean;
  onClick: () => void;
}

const ConversationItem: React.FC<ConversationItemProps> = ({ 
  conversation, 
  contact, 
  isActive, 
  onClick 
}) => {
  const { messages, unreadCount, lastMessageTime } = conversation;
  const lastMessage = messages[messages.length - 1];
  
  return (
    <div 
      className={`flex items-center p-3 cursor-pointer transition-colors duration-200  border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 relative ${
        isActive ? 'bg-[#101112] dark:bg-gray-600' : ''
      }`}
      onClick={onClick}
    >
      <div className="relative">
        <img 
          src={contact.avatar} 
          alt={contact.name} 
          className="w-12 h-12 rounded-full object-cover"
        />
        {contact.status === 'online' && (
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#00ffff]   border-2 border-white"></span>
        )}
      </div>
      
      <div className="ml-3 flex-1 overflow-hidden ">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-gray-900 dark:text-white truncate">{contact.name}</h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">{lastMessageTime}</span>
        </div>
        
        <div className="flex justify-between items-center mt-1">
          <p className="text-sm text-gray-600 dark:text-gray-300 truncate ">
            {lastMessage.senderId === contact.id ? lastMessage.text : `You: ${lastMessage.text}`}
          </p>
         
          {unreadCount > 0 && (
            <span className=" bg-[#00ffff]  text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const ConversationList: React.FC = () => {
  const { 
    conversations, 
    contacts, 
    activeConversation, 
    setActiveConversation,
    searchTerm,
    setSearchTerm
  } = useChat();

  const getContactFromConversation = (conversation: Conversation): User => {
    const contact = contacts.find(c => c.id === conversation.participantId);
    if (!contact) {
      console.warn(`Contact not found for participant: ${conversation.participantId}`);
      return {
        id: conversation.participantId,
        name: 'Unknown User',
        avatar: 'https://www.gravatar.com/avatar/default?s=200&d=mp',
        status: 'offline',
        lastActive: 'recently'
      };
    }
    return contact;
  };

  const filteredConversations = conversations.filter(conversation => {
    const contact = getContactFromConversation(conversation);
    const lastMessage = conversation.messages[conversation.messages.length - 1];
    
    return (
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lastMessage.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="flex flex-col h-full bg-[#101112] border-r border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold  text-gray-800 dark:text-white mb-4">Messages</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-400 h-5 w-5" />
        </div>
      </div>
      
      <div className="overflow-y-auto flex-1">
        {filteredConversations.map(conversation => {
          const contact = getContactFromConversation(conversation);
          return (
            <ConversationItem 
              key={conversation.id}
              conversation={conversation}
              contact={contact}
              isActive={activeConversation?.id === conversation.id}
              onClick={() => {
                setActiveConversation({
                  ...conversation,
                  contact // Ensure contact is passed
                });
              }}
            />
          );
        })}
        
        {filteredConversations.length === 0 && (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No conversations found
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationList;