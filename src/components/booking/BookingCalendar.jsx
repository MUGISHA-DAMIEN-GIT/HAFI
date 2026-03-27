import React, { useState } from 'react';
import { format, addDays, isBefore, startOfToday } from 'date-fns';
import { FaClock, FaCalendarAlt } from 'react-icons/fa';
import PaymentModal from '../payment/PaymentModal';
import toast from 'react-hot-toast';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';

const BookingCalendar = ({ provider, onBook }) => {
  const { isAuthenticated } = useAuth();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(false);

  const today = startOfToday();
  const next7Days = [...Array(7)].map((_, i) => addDays(today, i));

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '14:00', '15:00', '16:00', '17:00'
  ];

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleContinue = () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select date and time');
      return;
    }

    if (!isAuthenticated) {
      toast.error('Please login to continue with booking');
      return;
    }

    setLoadingQuote(true);
    api.post('/bookings/preview', {
      providerId: provider.id,
      duration: 4,
      hourlyRate: provider.hourlyRate,
      urgent: false,
    })
      .then((response) => {
        const quote = response.data.data;
        const booking = {
          providerId: provider.id,
          providerName: provider.name,
          date: format(selectedDate, 'yyyy-MM-dd'),
          time: selectedTime,
          duration: 4,
          amount: quote.totalAmount,
          grossAmount: quote.grossAmount,
          platformFee: quote.platformFee,
          providerPayout: quote.providerPayout,
          service: provider.serviceType,
          paymentStatus: 'pending',
        };

        setBookingDetails(booking);
        setShowPayment(true);
      })
      .catch((error) => {
        console.error('Error generating booking quote:', error);
        toast.error('Failed to calculate booking total');
      })
      .finally(() => setLoadingQuote(false));
  };

  const handlePaymentSuccess = async (paymentData) => {
    try {
      const response = await api.post('/bookings', {
        providerId: bookingDetails.providerId,
        serviceDate: bookingDetails.date,
        serviceTime: bookingDetails.time,
        duration: bookingDetails.duration,
        serviceType: bookingDetails.service,
        paymentMethod: paymentData.paymentMethod,
        address: 'Customer address to be confirmed',
        description: `Booking for ${bookingDetails.service}`,
      });

      onBook?.({
        ...bookingDetails,
        bookingId: response.data.data.id,
        paymentId: paymentData.id,
        paymentStatus: paymentData.status,
        status: 'confirmed',
      });
      setShowPayment(false);
      toast.success('Booking confirmed! Check your dashboard for details.');
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error(error.response?.data?.message || 'Failed to create booking');
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Book {provider.name}</h3>
        
        {/* Date Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <FaCalendarAlt className="inline mr-2" />
            Select Date
          </label>
          <div className="grid grid-cols-4 gap-2">
            {next7Days.map((date) => (
              <button
                key={date.toString()}
                onClick={() => handleDateSelect(date)}
                className={`p-3 text-center rounded-lg border transition-all ${
                  selectedDate?.toDateString() === date.toDateString()
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'border-gray-300 hover:border-primary-600 hover:bg-primary-50'
                }`}
              >
                <div className="text-xs">
                  {format(date, 'EEE')}
                </div>
                <div className="text-lg font-bold">
                  {format(date, 'd')}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        {selectedDate && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <FaClock className="inline mr-2" />
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(time)}
                  className={`p-2 text-center rounded-lg border transition-all ${
                    selectedTime === time
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'border-gray-300 hover:border-primary-600 hover:bg-primary-50'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price Summary */}
        {selectedDate && selectedTime && (
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h4 className="font-semibold mb-2">Booking Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-medium">
                  {format(selectedDate, 'MMMM d, yyyy')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-medium">4 hours (minimum)</span>
              </div>
              <div className="flex justify-between border-t pt-2 mt-2">
                <span className="font-bold">Estimated total:</span>
                <span className="font-bold text-primary-600">{(provider.hourlyRate * 4).toLocaleString()} RWF</span>
              </div>
            </div>
          </div>
        )}

        {/* Book Button */}
        <button
          onClick={handleContinue}
          disabled={!selectedDate || !selectedTime || loadingQuote}
          className="btn-primary w-full"
        >
          {loadingQuote ? 'Preparing Payment...' : 'Continue to Payment'}
        </button>
      </div>

      {/* Payment Modal */}
      {showPayment && bookingDetails && (
        <PaymentModal
          booking={bookingDetails}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </>
  );
};

export default BookingCalendar;
