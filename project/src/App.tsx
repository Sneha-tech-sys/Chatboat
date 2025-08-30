// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import OnboardingSlider from './components/OnboardingSlider';
import ChatLayout from './components/ChatLayout';
import { ChatProvider } from './context/ChatContext';
//start from wagmi 
import { createAppKit } from '@reown/appkit/react';  
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { projectId, metadata, networks, wagmiAdapter } from '../config';
//end from wagmi 



const App: React.FC = () => {
  const queryClient = new QueryClient();

  const generalConfig = {
    projectId,
    networks,
    metadata,
    themeMode: 'light' as const,
    themeVariables: {
      '--w3m-accent': '#000000',
    }
  };

  // Create modal
  createAppKit({
    adapters: [wagmiAdapter],
    ...generalConfig,
    features: {
      analytics: true
    }
  });

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <Router>
          <ChatProvider>
            <Routes>
              <Route path="/" element={<OnboardingSlider />} />
              <Route path="/chat" element={<ChatLayout />} />
            </Routes>
          </ChatProvider>
        </Router>
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default App;