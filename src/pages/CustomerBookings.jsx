import React, { useState, useEffect } from 'react';
import { FaCalendarCheck, FaClock, FaMapMarkerAlt, FaUser, FaStar, FaPhone, FaWhatsapp } from 'react-icons/fa';
import api from '../api';
import { format } from 'date-fns';

const CustomerBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/customer');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredBookings = bookings.filter(b => 
    filter === 'all' ? true : b.status === filter
  );

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-custom py-8">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'accepted', 'completed', 'cancelled'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg capitalize ${
              filter === status 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.map(booking => (
          <div key={booking.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{booking.worker.name}</h3>
                <p className="text-primary-600">{booking.worker.category}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(booking.status)}`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <FaCalendarCheck className="text-primary-600" />
                <span>{format(new Date(booking.serviceDate), 'dd MMMM yyyy')}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <FaClock className="text-primary-600" />
                <span>{booking.serviceTime} ({booking.duration} hours)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <FaMapMarkerAlt className="text-primary-600" />
                <span>{booking.address}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <FaUser className="text-primary-600" />
                <span>{booking.worker.phone}</span>
              </div>
            </div>

            <div className="border-t pt-4 flex justify-between items-center">
              <div>
                <span className="text-sm text-gray-500">Total Price</span>
                <p className="text-2xl font-bold text-primary-600">{booking.price} RWF</p>
              </div>
              
              <div className="flex gap-2">
                <button className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                  <FaWhatsapp size={20} />
                </button>
                <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                  <FaPhone size={20} />
                </button>
                {booking.status === 'pending' && (
                  <button 
                    onClick={() => cancelBooking(booking.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Cancel
                  </button>
                )}
                {booking.status === 'completed' && (
                  <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                    <FaStar className="inline mr-1" /> Leave Review
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredBookings.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No bookings found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerBookings;