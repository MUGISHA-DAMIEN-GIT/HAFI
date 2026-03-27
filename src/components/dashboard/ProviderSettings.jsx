import React, { useState } from 'react';
import { FaSave, FaBell, FaLock, FaGlobe, FaMoon, FaSun } from 'react-icons/fa';
import api from '../../api';
import toast from 'react-hot-toast';

const ProviderSettings = () => {
  const [settings, setSettings] = useState({
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      bookingAlerts: true,
      paymentAlerts: true,
      marketingEmails: false
    },
    privacy: {
      showProfile: true,
      showContactInfo: true,
      showEarnings: false
    },
    password: {
      current: '',
      new: '',
      confirm: ''
    },
    theme: 'light'
  });
  const [loading, setLoading] = useState(false);

  const handleNotificationChange = (key) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }));
  };

  const handlePrivacyChange = (key) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: !prev.privacy[key]
      }
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      password: {
        ...prev.password,
        [name]: value
      }
    }));
  };

  const handleThemeChange = (theme) => {
    setSettings(prev => ({ ...prev, theme }));
  };

  const saveNotifications = async () => {
    setLoading(true);
    try {
      await api.put('/provider/settings/notifications', settings.notifications);
      toast.success('Notification settings saved!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const savePrivacy = async () => {
    setLoading(true);
    try {
      await api.put('/provider/settings/privacy', settings.privacy);
      toast.success('Privacy settings saved!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async () => {
    if (settings.password.new !== settings.password.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    
    if (settings.password.new.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await api.put('/provider/settings/password', {
        currentPassword: settings.password.current,
        newPassword: settings.password.new
      });
      
      toast.success('Password changed successfully!');
      setSettings(prev => ({
        ...prev,
        password: { current: '', new: '', confirm: '' }
      }));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      <div className="space-y-6">
        {/* Theme Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FaGlobe className="text-primary-600" />
            Theme Preferences
          </h2>
          <div className="flex gap-4">
            <button
              onClick={() => handleThemeChange('light')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                settings.theme === 'light' 
                  ? 'bg-primary-50 border-primary-600 text-primary-600' 
                  : 'border-gray-300 text-gray-700'
              }`}
            >
              <FaSun />
              Light
            </button>
            <button
              onClick={() => handleThemeChange('dark')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                settings.theme === 'dark' 
                  ? 'bg-primary-50 border-primary-600 text-primary-600' 
                  : 'border-gray-300 text-gray-700'
              }`}
            >
              <FaMoon />
              Dark
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FaBell className="text-primary-600" />
            Notification Settings
          </h2>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.notifications.emailNotifications}
                onChange={() => handleNotificationChange('emailNotifications')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Email Notifications</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.notifications.smsNotifications}
                onChange={() => handleNotificationChange('smsNotifications')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">SMS Notifications</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.notifications.bookingAlerts}
                onChange={() => handleNotificationChange('bookingAlerts')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">New Booking Alerts</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.notifications.paymentAlerts}
                onChange={() => handleNotificationChange('paymentAlerts')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Payment Alerts</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.notifications.marketingEmails}
                onChange={() => handleNotificationChange('marketingEmails')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Marketing Emails</span>
            </label>
          </div>
          
          <button
            onClick={saveNotifications}
            disabled={loading}
            className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
          >
            <FaSave /> Save Notification Settings
          </button>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FaLock className="text-primary-600" />
            Privacy Settings
          </h2>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.privacy.showProfile}
                onChange={() => handlePrivacyChange('showProfile')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Show profile in search results</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.privacy.showContactInfo}
                onChange={() => handlePrivacyChange('showContactInfo')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Show contact information to customers</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.privacy.showEarnings}
                onChange={() => handlePrivacyChange('showEarnings')}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">Show earnings publicly</span>
            </label>
          </div>
          
          <button
            onClick={savePrivacy}
            disabled={loading}
            className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
          >
            <FaSave /> Save Privacy Settings
          </button>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Change Password</h2>
          
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                name="current"
                value={settings.password.current}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                name="new"
                value={settings.password.new}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                name="confirm"
                value={settings.password.confirm}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <button
              onClick={changePassword}
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderSettings;