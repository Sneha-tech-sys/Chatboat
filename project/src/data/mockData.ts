import { User, Conversation, Message } from '../types';

// Mock Users
export const currentUser: User = {
  id: 'user-1',
  name: 'John Doe',
  avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  status: 'online',
};

export const contacts: User[] = [
  {
    id: 'user-2',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'online',
    lastActive: 'Just now'
  },
  {
    id: 'user-3',
    name: 'Mike Wilson',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'offline',
    lastActive: '2 hours ago'
  },
  {
    id: 'user-4',
    name: 'Emily Davis',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'away',
    lastActive: '15 minutes ago'
  },
  {
    id: 'user-5',
    name: 'Alex Thompson',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'online',
    lastActive: 'Just now'
  },
  {
    id: 'user-6',
    name: 'Jessica Martinez',
    avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'offline',
    lastActive: '1 day ago'
  }
];

// Generate a random message
const createMessage = (id: string, senderId: string, text: string, timestamp: string, status: 'sent' | 'delivered' | 'read' = 'read'): Message => ({
  id,
  senderId,
  text,
  timestamp,
  status,
});

// Mock Conversations
export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    participantId: 'user-2',
    unreadCount: 2,
    lastMessageTime: '10:32 AM',
    messages: [
      createMessage('msg-1', 'user-2', 'Hey there! How are you doing today?', '10:15 AM'),
      createMessage('msg-2', 'user-1', 'I\'m good, thanks! Just working on a new project.', '10:17 AM'),
      createMessage('msg-3', 'user-2', 'That sounds interesting! What kind of project?', '10:20 AM'),
      createMessage('msg-4', 'user-1', 'It\'s a new chat application. I\'m using React and Tailwind CSS.', '10:25 AM'),
      createMessage('msg-5', 'user-2', 'Wow, that sounds cool! Can I see it when it\'s done?', '10:28 AM'),
      createMessage('msg-6', 'user-1', 'Sure! I\'ll share it with you as soon as it\'s ready.', '10:30 AM'),
      createMessage('msg-7', 'user-2', 'Great! Looking forward to it. By the way, are you free this weekend?', '10:32 AM', 'delivered'),
    ]
  },
  {
    id: 'conv-2',
    participantId: 'user-3',
    unreadCount: 0,
    lastMessageTime: 'Yesterday',
    messages: [
      createMessage('msg-8', 'user-3', 'Hello! Did you get my email?', 'Yesterday, 2:15 PM'),
      createMessage('msg-9', 'user-1', 'Yes, I did. I\'ll respond to it soon.', 'Yesterday, 2:30 PM'),
      createMessage('msg-10', 'user-3', 'Thanks, I appreciate it.', 'Yesterday, 2:32 PM'),
    ]
  },
  {
    id: 'conv-3',
    participantId: 'user-4',
    unreadCount: 1,
    lastMessageTime: '3:45 PM',
    messages: [
      createMessage('msg-11', 'user-4', 'Are we still meeting tomorrow?', '3:40 PM'),
      createMessage('msg-12', 'user-1', 'Yes, 2 PM at the coffee shop.', '3:42 PM'),
      createMessage('msg-13', 'user-4', 'Perfect! See you then.', '3:45 PM', 'delivered'),
    ]
  },
  {
    id: 'conv-4',
    participantId: 'user-5',
    unreadCount: 0,
    lastMessageTime: 'Monday',
    messages: [
      createMessage('msg-14', 'user-5', 'Hey, I found this article you might like.', 'Monday, 11:15 AM'),
      createMessage('msg-15', 'user-1', 'Thanks for sharing! I\'ll check it out.', 'Monday, 11:45 AM'),
    ]
  },
  {
    id: 'conv-5',
    participantId: 'user-6',
    unreadCount: 0,
    lastMessageTime: 'Last week',
    messages: [
      createMessage('msg-16', 'user-6', 'Do you have time for a quick call tomorrow?', 'Last week'),
      createMessage('msg-17', 'user-1', 'Sure, I\'m free after 3 PM.', 'Last week'),
      createMessage('msg-18', 'user-6', 'Great, I\'ll call you at 3:30 PM.', 'Last week'),
    ]
  }
];