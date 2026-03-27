import React, { useState, useEffect } from 'react';
import { 
  FaMoneyBillWave, 
  FaCalendarAlt, 
  FaDownload,
  FaCheckCircle,
  FaClock
} from 'react-icons/fa';
import api from '../../api';
import toast from 'react-hot-toast'; // Add this import

const ProviderEarnings = () => {
  const [earnings, setEarnings] = useState({
    totalEarnings: 0,
    totalGrossRevenue: 0,
    totalPlatformFees: 0,
    pendingEarnings: 0,
    completedEarnings: 0,
    thisMonth: 0,
    lastMonth: 0,
    currentPlan: null,
    currentPlanDetails: null,
    transactions: []
  });
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('month');

  useEffect(() => {
    fetchEarnings();
  }, [period]);

  const fetchEarnings = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/provider/earnings?period=${period}`);
      setEarnings(response.data.data);
    } catch (error) {
      console.error('Error fetching earnings:', error);
      toast.error('Failed to load earnings data');
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Net Earnings',
      value: `${earnings.totalEarnings.toLocaleString()} RWF`,
      icon: FaMoneyBillWave,
      color: 'bg-green-500'
    },
    {
      title: 'Gross Revenue',
      value: `${Number(earnings.totalGrossRevenue || 0).toLocaleString()} RWF`,
      icon: FaCalendarAlt,
      color: 'bg-blue-500'
    },
    {
      title: 'Platform Fees',
      value: `${Number(earnings.totalPlatformFees || 0).toLocaleString()} RWF`,
      icon: FaClock,
      color: 'bg-yellow-500'
    },
    {
      title: 'This Month',
      value: `${earnings.thisMonth.toLocaleString()} RWF`,
      icon: FaCheckCircle,
      color: 'bg-purple-500'
    },
    {
      title: 'Pending',
      value: `${earnings.pendingEarnings.toLocaleString()} RWF`,
      icon: FaClock,
      color: 'bg-orange-500'
    },
    {
      title: 'Completed',
      value: `${earnings.completedEarnings.toLocaleString()} RWF`,
      icon: FaCheckCircle,
      color: 'bg-indigo-500'
    }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Earnings</h1>
        <div className="flex gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
            <option value="all">All Time</option>
          </select>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2">
            <FaDownload /> Export
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white text-xl" />
                </div>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg font-semibold mb-2">Current Monetization Setup</h2>
        <p className="text-gray-600">
          Plan: <span className="font-semibold text-gray-900">{earnings.currentPlanDetails?.name || 'Commission Only'}</span>
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Monthly fee: {Number(earnings.currentPlan?.amount || 0).toLocaleString()} RWF
        </p>
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Earnings Overview</h2>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Chart will be displayed here</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        {earnings.transactions.length > 0 ? (
          <div className="space-y-4">
            {earnings.transactions.map((transaction) => (
              <div key={transaction.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{transaction.customerName}</h3>
                  <p className="text-sm text-gray-600">{transaction.service}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-500">
                    Gross {Number(transaction.grossAmount || transaction.amount).toLocaleString()} RWF,
                    fee {Number(transaction.platformFee || 0).toLocaleString()} RWF
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{transaction.amount} RWF</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    transaction.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No transactions found</p>
        )}
      </div>
    </div>
  );
};

export default ProviderEarnings;
