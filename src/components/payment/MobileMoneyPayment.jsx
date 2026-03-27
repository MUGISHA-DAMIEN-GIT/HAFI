import React, { useState } from 'react';
import { FaMobile, FaCheck, FaTimes } from 'react-icons/fa';
import api from '../api';
import toast from 'react-hot-toast';

const MobileMoneyPayment = ({ amount, onSuccess, onClose }) => {
  const [step, setStep] = useState('input'); // input, processing, success
  const [phoneNumber, setPhoneNumber] = useState('');
  const [provider, setProvider] = useState('mtn');
  const [transactionId, setTransactionId] = useState('');
  const [loading, setLoading] = useState(false);

  const providers = [
    { id: 'mtn', name: 'MTN Mobile Money', code: 'MTN', logo: '/mtn-logo.png' },
    { id: 'airtel', name: 'Airtel Money', code: 'AIRTEL', logo: '/airtel-logo.png' }
  ];

  const validatePhoneNumber = (number) => {
    const cleaned = number.replace(/\D/g, '');
    return cleaned.length === 10 && (cleaned.startsWith('078') || cleaned.startsWith('079') || cleaned.startsWith('072'));
  };

  const handleSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      toast.error('Please enter a valid Rwandan phone number');
      return;
    }

    setLoading(true);
    setStep('processing');

    try {
      const response = await api.post('/payments/mobile-money', {
        amount,
        phoneNumber,
        provider: provider.toUpperCase()
      });

      setTransactionId(response.data.transactionId);
      
      // Simulate payment prompt
      setTimeout(() => {
        setStep('success');
        toast.success('Check your phone to complete payment');
      }, 2000);
      
    } catch (error) {
      toast.error('Payment initiation failed');
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async () => {
    try {
      const response = await api.get(`/payments/verify/${transactionId}`);
      if (response.data.status === 'completed') {
        onSuccess(response.data);
      }
    } catch (error) {
      toast.error('Payment verification failed');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
      {/* Header */}
      <div className="bg-primary-600 text-white px-6 py-4 rounded-t-xl">
        <h3 className="text-xl font-bold">Mobile Money Payment</h3>
        <p className="text-primary-100 text-sm">Amount: {amount.toLocaleString()} RWF</p>
      </div>

      <div className="p-6">
        {step === 'input' && (
          <>
            {/* Provider Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Network Provider
              </label>
              <div className="grid grid-cols-2 gap-3">
                {providers.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setProvider(p.id)}
                    className={`p-3 border rounded-lg text-center transition ${
                      provider === p.id 
                        ? 'border-primary-600 bg-primary-50' 
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="font-medium">{p.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Phone Number Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Money Number
              </label>
              <div className="relative">
                <FaMobile className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g., 0788XXXXXX"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                You will receive a payment prompt on this number
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700"
              >
                Pay {amount.toLocaleString()} RWF
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
            <h4 className="text-lg font-semibold mb-2">Processing Payment</h4>
            <p className="text-gray-600 mb-4">
              Please check your phone and enter your PIN to complete the transaction
            </p>
            <button
              onClick={verifyPayment}
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              I've completed the payment
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCheck className="text-green-600 text-3xl" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Payment Initiated!</h4>
            <p className="text-gray-600 mb-6">
              Your payment is being processed. You'll receive a confirmation shortly.
            </p>
            <button
              onClick={onSuccess}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileMoneyPayment;