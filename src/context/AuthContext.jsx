import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api';
import toast from 'react-hot-toast';

const AuthContext = createContext();
const MOCK_TOKEN_PREFIX = 'mock-token-';
const MOCK_USERS_STORAGE_KEY = 'mockUsers';
const DEFAULT_MOCK_USERS = [
  {
    id: 1,
    name: 'Demo Customer',
    email: 'customer@example.com',
    password: 'password123',
    phone: '+250 788 111 111',
    address: 'Kigali, Rwanda',
    role: 'customer',
  },
  {
    id: 2,
    name: 'Demo Provider',
    email: 'provider@example.com',
    password: 'password123',
    phone: '+250 788 222 222',
    address: 'Kigali, Rwanda',
    role: 'provider',
    providerDetails: {
      serviceType: 'plumber',
      experience: 5,
      description: 'Experienced service provider available for bookings.',
      hourlyRate: 5000,
    },
  },
];

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

const getStoredMockUsers = () => {
  try {
    const storedUsers = JSON.parse(localStorage.getItem(MOCK_USERS_STORAGE_KEY) || 'null');
    if (Array.isArray(storedUsers) && storedUsers.length > 0) {
      return storedUsers;
    }
  } catch (error) {
    console.error('Error reading mock users:', error);
  }

  localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_USERS));
  return DEFAULT_MOCK_USERS;
};

const saveMockUsers = (users) => {
  localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(users));
};

const isNetworkAuthError = (error) => error?.code === 'ERR_NETWORK' || !error?.response;

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    getStoredMockUsers();

    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setLoading(false);
        return;
      }

      if (token.startsWith(MOCK_TOKEN_PREFIX)) {
        setLoading(false);
      } else {
        fetchUser();
      }
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data.data);
      localStorage.setItem('user', JSON.stringify(response.data.data));
    } catch (error) {
      console.error('Error fetching user:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const registerWithMock = (userData) => {
    const mockUsers = getStoredMockUsers();
    const existingUser = mockUsers.find(
      (mockUser) => mockUser.email.toLowerCase() === userData.email.toLowerCase()
    );

    if (existingUser) {
      const message = 'An account with this email already exists';
      toast.error(message);
      return { success: false, error: message };
    }

    const newUser = sanitizeUser({
      id: Date.now(),
      ...userData,
    });
    const storedUser = {
      ...newUser,
      password: userData.password,
    };

    saveMockUsers([...mockUsers, storedUser]);

    const mockToken = `${MOCK_TOKEN_PREFIX}${newUser.id}`;
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);

    toast.success('Registration successful! Demo mode is active.');
    return { success: true, user: newUser, isMock: true };
  };

  const loginWithMock = (email, password, role) => {
    const mockUsers = getStoredMockUsers();
    const matchedUser = mockUsers.find(
      (mockUser) =>
        mockUser.email.toLowerCase() === email.toLowerCase() &&
        mockUser.password === password &&
        mockUser.role === role
    );

    if (!matchedUser) {
      const message = 'Invalid email, password, or role';
      toast.error(message);
      return { success: false, error: message };
    }

    const safeUser = sanitizeUser(matchedUser);
    const mockToken = `${MOCK_TOKEN_PREFIX}${safeUser.id}`;
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(safeUser));
    setUser(safeUser);

    toast.success(`Welcome back, ${safeUser.name}! Demo mode is active.`);
    return { success: true, user: safeUser, isMock: true };
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const { token, user: registeredUser } = response.data.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(registeredUser));
      setUser(registeredUser);

      toast.success('Registration successful!');
      return { success: true, user: registeredUser };
    } catch (error) {
      console.error('Registration error:', error);

      if (isNetworkAuthError(error)) {
        return registerWithMock(userData);
      }

      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const login = async (email, password, role) => {
    try {
      const response = await api.post('/auth/login', { email, password, role });
      const { token, user: loggedInUser } = response.data.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      setUser(loggedInUser);

      toast.success(`Welcome back, ${loggedInUser.name}!`);
      return { success: true, user: loggedInUser };
    } catch (error) {
      console.error('Login error:', error);

      if (isNetworkAuthError(error)) {
        return loginWithMock(email, password, role);
      }

      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const markNotificationsAsRead = async () => {
    try {
      await api.put('/notifications/read');
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isCustomer: user?.role === 'customer',
    isProvider: user?.role === 'provider',
    isAdmin: user?.role === 'admin',
    notifications,
    unreadCount,
    markNotificationsAsRead,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Hafi Services...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
