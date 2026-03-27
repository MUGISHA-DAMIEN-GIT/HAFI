// src/services/socket.js
import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnecting = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.eventListeners = new Map();
    this.batchQueue = {};
    this.batchTimer = null;
  }

  connect(token) {
    if (this.socket?.connected) return this.socket;
    if (this.isConnecting) return null;

    this.isConnecting = true;
    
    this.socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
      autoConnect: true,
      perMessageDeflate: {
        threshold: 1024
      },
      // Enable compression
      upgrade: true,
      forceNew: false,
      multiplex: true
    });

    this.socket.on('connect', () => {
      console.log('🔌 Connected to real-time server');
      this.isConnecting = false;
      this.reconnectAttempts = 0;
      this.replayPendingEvents();
    });

    this.socket.on('disconnect', (reason) => {
      console.log('🔌 Disconnected:', reason);
      this.isConnecting = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.log('Max reconnection attempts reached');
        this.socket.disconnect();
      }
    });

    return this.socket;
  }

  emitBatched(event, data, batchWindow = 100) {
    if (!this.socket) return;
    
    if (!this.batchQueue[event]) {
      this.batchQueue[event] = [];
    }
    
    this.batchQueue[event].push(data);
    
    if (!this.batchTimer) {
      this.batchTimer = setTimeout(() => {
        Object.keys(this.batchQueue).forEach(eventName => {
          if (this.batchQueue[eventName].length > 0) {
            this.socket.emit(eventName, this.batchQueue[eventName]);
            this.batchQueue[eventName] = [];
          }
        });
        this.batchTimer = null;
      }, batchWindow);
    }
  }

  replayPendingEvents() {
    Object.keys(this.batchQueue).forEach(eventName => {
      if (this.batchQueue[eventName].length > 0) {
        this.socket.emit(eventName, this.batchQueue[eventName]);
        this.batchQueue[eventName] = [];
      }
    });
  }

  on(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event).add(callback);
    
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event, callback) {
    if (this.eventListeners.has(event)) {
      this.eventListeners.get(event).delete(callback);
      if (this.socket) {
        this.socket.off(event, callback);
      }
    }
  }

  emit(event, data) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn(`Socket not connected, cannot emit ${event}`);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnecting = false;
      this.eventListeners.clear();
      
      if (this.batchTimer) {
        clearTimeout(this.batchTimer);
        this.batchTimer = null;
      }
      this.batchQueue = {};
    }
  }

  onBookingUpdate(callback) {
    this.on('booking:update', callback);
  }

  onNewMessage(callback) {
    this.on('message:new', callback);
  }

  onNotification(callback) {
    this.on('notification', callback);
  }

  sendMessage(data) {
    this.emit('message:send', data);
  }

  joinRoom(roomId) {
    this.emit('join:room', roomId);
  }

  leaveRoom(roomId) {
    this.emit('leave:room', roomId);
  }

  isConnected() {
    return this.socket?.connected || false;
  }
}

export default new SocketService();