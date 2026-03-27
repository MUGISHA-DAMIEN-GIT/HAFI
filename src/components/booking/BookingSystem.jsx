import React, { useState, useEffect } from 'react';
import { format, addDays, isBefore, startOfToday } from 'date-fns';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaUser, FaPhone, FaWhatsapp } from 'react-icons/fa';
import api from '../api';
import toast from 'react-hot-toast';

const BookingSystem = ({ worker, customer, onBookingComplete }) => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    workerId: worker?.id,
    customerId: customer?.id,
    serviceDate: '',
    serviceTime: '',
    duration: 2,
    address: '',
    description: '',
    estimatedPrice: 0,
    urgent: false
  });
  
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  const today = startOfToday();
  const next14Days = [...Array(14)].map((_, i) => addDays(today, i));

  // Fetch worker availability
  useEffect(() => {
    if (bookingData.serviceDate) {
      fetchAvailability(bookingData.serviceDate);
    }
  }, [bookingData.serviceDate]);

  const fetchAvailability = async (date) => {
    try {
      const response = await api.get(`/workers/${worker.id}/availability`, {
        params: { date }
      });
      setAvailableSlots(response.data.slots);
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const calculatePrice = () => {
    const baseRate = worker.hourlyRate || 5000;
    let total = baseRate * bookingData.duration;
    
    if (bookingData.urgent) {
      total *= 1.25; // 25% extra for urgent
    }
    
    if (bookingData.duration > 4) {
      total *= 0.9; // 10% discount for long jobs
    }
    
    return total;
  };

  const handleDateSelect = (date) => {
    setBookingData({ ...bookingData, serviceDate: date, serviceTime: '' });
  };

  const handleTimeSelect = (time) => {
    setBookingData({ ...bookingData, serviceTime: time });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const finalBooking = {
        ...bookingData,
        estimatedPrice: calculatePrice(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const response = await api.post('/bookings', finalBooking);
      
      toast.success('Booking request sent!');
      onBookingComplete?.(response.data);
      
      // Send WhatsApp notification
      const message = `New booking request from ${customer.name} for ${format(new Date(bookingData.serviceDate), 'dd MMM yyyy')} at ${bookingData.serviceTime}`;
      window.open(`https://wa.me/${worker.phone}?text=${encodeURIComponent(message)}`);
      
    } catch (error) {
      toast.error('Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden">
      {/* Progress Steps */}
      <div className="bg-primary-600 px-6 py-4">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {['Select Date & Time', 'Job Details', 'Confirm & Pay'].map((label, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step > i + 1 ? 'bg-green-500' : step === i + 1 ? 'bg-white text-primary-600' : 'bg-primary-400'
              } text-white font-bold`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className="ml-2 text-white text-sm hidden md:block">{label}</span>
              {i < 2 && <div className="w-16 h-0.5 mx-2 bg-primary-400"></div>}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Step 1: Date & Time Selection */}
        {step === 1 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Select Service Date & Time</h3>
            
            {/* Date Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <FaCalendar className="inline mr-2" />
                Choose a date
              </label>
              <div className="grid grid-cols-7 gap-2">
                {next14Days.map((date) => (
                  <button
                    key={date.toString()}
                    onClick={() => handleDateSelect(date)}
                    className={`p-3 text-center rounded-lg border transition ${
                      bookingData.serviceDate?.toDateString() === date.toDateString()
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'border-gray-200 hover:border-primary-600 hover:bg-primary-50'
                    }`}
                  >
                    <div className="text-xs">{format(date, 'EEE')}</div>
                    <div className="text-lg font-bold">{format(date, 'd')}</div>
                    <div className="text-xs">{format(date, 'MMM')}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {bookingData.serviceDate && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <FaClock className="inline mr-2" />
                  Available time slots
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => handleTimeSelect(slot)}
                      className={`p-3 text-center rounded-lg border transition ${
                        bookingData.serviceTime === slot
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'border-gray-200 hover:border-primary-600'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Duration */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Estimated duration (hours)
              </label>
              <select
                value={bookingData.duration}
                onChange={(e) => setBookingData({...bookingData, duration: parseInt(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
                <option value="4">4 hours</option>
                <option value="6">6 hours</option>
                <option value="8">8 hours</option>
              </select>
            </div>

            {/* Urgent Option */}
            <label className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                checked={bookingData.urgent}
                onChange={(e) => setBookingData({...bookingData, urgent: e.target.checked})}
                className="rounded text-primary-600"
              />
              <span className="text-sm">Urgent (25% extra, priority service)</span>
            </label>
          </div>
        )}

        {/* Step 2: Job Details */}
        {step === 2 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Job Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="inline mr-2" />
                  Service Address
                </label>
                <input
                  type="text"
                  value={bookingData.address}
                  onChange={(e) => setBookingData({...bookingData, address: e.target.value})}
                  placeholder="Enter your full address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description
                </label>
                <textarea
                  value={bookingData.description}
                  onChange={(e) => setBookingData({...bookingData, description: e.target.value})}
                  rows="4"
                  placeholder="Describe the job in detail..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div className="bg-primary-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Price Estimate</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base rate ({worker.hourlyRate} RWF × {bookingData.duration}h)</span>
                    <span>{worker.hourlyRate * bookingData.duration} RWF</span>
                  </div>
                  {bookingData.urgent && (
                    <div className="flex justify-between text-orange-600">
                      <span>Urgent service (25%)</span>
                      <span>+{worker.hourlyRate * bookingData.duration * 0.25} RWF</span>
                    </div>
                  )}
                  {bookingData.duration > 4 && (
                    <div className="flex justify-between text-green-600">
                      <span>Long job discount (10%)</span>
                      <span>-{worker.hourlyRate * bookingData.duration * 0.1} RWF</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total Estimate</span>
                    <span className="text-primary-600">{calculatePrice()} RWF</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  *Final price may vary based on actual work required
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirm & Pay */}
        {step === 3 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Confirm Booking</h3>
            
            <div className="border rounded-lg p-4 mb-4">
              <h4 className="font-semibold mb-3">Booking Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Worker:</span>
                  <span className="font-medium">{worker.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">{worker.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">
                    {format(new Date(bookingData.serviceDate), 'dd MMMM yyyy')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{bookingData.serviceTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{bookingData.duration} hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Address:</span>
                  <span className="font-medium">{bookingData.address}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button className="p-3 border rounded-lg text-center hover:bg-gray-50">
                  <img src="/mtn-logo.png" alt="MTN" className="h-8 mx-auto mb-1" />
                  <span className="text-xs">Mobile Money</span>
                </button>
                <button className="p-3 border rounded-lg text-center hover:bg-gray-50">
                  <img src="/airtel-logo.png" alt="Airtel" className="h-8 mx-auto mb-1" />
                  <span className="text-xs">Airtel Money</span>
                </button>
                <button className="p-3 border rounded-lg text-center hover:bg-gray-50">
                  <span className="text-2xl mb-1">💳</span>
                  <span className="text-xs">Card</span>
                </button>
              </div>
            </div>

            {/* Contact Preference */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Preference
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="radio" name="contact" className="text-primary-600" defaultChecked />
                  <FaPhone className="text-gray-600" />
                  <span className="text-sm">Phone</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="contact" className="text-primary-600" />
                  <FaWhatsapp className="text-green-600" />
                  <span className="text-sm">WhatsApp</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6 pt-4 border-t">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && (!bookingData.serviceDate || !bookingData.serviceTime)}
              className="ml-auto px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="ml-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              {loading ? 'Processing...' : 'Confirm Booking'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;