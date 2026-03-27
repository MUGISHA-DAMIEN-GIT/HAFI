// src/services/aiChat.js
import api from '../api';
import languageService from './languageService';

class AIChatService {
  constructor() {
    this.conversationHistory = [];
    this.context = {
      userRole: null,
      currentPage: null,
      preferences: {},
      detectedLanguage: 'en',
      lastCategory: null
    };
    this.cache = new Map();
    this.pendingPrefetch = new Map();
  }

  async sendMessage(message, options = {}) {
    try {
      // Detect language if not specified
      let langCode = options.language;
      if (!langCode) {
        const detected = languageService.detectLanguage(message);
        langCode = detected.code;
        this.context.detectedLanguage = langCode;
      }

      // Check cache first (5 minute TTL)
      const cacheKey = `${message}-${langCode}`;
      const cached = this.cache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < 300000) {
        return cached.response;
      }

      const lowerMessage = message.toLowerCase();
      let response = {
        message: "",
        suggestions: [],
        language: languageService.supportedLanguages[langCode],
        timestamp: new Date().toISOString(),
        type: 'text'
      };

      // Define intent patterns
      const intents = [
        { 
          keywords: ['plumber', 'plumbing', 'pipe', 'leak', 'tap', 'toilet', 'drain'],
          category: 'plumber',
          action: 'find_provider'
        },
        { 
          keywords: ['electrician', 'electrical', 'wire', 'light', 'socket', 'power', 'fuse'],
          category: 'electrician',
          action: 'find_provider'
        },
        { 
          keywords: ['clean', 'cleaning', 'housekeeper', 'maid', 'sweep', 'wash'],
          category: 'cleaner',
          action: 'find_provider'
        },
        { 
          keywords: ['babysitter', 'baby', 'childcare', 'nanny', 'kids'],
          category: 'babysitter',
          action: 'find_provider'
        },
        { 
          keywords: ['mechanic', 'car', 'auto', 'vehicle', 'repair car'],
          category: 'mechanic',
          action: 'find_provider'
        },
        { 
          keywords: ['price', 'cost', 'rate', 'how much', 'pricing', 'fee', 'charge'],
          category: 'price',
          action: 'get_pricing'
        },
        { 
          keywords: ['become', 'provider', 'join', 'register', 'work', 'job'],
          category: 'become_provider',
          action: 'become_provider'
        },
        { 
          keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'hola', 'bonjour', 'muraho', 'habari'],
          category: 'greeting',
          action: 'greeting'
        },
        { 
          keywords: ['bye', 'goodbye', 'see you', 'later', 'au revoir', 'kwaheri', 'murabeho'],
          category: 'goodbye',
          action: 'goodbye'
        },
        { 
          keywords: ['help', 'support', 'assist', 'problem', 'issue'],
          category: 'help',
          action: 'help'
        }
      ];

      // Find matching intent
      let matchedIntent = null;
      for (const intent of intents) {
        if (intent.keywords.some(keyword => lowerMessage.includes(keyword))) {
          matchedIntent = intent;
          break;
        }
      }

      // Handle the intent
      if (matchedIntent) {
        this.context.lastCategory = matchedIntent.category;
        
        switch (matchedIntent.action) {
          case 'find_provider':
            const providerResponse = await this.getProvidersByCategory(matchedIntent.category, langCode);
            if (providerResponse) {
              return providerResponse;
            }
            break;
            
          case 'get_pricing':
            response.message = languageService.translateResponse('price', langCode);
            response.suggestions = [
              languageService.translateResponse('show_plumbers', langCode),
              languageService.translateResponse('show_electricians', langCode),
              languageService.translateResponse('show_cleaners', langCode)
            ];
            break;
            
          case 'become_provider':
            response.message = languageService.translateResponse('become_provider', langCode);
            response.suggestions = [
              languageService.translateResponse('register_now', langCode),
              languageService.translateResponse('requirements', langCode),
              languageService.translateResponse('contact_support', langCode)
            ];
            response.type = 'registration';
            break;
            
          case 'greeting':
            const hour = new Date().getHours();
            let greeting = languageService.translateResponse('greeting', langCode);
            if (hour < 12 && langCode === 'en') greeting = "Good morning! ☀️ How can I help you today?";
            else if (hour >= 18 && langCode === 'en') greeting = "Good evening! 🌙 How can I assist you?";
            
            response.message = this.context.userRole 
              ? `${greeting} Welcome back!`
              : greeting;
            response.suggestions = languageService.getQuickReplies(langCode);
            break;
            
          case 'goodbye':
            response.message = languageService.translateResponse('goodbye', langCode);
            response.suggestions = [];
            break;
            
          default:
            response.message = languageService.translateResponse('help', langCode);
            response.suggestions = languageService.getQuickReplies(langCode);
        }
      } else {
        // Default response
        response.message = languageService.formatMessage('help', langCode);
        response.suggestions = languageService.getQuickReplies(langCode);
      }

      // Cache the response
      this.cache.set(cacheKey, {
        response,
        timestamp: Date.now()
      });

      // Auto-clear cache after 5 minutes
      setTimeout(() => this.cache.delete(cacheKey), 300000);

      return response;
    } catch (error) {
      console.error('AI Chat error:', error);
      const langCode = this.context.detectedLanguage || 'en';
      return {
        message: languageService.translateResponse('try_again', langCode),
        suggestions: [
          languageService.translateResponse('try_again', langCode),
          languageService.translateResponse('contact_support', langCode)
        ],
        language: languageService.supportedLanguages[langCode],
        timestamp: new Date().toISOString(),
        type: 'error'
      };
    }
  }

  async getProvidersByCategory(category, langCode) {
    try {
      // Try to fetch from API
      const response = await api.get(`/providers?category=${category}&limit=3`);
      const providers = response.data.data || response.data;
      
      if (providers && providers.length > 0) {
        const t = languageService.translations[langCode];
        return {
          message: languageService.formatMessage(`Here are the top ${category}s in your area:`, langCode),
          providers: providers.slice(0, 3).map(p => ({
            ...p,
            serviceType: languageService.translateResponse(category, langCode)
          })),
          suggestions: languageService.getServiceSuggestions(langCode, category),
          language: languageService.supportedLanguages[langCode],
          timestamp: new Date().toISOString(),
          type: 'providers'
        };
      }
      
      // Fallback with mock data
      const mockProviders = this.getMockProviders(category, langCode);
      return {
        message: languageService.formatMessage(`Here are some ${category}s in your area:`, langCode),
        providers: mockProviders,
        suggestions: languageService.getServiceSuggestions(langCode, category),
        language: languageService.supportedLanguages[langCode],
        timestamp: new Date().toISOString(),
        type: 'providers'
      };
    } catch (error) {
      console.error('Error fetching providers:', error);
      return null;
    }
  }

  getMockProviders(category, langCode) {
    const mockData = {
      plumber: [
        { id: 1, name: 'Jean Claude', rating: 4.8, hourlyRate: 5000, image: 'https://randomuser.me/api/portraits/men/1.jpg', serviceType: languageService.translateResponse('plumber', langCode) },
        { id: 2, name: 'Pierre Ngabo', rating: 4.9, hourlyRate: 5500, image: 'https://randomuser.me/api/portraits/men/2.jpg', serviceType: languageService.translateResponse('plumber', langCode) }
      ],
      electrician: [
        { id: 3, name: 'Marie Louise', rating: 4.9, hourlyRate: 6000, image: 'https://randomuser.me/api/portraits/women/2.jpg', serviceType: languageService.translateResponse('electrician', langCode) },
        { id: 4, name: 'Emmanuel Habimana', rating: 4.7, hourlyRate: 5500, image: 'https://randomuser.me/api/portraits/men/3.jpg', serviceType: languageService.translateResponse('electrician', langCode) }
      ],
      cleaner: [
        { id: 5, name: 'Alice Uwase', rating: 4.9, hourlyRate: 4000, image: 'https://randomuser.me/api/portraits/women/4.jpg', serviceType: languageService.translateResponse('cleaner', langCode) },
        { id: 6, name: 'Grace Mukamana', rating: 4.8, hourlyRate: 4500, image: 'https://randomuser.me/api/portraits/women/5.jpg', serviceType: languageService.translateResponse('cleaner', langCode) }
      ],
      babysitter: [
        { id: 7, name: 'David Niyonshuti', rating: 4.8, hourlyRate: 3000, image: 'https://randomuser.me/api/portraits/men/5.jpg', serviceType: languageService.translateResponse('babysitter', langCode) },
        { id: 8, name: 'Claire Uwase', rating: 4.9, hourlyRate: 3500, image: 'https://randomuser.me/api/portraits/women/6.jpg', serviceType: languageService.translateResponse('babysitter', langCode) }
      ]
    };
    
    return mockData[category] || mockData.plumber;
  }

  async batchRequest(requests) {
    return Promise.all(requests.map(req => this.sendMessage(req.message, req.options)));
  }

  prefetchResponse(message, langCode) {
    const key = `${message}-${langCode}`;
    if (!this.pendingPrefetch.has(key)) {
      const promise = this.sendMessage(message, { language: langCode, prefetch: true });
      this.pendingPrefetch.set(key, promise);
      promise.finally(() => this.pendingPrefetch.delete(key));
    }
    return this.pendingPrefetch.get(key);
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  setContext(key, value) {
    this.context[key] = value;
  }

  getContext() {
    return { ...this.context };
  }
}

export default new AIChatService();