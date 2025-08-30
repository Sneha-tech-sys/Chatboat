import React, { useState, useEffect } from 'react';
import ConversationList from './ConversationList';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { ArrowLeft, MoreVertical, Search } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const ChatLayout: React.FC = () => {
  const [mobileView, setMobileView] = useState<'conversations' | 'chat'>('conversations');
  const { activeConversation, setActiveConversation, initializeChat } = useChat();

  // Safe contact data with fallbacks
  const defaultAvatar = 'https://www.gravatar.com/avatar/default?s=200&d=mp';
  const contact = activeConversation?.contact || {
    avatar: defaultAvatar,
    name: 'Unknown User',
    status: 'offline',
    lastActive: 'recently'
  };

   useEffect(() => {
    initializeChat(); // Make sure this function exists in your ChatContext
  }, []);

  // Auto-switch to chat view when conversation is selected on mobile
  useEffect(() => {
    if (activeConversation && window.innerWidth < 768) {
      setMobileView('chat');
    }
  }, [activeConversation]);

  const handleBackToConversations = () => {
    setMobileView('conversations');
  };

  return (
    <div className="flex flex-col md:grid md:grid-cols-3 h-screen bg-[#101112] dark:bg-gray-900">
      {/* Conversation List - hidden on mobile when in chat view */}
      <div className={`md:col-span-1 md:border-r border-gray-300 dark:border-gray-700 overflow-y-auto h-full ${
        mobileView === 'conversations' ? 'block' : 'hidden md:block'
      } bg-[#101112] bg-[#101112]`}>
        {/* ... header ... */}
        <ConversationList />
      </div>

      {/* Chat Area - hidden on mobile when in conversations view */}
      <div className={`md:col-span-2 flex flex-col h-full ${
        mobileView === 'chat' ? 'flex' : 'hidden md:flex'
      } bg-[#101112] bg-[#101112]`}>
        {activeConversation ? (
          <>
            <div className="sticky top-0 z-10 bg-[#00ffff] dark: bg-[#00ffff]  text-black p-3 flex items-center">
              <button 
                onClick={handleBackToConversations}
                className="md:hidden mr-2 p-1"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center flex-1">
                <img 
                  src={contact.avatar} 
                  alt={contact.name} 
                  className="w-8 h-8 rounded-full mr-3"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = defaultAvatar;
                  }}
                />
                <div>
                  <h2 className="font-medium">{contact.name}</h2>
                  <p className="text-xs opacity-80">
                    {contact.status === 'online' ? 'online' : `last seen ${contact.lastActive}`}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto bg-[#101112] bg-[#101112]">
              <MessageList />
            </div>
            <MessageInput />
          </>
        ) : (
          <div className="hidden md:flex items-center justify-center h-full">
            {/* ... desktop placeholder ... */}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatLayout;