// src/context/ChatContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Conversation, Message } from '../types';
import { mockConversations, contacts, currentUser } from '../data/mockData';


interface ChatContextType {
  currentUser: User;
  contacts: User[];
  conversations: Conversation[];
  activeConversation: Conversation | null;
  setActiveConversation: (conversation: Conversation) => void;
  sendMessage: (text: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  isTyping: boolean;
  initializeChat: () => void;
  loading: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversationState] = useState<Conversation | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  
  const initializeChat = () => {
    // Simulate loading data from an API
    setLoading(true);
    setTimeout(() => {
      setConversations(mockConversations);
      setLoading(false);
    }, 1000);
  };

  const setActiveConversation = (conversation: Conversation) => {
    // Find or create contact data
    const contact = contacts.find(c => c.id === conversation.participantId) || {
      id: conversation.participantId,
      name: 'Unknown User',
      avatar: 'https://www.gravatar.com/avatar/default?s=200&d=mp',
      status: 'offline',
      lastActive: 'recently'
    };

    // Mark messages as read
    const updatedConversations = conversations.map(conv => {
      if (conv.id === conversation.id) {
        return {
          ...conv,
          contact, // Include contact data
          unreadCount: 0,
          messages: conv.messages.map(msg => ({
            ...msg,
            status: msg.senderId !== currentUser.id ? msg.status : 'read' as const
          }))
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setActiveConversationState({
      ...conversation,
      contact // Ensure contact is included
    });
  };

  const sendMessage = (text: string) => {
    if (!activeConversation || !text.trim()) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'delivered'
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === activeConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessageTime: newMessage.timestamp
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setActiveConversationState(
      updatedConversations.find(conv => conv.id === activeConversation.id) || null
    );

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      const participant = contacts.find(user => user.id === activeConversation.participantId);
      if (!participant) return;
      
      const responseMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        senderId: participant.id,
        text: "Thanks for your message!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent'
      };
      
      const updatedWithResponse = conversations.map(conv => {
        if (conv.id === activeConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage, responseMessage],
            lastMessageTime: responseMessage.timestamp,
            unreadCount: 1
          };
        }
        return conv;
      });
      
      setConversations(updatedWithResponse);
      setActiveConversationState(
        updatedWithResponse.find(conv => conv.id === activeConversation.id) || null
      );
    }, 2000);
  };

  return (
    <ChatContext.Provider
      value={{
        currentUser,
        contacts,
        conversations,
        activeConversation,
        setActiveConversation,
        sendMessage,
        searchTerm,
        setSearchTerm,
        isTyping,
        initializeChat,
        loading
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};