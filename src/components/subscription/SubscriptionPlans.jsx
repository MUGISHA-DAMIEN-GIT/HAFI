import React, { useState } from 'react';
import { FaCheck, FaStar, FaBolt, FaChartLine } from 'react-icons/fa';
import api from '../../api';
import toast from 'react-hot-toast';

const defaultPlans = [
  {
    id: 'basic',
    name: 'Basic Listing',
    price: 3000,
    billingPeriod: 'month',
    commissionRateOverride: 0.12,
    description: 'Lower commission with a simple monthly listing plan.',
    icon: FaStar,
    color: 'bg-blue-500',
    recommended: false,
    features: [
      'Profile listing in search',
      'Up to 5 service photos',
      'Basic verification badge',
      'Email support',
      '5 booking requests/month'
    ]
  },
  {
    id: 'featured',
    name: 'Featured Listing',
    price: 8000,
    billingPeriod: 'month',
    commissionRateOverride: 0.08,
    description: 'Priority placement plus stronger margins on each booking.',
    icon: FaBolt,
    color: 'bg-secondary-500',
    recommended: true,
    features: [
      'Top of search results',
      'Unlimited photos',
      'Premium verification badge',
      'Priority support',
      'Unlimited bookings',
      'Analytics dashboard',
      'Featured on homepage'
    ]
  },
  {
    id: 'pro',
    name: 'Pro Business',
    price: 15000,
    billingPeriod: 'month',
    commissionRateOverride: 0.05,
    description: 'Best payout rate for serious providers growing revenue.',
    icon: FaChartLine,
    color: 'bg-emerald-600',
    recommended: false,
    features: [
      'Everything in Featured',
      'Multiple team members',
      'Business analytics',
      'API access',
      'Custom branding',
      'Dedicated account manager',
      'Marketing tools'
    ]
  }
];

const SubscriptionPlans = ({ currentPlan, onSubscribe, plans = defaultPlans, currency = 'RWF' }) => {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (plan) => {
    setLoading(true);
    try {
      const response = await api.post('/monetization/subscribe', { planId: plan.id });
      toast.success(`Subscribed to ${plan.name} plan!`);
      onSubscribe?.(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Subscription failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Grow Your Business with Hafi
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan to reach more customers and grow your service business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition hover:-translate-y-2 ${
                  plan.recommended ? 'ring-2 ring-secondary-500 scale-105 z-10' : ''
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-secondary-500 text-white px-4 py-1 text-sm font-semibold">
                    RECOMMENDED
                  </div>
                )}

                <div className={`${plan.color} p-6 text-white`}>
                  <Icon className="text-4xl mb-3" />
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{Number(plan.price || 0).toLocaleString()} {currency}</span>
                    <span className="text-sm opacity-90">/{plan.billingPeriod || 'month'}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-4">
                    {plan.description || 'Increase visibility and improve your payout rate.'}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {(plan.features || []).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <FaCheck className="text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSubscribe(plan)}
                    disabled={loading || currentPlan === plan.id}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      currentPlan === plan.id
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : plan.recommended
                        ? 'bg-secondary-500 text-white hover:bg-secondary-600'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {currentPlan === plan.id ? 'Current Plan' : 'Subscribe Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Commission Info */}
        <div className="mt-12 text-center">
          <div className="bg-primary-50 rounded-xl p-6 max-w-2xl mx-auto">
            <h4 className="font-semibold mb-2">Pay-per-job option available</h4>
            <p className="text-gray-600">
              No subscription? Providers stay on commission-only billing and the platform
              earns from each completed booking automatically.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
