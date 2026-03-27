import React, { useState } from 'react';
import { FaComment } from 'react-icons/fa';
import ChatWindow from './ChatWindow';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const ChatButton = ({ providerId, providerName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleClick = () => {
    if (!isAuthenticated) {
      toast.error('Please login to chat with providers');
      return;
    }
    setIsOpen(true);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="fixed bottom-4 left-4 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-all hover:scale-110 z-40"
      >
        <FaComment size={24} />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          1
        </span>
      </button>
      
      {isOpen && (
        <ChatWindow
          recipientId={providerId}
          recipientName={providerName}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default ChatButton;