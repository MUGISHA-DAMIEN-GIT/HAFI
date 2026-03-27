// src/context/AIChatContext.jsx
import React, { createContext, useContext, useState, useCallback } from 'react';
import aiChatService from '../services/aiChat';

const AIChatContext = createContext();

export const useAIChat = () => {
  const context = useContext(AIChatContext);
  if (!context) {
    throw new Error('useAIChat must be used within AIChatProvider');
  }
  return context;
};

export const AIChatProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const startNewConversation = useCallback(() => {
    const newConversation = {
      id: Date.now(),
      messages: [],
      createdAt: new Date().toISOString(),
      title: 'New Conversation'
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversation(newConversation);
    aiChatService.clearHistory();
    return newConversation;
  }, []);

  const sendMessage = useCallback(async (message, options = {}) => {
    if (!currentConversation) {
      startNewConversation();
    }

    const response = await aiChatService.sendMessage(message, options);

    // Update conversation with new messages
    setCurrentConversation(prev => ({
      ...prev,
      messages: [
        ...(prev?.messages || []),
        { role: 'user', content: message, timestamp: new Date().toISOString() },
        { role: 'assistant', ...response, timestamp: new Date().toISOString() }
      ],
      updatedAt: new Date().toISOString()
    }));

    return response;
  }, [currentConversation, startNewConversation]);

  const getContextAwareSuggestions = useCallback((page, userData) => {
    const suggestions = [];

    // Page-based suggestions
    switch(page) {
      case '/':
        suggestions.push(
          "Show me popular services",
          "Find top-rated providers",
          "How does Hafi work?"
        );
        break;
      case '/providers':
        suggestions.push(
          "Filter by rating",
          "Show verified only",
          "Compare prices"
        );
        break;
      case '/dashboard':
        if (userData?.role === 'provider') {
          suggestions.push(
            "View my earnings",
            "Manage bookings",
            "Update availability"
          );
        } else {
          suggestions.push(
            "View my bookings",
            "Find new providers",
            "Check notifications"
          );
        }
        break;
    }

    // User role-based suggestions
    if (userData?.role === 'provider') {
      suggestions.push(
        "How to get more bookings?",
        "Update my profile",
        "Verify my account"
      );
    } else {
      suggestions.push(
        "Book a service",
        "Contact support",
        "FAQs"
      );
    }

    return suggestions;
  }, []);

  const value = {
    conversations,
    currentConversation,
    unreadCount,
    startNewConversation,
    sendMessage,
    getContextAwareSuggestions,
    setUnreadCount
  };

  return (
    <AIChatContext.Provider value={value}>
      {children}
    </AIChatContext.Provider>
  );
};