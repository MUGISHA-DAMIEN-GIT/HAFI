// src/services/languageService.js
import * as franc from 'franc-min';

class LanguageService {
  constructor() {
    this.supportedLanguages = {
      en: { name: 'English', code: 'en', flag: '🇬🇧', nativeName: 'English' },
      fr: { name: 'French', code: 'fr', flag: '🇫🇷', nativeName: 'Français' },
      rw: { name: 'Kinyarwanda', code: 'rw', flag: '🇷🇼', nativeName: 'Ikinyarwanda' },
      sw: { name: 'Swahili', code: 'sw', flag: '🇹🇿', nativeName: 'Kiswahili' },
    };
    
    this.translations = {
      en: {
        greeting: "Hello! 👋 How can I assist you today?",
        goodbye: "Goodbye! Have a great day! 🌟",
        help: "How can I help you?",
        plumber: "I can help you find a plumber! 🔧",
        electrician: "Looking for an electrician? ⚡",
        cleaner: "We offer professional cleaning services! 🧹",
        price: "Our service rates vary by provider.",
        become_provider: "Great! To become a service provider, you'll need to register and complete your profile.",
        language_changed: "I've switched to English. How can I help you?",
        emergency_repair: "Emergency repair",
        installation: "Installation",
        inspection: "Inspection",
        home_cleaning: "Home cleaning",
        office_cleaning: "Office cleaning",
        deep_cleaning: "Deep cleaning",
        show_plumbers: "Show plumbers",
        show_electricians: "Show electricians",
        show_cleaners: "Show cleaners",
        what_are_rates: "What are the rates?",
        book_now: "Book now",
        view_all: "View all",
        compare_prices: "Compare prices",
        try_again: "Try again",
        contact_support: "Contact support",
        register_now: "Register now",
        requirements: "Requirements",
        how_it_works: "How it works",
      },
      fr: {
        greeting: "Bonjour! 👋 Comment puis-je vous aider aujourd'hui?",
        goodbye: "Au revoir! Passez une bonne journée! 🌟",
        help: "Comment puis-je vous aider?",
        plumber: "Je peux vous aider à trouver un plombier! 🔧",
        electrician: "Vous cherchez un électricien? ⚡",
        cleaner: "Nous proposons des services de nettoyage professionnels! 🧹",
        price: "Nos tarifs varient selon le prestataire.",
        become_provider: "Super! Pour devenir prestataire, vous devez vous inscrire et compléter votre profil.",
        language_changed: "Je suis passé au français. Comment puis-je vous aider?",
        emergency_repair: "Réparation d'urgence",
        installation: "Installation",
        inspection: "Inspection",
        home_cleaning: "Nettoyage maison",
        office_cleaning: "Nettoyage bureau",
        deep_cleaning: "Nettoyage en profondeur",
        show_plumbers: "Voir les plombiers",
        show_electricians: "Voir les électriciens",
        show_cleaners: "Voir les nettoyeurs",
        what_are_rates: "Quels sont les tarifs?",
        book_now: "Réserver maintenant",
        view_all: "Voir tout",
        compare_prices: "Comparer les prix",
        try_again: "Réessayer",
        contact_support: "Contacter le support",
        register_now: "S'inscrire maintenant",
        requirements: "Prérequis",
        how_it_works: "Comment ça marche",
      },
      rw: {
        greeting: "Muraho! 👋 Nkubasha iki uyu munsi?",
        goodbye: "Murabeho! Mugire umunsi mwiza! 🌟",
        help: "Nkubasha iki?",
        plumber: "Nshobora kugufasha gushaka umukozi w'amazi! 🔧",
        electrician: "Urashaka umukozi w'amashanyarazi? ⚡",
        cleaner: "Dufite serivisi zo gusukura! 🧹",
        price: "Ibiciro bitandukanye n'umukozi.",
        become_provider: "Murakoze! Kugira ngo ube umukozi, ugomba kwiyandikisha no kuzuza amakuru yawe.",
        language_changed: "Nahinduye kuri Kinyarwanda. Nkubasha iki?",
        emergency_repair: "Gukora byihutirwa",
        installation: "Gushyiraho",
        inspection: "Gusuzuma",
        home_cleaning: "Gusukura inzu",
        office_cleaning: "Gusukura ibiro",
        deep_cleaning: "Gusukura byimbitse",
        show_plumbers: "Reba abakozi b'amazi",
        show_electricians: "Reba abakozi b'amashanyarazi",
        show_cleaners: "Reba abasukura",
        what_are_rates: "Ibiciro ni bingahe?",
        book_now: "Andika ubu",
        view_all: "Reba byose",
        compare_prices: "Gereranya ibiciro",
        try_again: "Ongera ugerageze",
        contact_support: "Vugana na support",
        register_now: "Iyandikishe ubu",
        requirements: "Ibikenewe",
        how_it_works: "Bigenda bite",
      },
      sw: {
        greeting: "Habari! 👋 Naweza kukusaidia vipi leo?",
        goodbye: "Kwaheri! Uwe na siku njema! 🌟",
        help: "Naweza kukusaidia vipi?",
        plumber: "Naweza kukusaidia kupata fundi bomba! 🔧",
        electrician: "Unatafuta fundi umeme? ⚡",
        cleaner: "Tunatoa huduma za kusafisha! 🧹",
        price: "Bei zinatofautiana kulingana na mtoa huduma.",
        become_provider: "Nzuri! Kuwa mtoa huduma, unahitaji kujiandikisha na kukamilisha wasifu wako.",
        language_changed: "Nimebadilisha kwa Kiswahili. Naweza kukusaidia vipi?",
        emergency_repair: "Urekebishaji wa dharura",
        installation: "Ufungaji",
        inspection: "Ukaguzi",
        home_cleaning: "Kusafisha nyumba",
        office_cleaning: "Kusafisha ofisi",
        deep_cleaning: "Kusafisha kwa kina",
        show_plumbers: "Onyesha mafundi bomba",
        show_electricians: "Onyesha mafundi umeme",
        show_cleaners: "Onyesha wasafishaji",
        what_are_rates: "Bei ni gani?",
        book_now: "Panga sasa",
        view_all: "Onyesha zote",
        compare_prices: "Linganisha bei",
        try_again: "Jaribu tena",
        contact_support: "Wasiliana na usaidizi",
        register_now: "Jiandikishe sasa",
        requirements: "Mahitaji",
        how_it_works: "Inavyofanya kazi",
      },
    };
  }

  detectLanguage(text) {
    try {
      // Simple detection for common Kinyarwanda words
      const rwWords = ['muraho', 'amakuru', 'ni meza', 'uraho', 'mwiriwe', 'murabeho', 'ugire', 'umunsi'];
      const swWords = ['habari', 'jambo', 'safari', 'asante', 'karibu', 'kwaheri', 'nafasi', 'njema'];
      const frWords = ['bonjour', 'merci', 'comment', 'vous', 'avez', 'faire', 'travail', 'prix'];
      
      const lowerText = text.toLowerCase();
      
      // Check for Kinyarwanda
      if (rwWords.some(word => lowerText.includes(word))) {
        return this.supportedLanguages.rw;
      }
      
      // Check for Swahili
      if (swWords.some(word => lowerText.includes(word))) {
        return this.supportedLanguages.sw;
      }
      
      // Check for French
      if (frWords.some(word => lowerText.includes(word))) {
        return this.supportedLanguages.fr;
      }
      
      // Default to English
      return this.supportedLanguages.en;
    } catch (error) {
      return this.supportedLanguages.en;
    }
  }

  translateResponse(key, targetLang) {
    const translations = this.translations[targetLang] || this.translations.en;
    return translations[key] || this.translations.en[key] || key;
  }

  getQuickReplies(langCode) {
    const t = this.translations[langCode] || this.translations.en;
    
    return [
      t.show_plumbers,
      t.show_electricians,
      t.show_cleaners,
      t.what_are_rates,
      t.how_it_works,
    ];
  }

  getServiceSuggestions(langCode, category) {
    const t = this.translations[langCode] || this.translations.en;
    
    const suggestions = {
      plumber: [t.emergency_repair, t.installation, t.inspection],
      electrician: [t.emergency_repair, t.installation, t.inspection],
      cleaner: [t.home_cleaning, t.office_cleaning, t.deep_cleaning],
      default: [t.view_all, t.compare_prices, t.book_now],
    };
    
    return suggestions[category] || suggestions.default;
  }

  formatMessage(message, langCode, variables = {}) {
    let formatted = this.translateResponse(message, langCode);
    
    Object.keys(variables).forEach(key => {
      formatted = formatted.replace(`{{${key}}}`, variables[key]);
    });
    
    return formatted;
  }
}

export default new LanguageService();