// src/components/OnboardingSlider.tsx
import React from 'react';
import { ChevronRight } from 'lucide-react';
import robotGif from '../../public/images/robot.gif';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { useNavigate } from 'react-router-dom';

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  image: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Welcome to Mumblechat',
    description: 'Connect with friends and colleagues in real-time with our secure messaging platform.',
    image: robotGif, // Use the imported image directly
  },
  {
    id: 2,
    title: 'Private & Secure',
    description: 'All your messages are end-to-end encrypted for maximum privacy and security.',
    image: robotGif, // Use the imported image directly
  },
  {
    id: 3,
    title: 'Ready to Start?',
    description: 'Join thousands of users who are already enjoying seamless communication.',
    image: robotGif, // Use the imported image directly
  },
  
];




const OnboardingSlider = () => {

  const navigate = useNavigate();

  const { open } = useAppKit(); 
  const { address, isConnected } = useAppKitAccount() // AppKit hook to get the address and check if the user is connected


  const ConnectWallet = async() => {
    if(!isConnected&&!address){
      await open()
    }
    else {
      navigate("/chat")
    }
    
}
  
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      ConnectWallet();
    }
  };

  return (
  <div className="relative h-screen w-full bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
  <div className="absolute inset-0 flex items-center justify-center p-6">
    <div className="max-w-md w-full flex flex-col items-center">
          <img 
            src={slides[currentSlide].image} 
            alt={slides[currentSlide].title}
            className="w-64 h-64 mb-8 object-contain"
            onError={(e) => {
              // Fallback if image fails to load
              (e.target as HTMLImageElement).src = 'https://placehold.co/256x256';
            }}
          />
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-[#00ffff] mb-4">
            {slides[currentSlide].title}
          </h2>
          <p className="text-lg text-center text-gray-600 dark:text-gray-300 mb-8">
            {slides[currentSlide].description}
          </p>
          
          <div className="flex mb-8">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${currentSlide === index ? 'bg-[#00ffff]' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          
          <button
            onClick={nextSlide}
            className="flex items-center justify-center px-6 py-3 bg-[#00ffff] hover:bg-[#00ffff] text-black rounded-full font-medium transition-colors"
          >
            {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
            {currentSlide < slides.length - 1 && <ChevronRight className="ml-1" size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingSlider;