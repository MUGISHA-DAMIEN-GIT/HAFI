import React, { useEffect, useState } from 'react';
import { FaBullhorn, FaMoneyBillWave, FaPercentage, FaRocket } from 'react-icons/fa';
import api from '../../api';
import toast from 'react-hot-toast';
import SubscriptionPlans from '../subscription/SubscriptionPlans';

const currency = (amount, code = 'RWF') => `${Number(amount || 0).toLocaleString()} ${code}`;

const ProviderMonetization = () => {
  const [summary, setSummary] = useState({
    currency: 'RWF',
    defaultCommissionRate: 0.15,
    maxCommissionFee: 5000,
    subscriptionPlans: [],
    currentPlan: { planId: 'commission_only', status: 'inactive', amount: 0 },
    currentPlanDetails: null,
  });
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const response = await api.get('/monetization/provider-summary');
      setSummary(response.data.data);
    } catch (error) {
      console.error('Error loading monetization summary:', error);
      toast.error('Failed to load monetization details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const activePlanName = summary.currentPlanDetails?.name || 'Commission Only';
  const activePlanRate = typeof summary.currentPlanDetails?.commissionRateOverride === 'number'
    ? summary.currentPlanDetails.commissionRateOverride
    : summary.defaultCommissionRate;

  const cards = [
    {
      title: 'Current plan',
      value: activePlanName,
      icon: FaRocket,
      accent: 'bg-blue-500',
      helper: summary.currentPlan.status === 'active' ? 'Subscription active' : 'No active subscription',
    },
    {
      title: 'Your commission rate',
      value: `${Math.round(activePlanRate * 100)}%`,
      icon: FaPercentage,
      accent: 'bg-emerald-500',
      helper: 'This is what the platform keeps from each booking',
    },
    {
      title: 'Monthly plan fee',
      value: currency(summary.currentPlan.amount, summary.currency),
      icon: FaMoneyBillWave,
      accent: 'bg-amber-500',
      helper: 'Billed only when a subscription is active',
    },
    {
      title: 'Commission cap',
      value: currency(summary.maxCommissionFee, summary.currency),
      icon: FaBullhorn,
      accent: 'bg-rose-500',
      helper: 'Maximum fee charged per booking',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Monetization</h1>
        <p className="text-gray-600 mt-2">
          Upgrade your listing to get better visibility while keeping more of each completed job.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.accent} p-3 rounded-xl`}>
                  <Icon className="text-white text-lg" />
                </div>
              </div>
              <p className="text-sm text-gray-500">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
              <p className="text-xs text-gray-500 mt-2">{card.helper}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900">How Hafi earns</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4 text-sm text-gray-600">
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="font-semibold text-gray-900 mb-2">Per-booking commission</p>
            <p>
              The platform keeps {Math.round(summary.defaultCommissionRate * 100)}% by default,
              capped at {currency(summary.maxCommissionFee, summary.currency)}.
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="font-semibold text-gray-900 mb-2">Provider subscriptions</p>
            <p>
              Listing upgrades create recurring monthly revenue and improve provider retention.
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="font-semibold text-gray-900 mb-2">Featured placement</p>
            <p>
              Higher-tier plans can boost provider ranking in search, which helps monetize traffic.
            </p>
          </div>
        </div>
      </div>

      <SubscriptionPlans
        currentPlan={summary.currentPlan.planId}
        plans={summary.subscriptionPlans}
        currency={summary.currency}
        onSubscribe={fetchSummary}
      />
    </div>
  );
};

export default ProviderMonetization;
