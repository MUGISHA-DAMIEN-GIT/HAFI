import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaTachometerAlt, 
  FaUser, 
  FaCalendarCheck, 
  FaStar, 
  FaMoneyBillWave,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaBriefcase,
  FaClock,
  FaCheckCircle,
  FaTimesCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import provider dashboard components
import ProviderOverview from '../components/dashboard/ProviderOverview';
import ProviderProfile from '../components/dashboard/ProviderProfile';
import ProviderBookings from '../components/dashboard/ProviderBookings';
import ProviderEarnings from '../components/dashboard/ProviderEarnings';
import ProviderReviews from '../components/dashboard/ProviderReviews';
import ProviderSettings from '../components/dashboard/ProviderSettings';
import ProviderMonetization from '../components/dashboard/ProviderMonetization';

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
  </div>
);

// Dashboard Layout with Sidebar
const DashboardLayout = ({ children, user }) => {
  const location = useLocation();
  const { logout } = useAuth();
  
  const navigation = [
    { name: 'Overview', href: '/dashboard/provider', icon: FaTachometerAlt },
    { name: 'My Profile', href: '/dashboard/provider/profile', icon: FaUser },
    { name: 'My Bookings', href: '/dashboard/provider/bookings', icon: FaCalendarCheck },
    { name: 'Earnings', href: '/dashboard/provider/earnings', icon: FaMoneyBillWave },
    { name: 'Monetization', href: '/dashboard/provider/monetization', icon: FaChartLine },
    { name: 'Reviews', href: '/dashboard/provider/reviews', icon: FaStar },
    { name: 'Settings', href: '/dashboard/provider/settings', icon: FaCog },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg pt-16">
          <div className="px-4 py-6">
            {/* Provider Info */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-3xl font-bold text-primary-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
              {user?.providerProfile?.verified ? (
                <span className="inline-flex items-center mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  <FaCheckCircle className="mr-1" /> Verified
                </span>
              ) : (
                <span className="inline-flex items-center mt-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  <FaClock className="mr-1" /> Pending Verification
                </span>
              )}
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      isActive(item.href)
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`mr-3 text-lg ${
                      isActive(item.href) ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                    {item.name}
                  </Link>
                );
              })}
              
              <button
                onClick={logout}
                className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FaSignOutAlt className="mr-3 text-lg" />
                Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 ml-64 p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const DashboardPage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      {/* Provider Routes */}
      <Route
        path="provider"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderOverview />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/profile"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderProfile />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/bookings"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderBookings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/earnings"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderEarnings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/monetization"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderMonetization />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/reviews"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderReviews />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="provider/settings"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <DashboardLayout user={user}>
              <ProviderSettings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Customer Routes */}
      <Route
        path="customer"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <div className="container-custom py-8">
              <h1 className="text-2xl font-bold mb-6">Customer Dashboard</h1>
              {/* Customer dashboard content */}
            </div>
          </ProtectedRoute>
        }
      />

      {/* Redirect based on role */}
      <Route
        path="*"
        element={
          <Navigate 
            to={user?.role === 'provider' ? '/dashboard/provider' : '/dashboard/customer'} 
            replace 
          />
        }
      />
    </Routes>
  );
};

export default DashboardPage;
