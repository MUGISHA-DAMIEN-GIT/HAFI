import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell
} from 'recharts';
import { FaMoneyBillWave, FaCalendarAlt, FaDownload, FaChartLine } from 'react-icons/fa';
import api from '../../api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const ProviderOverview = () => {
  const [earnings, setEarnings] = useState({
    total: 0,
    monthly: 0,
    weekly: 0,
    pending: 0
  });
  const [chartData, setChartData] = useState([]);
  const [serviceBreakdown, setServiceBreakdown] = useState([]);
  const [period, setPeriod] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarningsData();
  }, [period]);

  const fetchEarningsData = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/provider/earnings/analytics?period=${period}`);
      const data = response.data.data;
      
      setEarnings({
        total: data.total,
        monthly: data.monthly,
        weekly: data.weekly,
        pending: data.pending
      });

      // Format chart data
      setChartData(data.daily.map(item => ({
        date: format(new Date(item.date), 'MMM dd'),
        amount: item.amount
      })));

      // Service breakdown for pie chart
      setServiceBreakdown(data.byService.map(item => ({
        name: item.service,
        value: item.amount,
        color: getRandomColor()
      })));
    } catch (error) {
      console.error('Error fetching earnings:', error);
      toast.error('Failed to load earnings data');
    } finally {
      setLoading(false);
    }
  };

  const getRandomColor = () => {
    const colors = ['#2563eb', '#16a34a', '#ea580c', '#9333ea', '#db2777', '#e11d48'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const COLORS = ['#2563eb', '#16a34a', '#ea580c', '#9333ea', '#db2777'];

  const downloadReport = async () => {
    try {
      const response = await api.get('/provider/earnings/export', {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `earnings-report-${format(new Date(), 'yyyy-MM')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Report downloaded successfully');
    } catch (error) {
      toast.error('Failed to download report');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Earnings Analytics</h1>
        <div className="flex gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
          <button
            onClick={downloadReport}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
          >
            <FaDownload /> Export Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg p-6 text-white">
          <FaMoneyBillWave className="text-3xl mb-2 opacity-80" />
          <p className="text-sm opacity-90">Total Earnings</p>
          <p className="text-2xl font-bold">{earnings.total.toLocaleString()} RWF</p>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6 text-white">
          <FaCalendarAlt className="text-3xl mb-2 opacity-80" />
          <p className="text-sm opacity-90">This Month</p>
          <p className="text-2xl font-bold">{earnings.monthly.toLocaleString()} RWF</p>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <FaChartLine className="text-3xl mb-2 opacity-80" />
          <p className="text-sm opacity-90">This Week</p>
          <p className="text-2xl font-bold">{earnings.weekly.toLocaleString()} RWF</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-lg p-6 text-white">
          <FaMoneyBillWave className="text-3xl mb-2 opacity-80" />
          <p className="text-sm opacity-90">Pending</p>
          <p className="text-2xl font-bold">{earnings.pending.toLocaleString()} RWF</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart - Daily Earnings */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Daily Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip 
                formatter={(value) => `${value.toLocaleString()} RWF`}
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#2563eb" 
                strokeWidth={2}
                dot={{ fill: '#2563eb', strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Service Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Earnings by Service</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {serviceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value.toLocaleString()} RWF`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold">JD</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-sm text-gray-500">Plumbing Service • 2 hours ago</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">25,000 RWF</p>
                <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  Completed
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProviderOverview;