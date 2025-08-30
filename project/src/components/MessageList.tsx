import React, { useEffect, useRef } from 'react';
import { Check, CheckCheck } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { Message } from '../types';

interface MessageItemProps {
  message: Message;
  isCurrentUser: boolean;
  showTime: boolean;
  showAvatar: boolean;
  avatar: string;
}

const MessageItem: React.FC<MessageItemProps> = ({
  message,
  isCurrentUser,
  showTime,
  showAvatar,
  avatar
}) => {
  const renderStatus = () => {
    switch (message.status) {
      case 'sent':
        return <Check className="h-3 w-3 text-gray-400 ml-1" />;
      case 'delivered':
        return <CheckCheck className="h-3 w-3 text-blue-400 ml-1" />;
      case 'read':
        return <CheckCheck className="h-3 w-3 text-blue-400 ml-1" />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-1 px-2`}>
      <div className={`flex max-w-[80%] ${!isCurrentUser && !showAvatar ? 'ml-10' : ''}`}>
        {!isCurrentUser && showAvatar && (
          <div className="flex-shrink-0 self-end mr-1 mb-1">
            <img src={avatar} alt="" className="w-8 h-8 rounded-full" />
          </div>
        )}
        
        <div>
          <div
            className={`px-3 py-2 rounded-lg ${
              isCurrentUser
                ? 'bg-emerald-100 dark:bg-[#00ffff]  text-gray-900 dark:text-black rounded-br-none'
                : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'
            } shadow`}
          >
            <p>{message.text}</p>
          </div>
          
          <div className={`flex items-center mt-1 text-xs text-gray-500 dark:text-gray-400 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
            {showTime && <span>{message.timestamp}</span>}
            {isCurrentUser && renderStatus()}
          </div>
        </div>
      </div>
    </div>
  );
};

const MessageList: React.FC = () => {
  const { activeConversation, contacts, currentUser, isTyping } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const getMessageGroups = () => {
    if (!activeConversation) return [];
    
    return activeConversation.messages.map((message, index, array) => {
      const prevMessage = index > 0 ? array[index - 1] : null;
      const nextMessage = index < array.length - 1 ? array[index + 1] : null;
      
      const showAvatar = !prevMessage || prevMessage.senderId !== message.senderId;
      const showTime = !nextMessage || 
                      nextMessage.senderId !== message.senderId || 
                      nextMessage.timestamp !== message.timestamp;
      
      return {
        message,
        showAvatar,
        showTime
      };
    });
  };
  
  const contact = activeConversation ? 
    contacts.find(contact => contact.id === activeConversation.participantId) : 
    null;
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages, isTyping]);

  if (!activeConversation || !contact) {
    return null; // Handled by ChatLayout
  }

  const messageGroups = getMessageGroups();

  return (
    <div className="flex-1 overflow-y-auto p-2 pt-4">
      {/* Date divider - you can implement actual date grouping */}
      <div className="flex justify-center mb-4">
        <div className="bg-[#101112] dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
          TODAY
        </div>
      </div>

      {messageGroups.map(({ message, showAvatar, showTime }) => (
        <MessageItem
          key={message.id}
          message={message}
          isCurrentUser={message.senderId === currentUser.id}
          showAvatar={showAvatar}
          showTime={showTime}
          avatar={contact.avatar}
        />
      ))}
      
      {isTyping && (
        <div className="flex items-center ml-10 mb-2">
          <div className="bg-[#101112] dark:bg-gray-700 px-3 py-2 rounded-lg rounded-bl-none shadow">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;