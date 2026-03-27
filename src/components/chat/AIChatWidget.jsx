// src/components/chat/AIChatWidget.jsx
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { 
  FaRobot, FaTimes, FaPaperPlane, FaLanguage, 
  FaMicrophone, FaStop, FaSpinner, FaTrash,
  FaCompress, FaExpand
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';
import aiChatService from '../../services/aiChat';
import languageService from '../../services/languageService';
import toast from 'react-hot-toast';
import OptimizedImage from '../ui/OptimizedImage';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const { user } = useAuth();
  const location = useLocation();

  // Memoized suggestions
  const memoizedSuggestions = useMemo(() => {
    return suggestions.length > 0 ? suggestions : languageService.getQuickReplies(selectedLanguage);
  }, [suggestions, selectedLanguage]);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Initialize chat
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const hour = new Date().getHours();
      let greeting = languageService.translateResponse('greeting', selectedLanguage);
      
      const welcomeMessage = {
        id: Date.now(),
        role: 'assistant',
        content: greeting,
        timestamp: new Date().toISOString(),
        suggestions: languageService.getQuickReplies(selectedLanguage)
      };
      setMessages([welcomeMessage]);
      setSuggestions(welcomeMessage.suggestions);
    }
  }, [isOpen, selectedLanguage]);

  // Set AI context
  useEffect(() => {
    if (isOpen) {
      aiChatService.setContext('currentPage', location.pathname);
      aiChatService.setContext('userRole', user?.role);
    }
  }, [location.pathname, user?.role, isOpen]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      recognitionRef.current = new window.webkitSpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      
      const langMap = {
        en: 'en-US',
        fr: 'fr-FR',
        rw: 'rw-RW',
        sw: 'sw-TZ'
      };
      recognitionRef.current.lang = langMap[selectedLanguage] || 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        
        if (event.results[0].isFinal) {
          setIsListening(false);
          setTimeout(() => handleSendMessage(), 100);
        }
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        toast.error(languageService.translateResponse('try_again', selectedLanguage));
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [selectedLanguage]);

  const handleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setIsTyping(true);

    try {
      const response = await aiChatService.sendMessage(input, {
        userId: user?.id,
        page: location.pathname,
        language: selectedLanguage
      });

      setIsTyping(false);

      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.message,
        suggestions: response.suggestions,
        language: response.language,
        type: response.type,
        providers: response.providers,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
      setSuggestions(response.suggestions || []);
      
      // Prefetch next responses
      if (response.suggestions?.length > 0) {
        response.suggestions.slice(0, 2).forEach(suggestion => {
          aiChatService.prefetchResponse(suggestion, selectedLanguage);
        });
      }

    } catch (error) {
      setIsTyping(false);
      toast.error(languageService.translateResponse('try_again', selectedLanguage));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const changeLanguage = (langCode) => {
    setSelectedLanguage(langCode);
    setShowLanguageMenu(false);
    
    const langMessage = {
      id: Date.now(),
      role: 'assistant',
      content: languageService.translateResponse('language_changed', langCode),
      timestamp: new Date().toISOString(),
      suggestions: languageService.getQuickReplies(langCode)
    };
    setMessages(prev => [...prev, langMessage]);
    setSuggestions(langMessage.suggestions);
  };

  const clearChat = () => {
    const welcomeMessage = {
      id: Date.now(),
      role: 'assistant',
      content: languageService.translateResponse('greeting', selectedLanguage),
      timestamp: new Date().toISOString(),
      suggestions: languageService.getQuickReplies(selectedLanguage)
    };
    setMessages([welcomeMessage]);
    setSuggestions(welcomeMessage.suggestions);
    aiChatService.clearHistory();
    toast.success('Chat cleared');
  };

  const ProviderCard = ({ provider }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-sm border border-gray-100 dark:border-gray-700 mb-2">
      <div className="flex items-center gap-2">
        <OptimizedImage 
          src={provider.image} 
          alt={provider.name} 
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h4 className="font-medium text-sm">{provider.name}</h4>
          <p className="text-xs text-gray-500">{provider.serviceType}</p>
        </div>
        <div className="flex items-center text-yellow-400 text-xs">
          <span>⭐</span> {provider.rating}
        </div>
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="text-primary-600 font-bold text-sm">
          {provider.hourlyRate.toLocaleString()} RWF/hr
        </span>
        <button className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700">
          View
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transform hover:scale-110 transition-all z-50 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <FaRobot size={24} />
        {messages.filter(m => m.role === 'assistant' && !m.read).length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {messages.filter(m => m.role === 'assistant' && !m.read).length}
          </span>
        )}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-6 right-6 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-200 dark:border-gray-700 transition-all ${
              isMinimized ? 'w-80 h-14' : 'w-96 h-[600px]'
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FaRobot className="text-2xl" />
                <div>
                  <h3 className="font-semibold">Hafi AI Assistant</h3>
                  <p className="text-xs opacity-90">24/7 • Multilingual</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                    className="hover:bg-white/20 p-2 rounded-lg transition flex items-center gap-1"
                    title="Change language"
                  >
                    <FaLanguage />
                    <span className="text-xs">
                      {Object.values(languageService.supportedLanguages).find(l => l.code === selectedLanguage)?.flag}
                    </span>
                  </button>
                  {showLanguageMenu && (
                    <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-10 border border-gray-200 dark:border-gray-700">
                      {Object.values(languageService.supportedLanguages).map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                        >
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                          {selectedLanguage === lang.code && (
                            <span className="ml-auto text-primary-600">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="hover:bg-white/20 p-2 rounded-lg transition"
                  title={isMinimized ? "Maximize" : "Minimize"}
                >
                  {isMinimized ? <FaExpand /> : <FaCompress />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/20 p-2 rounded-lg transition"
                  title="Close"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="h-[calc(100%-120px)] overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900">
                  {messages.map((message) => (
                    <div key={message.id}>
                      {message.role === 'user' ? (
                        <div className="flex justify-end mb-3">
                          <div className="max-w-[80%] bg-primary-600 text-white rounded-2xl rounded-br-none px-4 py-2">
                            <p className="text-sm break-words">{message.content}</p>
                            <p className="text-xs opacity-70 text-right mt-1">
                              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      ) : message.type === 'providers' ? (
                        <div className="mb-3">
                          <div className="flex items-start gap-2 mb-2">
                            <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                              <FaRobot className="text-primary-600" />
                            </div>
                            <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 shadow-sm">
                              <p className="text-sm text-gray-800 dark:text-gray-200">
                                {message.content}
                              </p>
                            </div>
                          </div>
                          <div className="ml-10 space-y-2">
                            {message.providers?.map((provider) => (
                              <ProviderCard key={provider.id} provider={provider} />
                            ))}
                          </div>
                          {message.suggestions && message.suggestions.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2 ml-10">
                              {message.suggestions.map((suggestion, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/30 transition"
                                >
                                  {suggestion}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-start gap-2 mb-3 group">
                          <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <FaRobot className="text-primary-600" />
                          </div>
                          <div className="flex-1">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 shadow-sm">
                              <p className="text-sm text-gray-800 dark:text-gray-200">
                                {message.content}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {message.language?.flag} {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            {message.suggestions && message.suggestions.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {message.suggestions.map((suggestion, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/30 transition"
                                  >
                                    {suggestion}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex items-center gap-2 text-gray-500 mb-3">
                      <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                        <FaRobot className="text-primary-600" />
                      </div>
                      <div className="flex gap-1">
                        <FaSpinner className="animate-spin" />
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Suggestions */}
                {memoizedSuggestions.length > 0 && !loading && messages.length > 0 && (
                  <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-700">
                    <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
                    <div className="flex flex-wrap gap-2">
                      {memoizedSuggestions.slice(0, 4).map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-xs bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:text-primary-600 transition"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={handleInputChange}
                      onKeyPress={handleKeyPress}
                      placeholder={
                        selectedLanguage === 'fr' ? "Écrivez votre message..." :
                        selectedLanguage === 'rw' ? "Andika ubutumwa..." :
                        selectedLanguage === 'sw' ? "Andika ujumbe wako..." :
                        "Type your message..."
                      }
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                      disabled={loading}
                    />
                    <button
                      onClick={handleVoiceInput}
                      className={`p-3 rounded-xl transition ${
                        isListening 
                          ? 'bg-red-600 text-white animate-pulse' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                      title={isListening ? "Stop recording" : "Voice input"}
                    >
                      {isListening ? <FaStop /> : <FaMicrophone />}
                    </button>
                    <button
                      onClick={clearChat}
                      className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition"
                      title="Clear chat"
                    >
                      <FaTrash />
                    </button>
                    <button
                      onClick={handleSendMessage}
                      disabled={!input.trim() || loading}
                      className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      <FaPaperPlane />
                    </button>
                  </div>
                  
                  <div className="flex gap-2 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaLanguage size={10} /> 
                      {languageService.supportedLanguages[selectedLanguage]?.name}
                    </span>
                    <span>•</span>
                    <span>AI Powered</span>
                    <span>•</span>
                    <span>Free</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatWidget;
