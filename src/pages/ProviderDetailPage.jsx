import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, 
  FaCheck, FaClock, FaShieldAlt, FaShare, 
  FaHeart
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import ChatButton from '../components/chat/ChatButton';
import ReviewForm from '../components/reviews/ReviewForm';
import BookingCalendar from '../components/booking/BookingCalendar';
import VerificationBadge from '../components/ui/VerificationBadge';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

// Mock data (enhanced)
const mockProviders = [
  {
    id: 1,
    name: 'Jean Claude',
    serviceType: 'plumber',
    rating: 4.8,
    reviewsCount: 124,
    location: 'Kigali, Rwanda',
    phone: '+250 788 123 456',
    email: 'jean.claude@example.com',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    description: 'Expert plumber with 10+ years experience. Specialized in pipe repair and installation.',
    hourlyRate: 5000,
    available: true,
    verified: true,
    experience: 10,
    completedJobs: 350,
    responseTime: '< 1 hour',
    emailVerified: true,
    phoneVerified: true,
    idVerified: true,
    backgroundChecked: true,
    languages: ['English', 'Kinyarwanda', 'Swahili'],
    qualifications: ['Certified Plumber', 'Pipe Fitting Expert', 'Emergency Repair'],
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
    ],
    reviews: [
      {
        id: 1,
        user: 'Alice Uwase',
        rating: 5,
        date: '2024-01-15',
        comment: 'Excellent work! Fixed my pipes quickly and professionally.',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg'
      },
      {
        id: 2,
        user: 'Peter Kamau',
        rating: 4,
        date: '2024-01-10',
        comment: 'Good service, fair price. Would recommend.',
        avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
      }
    ]
  },
  {
    id: 5,
    name: 'David Niyonshuti',
    serviceType: 'babysitter',
    rating: 4.8,
    reviewsCount: 67,
    location: 'Kigali, Rwanda',
    phone: '+250 788 567 890',
    email: 'david.niyonshuti@example.com',
    image: 'https://randomuser.me/api/portraits/men/5.jpg',
    description: 'Experienced babysitter with first aid certification. Loving and caring.',
    hourlyRate: 3000,
    available: true,
    verified: true,
    experience: 3,
    completedJobs: 145,
    responseTime: '< 30 min',
    emailVerified: true,
    phoneVerified: true,
    idVerified: true,
    backgroundChecked: true,
    languages: ['English', 'Kinyarwanda'],
    qualifications: ['First Aid Certified', 'Childcare Certified', 'CPR Training'],
    gallery: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e'
    ],
    reviews: [
      {
        id: 1,
        user: 'Marie Claire',
        rating: 5,
        date: '2024-02-01',
        comment: 'David is amazing with kids! Very patient and caring.',
        avatar: 'https://randomuser.me/api/portraits/women/3.jpg'
      }
    ]
  }
];

const ProviderDetailPage = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const found = mockProviders.find(p => p.id === parseInt(id));
      setProvider(found);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleBooking = (bookingData) => {
    if (!isAuthenticated) {
      toast.error('Please login to book a service');
      return;
    }
    toast.success('Booking confirmed! Check your email for details.');
  };

  const handleReviewSuccess = (review) => {
    setProvider(prev => ({
      ...prev,
      reviews: [review, ...prev.reviews],
      reviewsCount: prev.reviews.length + 1
    }));
    setShowReviewForm(false);
    toast.success('Thank you for your review!');
  };

  const handleSaveProvider = () => {
    if (!isAuthenticated) {
      toast.error('Please login to save providers');
      return;
    }
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Removed from saved' : 'Provider saved');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Provider Not Found</h2>
        <Link to="/providers" className="btn-primary">
          Back to Providers
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-8">
      <div className="container-custom">
        {/* Back Button & Actions */}
        <div className="flex justify-between items-center mb-6">
          <Link to="/providers" className="text-primary-600 hover:text-primary-700 flex items-center">
            ← Back to Providers
          </Link>
          <div className="flex gap-2">
            <button
              onClick={handleSaveProvider}
              className={`p-2 rounded-lg border transition ${
                isSaved 
                  ? 'bg-error-50 border-error-200 text-error-600' 
                  : 'border-neutral-200 hover:bg-primary-50'
              }`}
            >
              <FaHeart className={isSaved ? 'fill-current' : ''} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 border border-neutral-200 rounded-lg hover:bg-primary-50 transition"
            >
              <FaShare />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-white p-6"
            >
              <div className="flex items-start gap-6">
                <div className="relative">
                  <img 
                    src={provider.image} 
                    alt={provider.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary-100"
                  />
                  {provider.available && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-success-500 rounded-full border-2 border-white"></span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{provider.name}</h1>
                    {provider.verified && (
                      <span className="badge-success">
                        <FaCheck className="mr-1" /> Verified
                      </span>
                    )}
                  </div>
                  <p className="text-primary-600 font-medium mb-2 capitalize">
                    {provider.serviceType}
                  </p>
                  <div className="flex items-center mb-2">
                    <div className="flex text-warning-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < Math.floor(provider.rating) ? '' : 'text-gray-300'} />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {provider.rating} ({provider.reviewsCount ?? provider.reviews.length} reviews)
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-gray-400" />
                    <span>{provider.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* About Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-white p-6"
            >
              <h2 className="text-xl font-bold mb-4">About {provider.name}</h2>
              <p className="text-gray-600 mb-4">{provider.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{provider.experience}+</p>
                  <p className="text-xs text-gray-600">Years</p>
                </div>
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{provider.completedJobs}</p>
                  <p className="text-xs text-gray-600">Jobs</p>
                </div>
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{provider.responseTime}</p>
                  <p className="text-xs text-gray-600">Response</p>
                </div>
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{provider.hourlyRate.toLocaleString()}</p>
                  <p className="text-xs text-gray-600">RWF/Hour</p>
                </div>
              </div>

              {/* Languages & Qualifications */}
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.languages.map(lang => (
                    <span key={lang} className="px-3 py-1 bg-neutral-100 rounded-full text-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold mb-2">Qualifications</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.qualifications.map(qual => (
                    <span key={qual} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                      {qual}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Gallery */}
            {provider.gallery && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card-white p-6"
              >
                <h2 className="text-xl font-bold mb-4">Work Gallery</h2>
                <div className="grid grid-cols-3 gap-4">
                  {provider.gallery.map((image, index) => (
                    <div 
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className="cursor-pointer overflow-hidden rounded-lg"
                    >
                      <img 
                        src={image} 
                        alt={`Work ${index + 1}`}
                        className="w-full h-32 object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Reviews */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card-white p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Customer Reviews</h2>
                {isAuthenticated && user?.role === 'customer' && (
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="btn-outline text-sm"
                  >
                    Write a Review
                  </button>
                )}
              </div>

              {showReviewForm && (
                <div className="mb-6">
                  <ReviewForm 
                    providerId={provider.id}
                    onSuccess={handleReviewSuccess}
                  />
                </div>
              )}

              <div className="space-y-4">
                {provider.reviews.map(review => (
                  <div key={review.id} className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex items-start gap-3">
                      <img 
                        src={review.avatar} 
                        alt={review.user}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-semibold">{review.user}</h3>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <div className="flex text-warning-400 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className={i < review.rating ? '' : 'text-gray-300'} size={14} />
                          ))}
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Calendar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <BookingCalendar 
                provider={provider}
                onBook={handleBooking}
              />
            </motion.div>

            {/* Verification Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <VerificationBadge provider={provider} />
            </motion.div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card-white p-6"
            >
              <h2 className="text-xl font-bold mb-4">Contact</h2>
              <div className="space-y-3">
                <a href={`tel:${provider.phone}`} className="flex items-center text-gray-600 hover:text-primary-600">
                  <FaPhone className="mr-3 text-gray-400" />
                  {provider.phone}
                </a>
                <a href={`mailto:${provider.email}`} className="flex items-center text-gray-600 hover:text-primary-600">
                  <FaEnvelope className="mr-3 text-gray-400" />
                  {provider.email}
                </a>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                <button className="p-2 border border-neutral-200 rounded-lg hover:bg-primary-50 transition">
                  <FaPhone className="mx-auto text-primary-600" />
                  <span className="text-xs">Call</span>
                </button>
                <button className="p-2 border border-neutral-200 rounded-lg hover:bg-primary-50 transition">
                  <FaEnvelope className="mx-auto text-primary-600" />
                  <span className="text-xs">Email</span>
                </button>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card-white p-6"
            >
              <h2 className="text-xl font-bold mb-4">Hafi Guarantee</h2>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FaShieldAlt className="text-success-600 mr-3" />
                  <span className="text-sm text-gray-600">Verified professionals</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="text-success-600 mr-3" />
                  <span className="text-sm text-gray-600">Quick response time</span>
                </div>
                <div className="flex items-center">
                  <FaStar className="text-success-600 mr-3" />
                  <span className="text-sm text-gray-600">Satisfaction guaranteed</span>
                </div>
              </div>

              {/* Insurance Badge */}
              <div className="mt-4 p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-700">
                  ⚡ This provider is covered by Hafi's insurance policy up to 1,000,000 RWF
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Chat Button */}
      {provider && (
        <ChatButton 
          providerId={provider.id}
          providerName={provider.name}
        />
      )}

      {/* Image Modal (simplified) */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img 
            src={provider.gallery[selectedImage]} 
            alt="Gallery"
            className="max-w-4xl max-h-[90vh] object-contain"
          />
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-2xl"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default ProviderDetailPage;
