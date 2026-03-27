import React, { useState } from 'react';
import { FaTimes, FaMobile, FaCreditCard, FaMoneyBill } from 'react-icons/fa';
import toast from 'react-hot-toast';

const PaymentModal = ({ booking, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('mobile');
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState('pending');
  const [mobileNumber, setMobileNumber] = useState('');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const paymentMethods = [
    { id: 'mobile', name: 'Mobile Money', icon: FaMobile, providers: ['MTN', 'Airtel'] },
    { id: 'card', name: 'Credit/Debit Card', icon: FaCreditCard },
    { id: 'cash', name: 'Cash on Service', icon: FaMoneyBill }
  ];

  const completePayment = async () => {
    setStatus('processing');
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setStatus('completed');
    onSuccess({
      id: `pay_${Date.now()}`,
      status: 'completed',
      paymentMethod,
    });
  };

  const handleMobilePayment = async () => {
    if (!mobileNumber) {
      toast.error('Please enter mobile number');
      return;
    }

    setProcessing(true);
    try {
      toast.success('Payment initiated. Please approve the prompt on your phone.');
      await completePayment();
    } catch (error) {
      setStatus('failed');
      toast.error('Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  const handleCardPayment = async () => {
    if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
      toast.error('Please fill all card details');
      return;
    }

    setProcessing(true);
    try {
      toast.success('Card authorized successfully');
      await completePayment();
    } catch (error) {
      setStatus('failed');
      toast.error('Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  const handleCashPayment = async () => {
    setProcessing(true);
    try {
      toast.success('Cash on service selected');
      await completePayment();
    } catch (error) {
      setStatus('failed');
      toast.error('Failed to confirm booking');
    } finally {
      setProcessing(false);
    }
  };

  const handlePayment = () => {
    switch (paymentMethod) {
      case 'mobile':
        handleMobilePayment();
        break;
      case 'card':
        handleCardPayment();
        break;
      case 'cash':
        handleCashPayment();
        break;
      default:
        break;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full animate-scale">
        {/* Header */}
        <div className="bg-primary-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center">
          <h2 className="text-xl font-bold">Complete Payment</h2>
          <button onClick={onClose} className="hover:bg-primary-700 p-2 rounded-lg">
            <FaTimes />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Service:</span>
                <span className="font-medium">{booking.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Provider:</span>
                <span className="font-medium">{booking.providerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date & Time:</span>
                <span className="font-medium">{booking.date} at {booking.time}</span>
              </div>
              <div className="flex justify-between border-t pt-2 mt-2">
                <span className="text-gray-600">Platform fee:</span>
                <span className="font-medium">{Number(booking.platformFee || 0).toLocaleString()} RWF</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Provider payout:</span>
                <span className="font-medium">{Number(booking.providerPayout || 0).toLocaleString()} RWF</span>
              </div>
              <div className="flex justify-between border-t pt-2 mt-2">
                <span className="text-gray-900 font-semibold">Total Amount:</span>
                <span className="text-xl font-bold text-primary-600">
                  {booking.amount.toLocaleString()} RWF
                </span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {paymentMethods.map(method => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-3 border rounded-lg text-center transition-all ${
                      paymentMethod === method.id
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <Icon className="text-xl mx-auto mb-1" />
                    <span className="text-xs">{method.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Form */}
          {paymentMethod === 'mobile' && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Money Number
              </label>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="e.g., 0788xxxxxx"
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Enter a Rwanda mobile money number such as 078XXXXXXXX
              </p>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                  placeholder="1234 5678 9012 3456"
                  className="input-field"
                  maxLength="19"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry
                  </label>
                  <input
                    type="text"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                    placeholder="MM/YY"
                    className="input-field"
                    maxLength="5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="password"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                    placeholder="123"
                    className="input-field"
                    maxLength="3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'cash' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                You'll pay {booking.amount.toLocaleString()} RWF in cash when the service is provided. 
                The provider will confirm payment upon completion.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePayment}
              disabled={processing}
              className="flex-1 btn-primary"
            >
              {processing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Processing...
                </span>
              ) : (
                'Confirm Payment'
              )}
            </button>
            <button
              onClick={onClose}
              disabled={processing}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
          <p className="text-xs text-center text-gray-500 mt-4">
            Payment status: {status}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
