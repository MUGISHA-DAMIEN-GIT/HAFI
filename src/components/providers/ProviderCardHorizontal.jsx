 
import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const ProviderCardHorizontal = ({ provider }) => {
  const {
    id = 1,
    name = "David Niyonshuti",
    serviceType = "Babysitter",
    rating = 4.8,
    reviews = 67,
    location = "Kigali, Rwanda",
    hourlyRate = 3000,
    image = "https://randomuser.me/api/portraits/men/5.jpg",
    available = true
  } = provider || {};

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row hover:shadow-lg transition">
      {/* Image */}
      <div className="sm:w-1/3 h-48 sm:h-auto relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
        {!available && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
            Unavailable
          </span>
        )}
      </div>

      {/* Content */}
      <div className="sm:w-2/3 p-6">
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {name}
                </h3>
                <p className="text-primary-600 font-medium">
                  {serviceType}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">{hourlyRate.toLocaleString()} RWF</div>
                <div className="text-sm text-gray-500">per hour</div>
              </div>
            </div>

            {/* Rating & Location */}
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center">
                <div className="flex mr-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} 
                      size={14}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {rating} ({reviews})
                </span>
              </div>
              <div className="flex items-center text-gray-500">
                <FaMapMarkerAlt size={12} className="mr-1" />
                <span className="text-sm">{location}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-4">
              <Link 
                to={`/providers/${id}`}
                className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 text-center"
              >
                View Profile
              </Link>
              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                <FaPhone className="text-primary-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderCardHorizontal;