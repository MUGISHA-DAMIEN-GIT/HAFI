 
import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheckCircle } from 'react-icons/fa';

const ProviderCardFeatured = ({ provider }) => {
  const {
    id = 1,
    name = "David Niyonshuti",
    serviceType = "Babysitter",
    rating = 4.8,
    reviews = 67,
    location = "Kigali, Rwanda",
    description = "Experienced babysitter with first aid certification. Loving and caring.",
    hourlyRate = 3000,
    image = "https://randomuser.me/api/portraits/men/5.jpg",
    badges = ["Top Rated", "Quick Responder", "ID Verified"]
  } = provider || {};

  return (
    <div className="relative bg-white rounded-xl shadow-lg overflow-hidden border-2 border-primary-200 hover:shadow-xl transition">
      {/* Featured Ribbon */}
      <div className="absolute top-0 right-0 bg-secondary-500 text-white px-12 py-1 transform rotate-45 translate-x-8 translate-y-4 text-sm font-semibold shadow-lg">
        FEATURED
      </div>

      <div className="p-6">
        {/* Header with Image */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary-100">
            <img src={image} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold text-gray-900">
                {name}
              </h3>
              <FaCheckCircle className="text-primary-600" size={20} />
            </div>
            <p className="text-primary-600 font-medium">{serviceType}</p>
            <div className="flex items-center mt-1">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} 
                    size={14}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">{rating} ({reviews} reviews)</span>
            </div>
          </div>
        </div>

        {/* Location & Rate */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center text-gray-600">
            <FaMapMarkerAlt className="mr-2 text-gray-400" />
            <span>{location}</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary-600">{hourlyRate.toLocaleString()} RWF</span>
            <span className="text-sm text-gray-500">/hour</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4">{description}</p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {badges.map((badge, index) => (
            <span 
              key={index} 
              className="px-3 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Link 
            to={`/providers/${id}`}
            className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 text-center"
          >
            View Full Profile
          </Link>
          <button className="flex-1 border-2 border-primary-600 text-primary-600 px-4 py-2 rounded-lg hover:bg-primary-50">
            Contact Now
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
          <button className="text-sm text-gray-600 hover:text-primary-600 flex items-center">
            <FaPhone className="mr-1" size={12} /> Call
          </button>
          <button className="text-sm text-gray-600 hover:text-primary-600 flex items-center">
            <FaEnvelope className="mr-1" size={12} /> Message
          </button>
          <button className="text-sm text-gray-600 hover:text-primary-600">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProviderCardFeatured;