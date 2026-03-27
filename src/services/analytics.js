class AnalyticsService {
  constructor() {
    this.initialized = false;
    this.queue = [];
  }

  init() {
    if (this.initialized) return;
    
    // Initialize Google Analytics if available
    if (typeof window.gtag !== 'undefined') {
      this.initialized = true;
      // Process queued events
      this.queue.forEach(event => this.trackEvent(event));
      this.queue = [];
    } else {
      console.log('Analytics not available');
    }
  }

  trackPageView(path) {
    const event = {
      type: 'pageview',
      path,
      timestamp: new Date().toISOString()
    };

    if (this.initialized && window.gtag) {
      window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX', {
        page_path: path
      });
    }

    // Send to backend
    this.sendToBackend('/api/analytics/pageview', event);
    
    console.log('Page view tracked:', path);
  }

  trackEvent(category, action, label = null, value = null) {
    const event = {
      type: 'event',
      category,
      action,
      label,
      value,
      timestamp: new Date().toISOString()
    };

    if (this.initialized && window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value
      });
    }

    // Send to backend
    this.sendToBackend('/api/analytics/event', event);
    
    console.log('Event tracked:', { category, action, label, value });
  }

  trackUserAction(userId, action, data = {}) {
    const event = {
      type: 'userAction',
      userId,
      action,
      data,
      timestamp: new Date().toISOString()
    };

    this.sendToBackend('/api/analytics/user-action', event);
  }

  trackError(error, errorInfo = {}) {
    const event = {
      type: 'error',
      message: error.message,
      stack: error.stack,
      ...errorInfo,
      timestamp: new Date().toISOString()
    };

    this.sendToBackend('/api/analytics/error', event);
    
    console.error('Error tracked:', error);
  }

  sendToBackend(endpoint, data) {
    // Use sendBeacon for reliable delivery during page unload
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
    } else {
      // Fallback to fetch
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        keepalive: true
      }).catch(console.error);
    }
  }
}

export default new AnalyticsService();