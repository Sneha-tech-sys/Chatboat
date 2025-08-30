import React, { useState } from 'react';
import { Send, Smile, Paperclip, Mic } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const MessageInput: React.FC = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, activeConversation } = useChat();
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && activeConversation) {
      sendMessage(message);
      setMessage('');
    }
  };
  
  if (!activeConversation) return null;
  
  return (
    <form 
      onSubmit={handleSendMessage}
      className="bg-[#101112] bg-[#101112] p-2"
    >
      <div className="flex items-center bg-white dark:bg-gray-700 rounded-full px-3 py-2">
        <button
          type="button"
          className="text-gray-500 dark:text-gray-400 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
        >
          <Smile className="h-5 w-5" />
        </button>
        
        <button
          type="button"
          className="text-gray-500 dark:text-gray-400 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 ml-1"
        >
          <Paperclip className="h-5 w-5" />
        </button>
        
        <input
          type="text"
          placeholder="Type a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 border-0 focus:ring-0 focus:outline-none bg-transparent p-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
        />
        
        {message.trim() ? (
          <button
            type="submit"
            className="p-1 rounded-full bg-[#00ffff]  text-white hover:bg-[#00ffff]  transition-colors duration-200"
          >
            <Send className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            <Mic className="h-5 w-5" />
          </button>
        )}
      </div>
    </form>
  );
};

export default MessageInput;