 
import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheckCircle } from 'react-icons/fa';

const ProviderCard = ({ provider }) => {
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
    verified = true,
    available = true
  } = provider || {};

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Provider Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        {verified && (
          <span className="absolute top-2 right-2 bg-primary-600 text-white px-2 py-1 rounded-full text-xs flex items-center">
            <FaCheckCircle className="mr-1" size={12} />
            Verified
          </span>
        )}
        {!available && (
          <span className="absolute bottom-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
            Unavailable
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name & Service */}
        <h3 className="text-xl font-semibold text-gray-900 mb-1">
          {name}
        </h3>
        <p className="text-primary-600 font-medium mb-2 capitalize">
          {serviceType}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <FaStar 
                key={i} 
                className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} 
                size={16}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {rating} ({reviews} reviews)
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-3">
          <FaMapMarkerAlt className="mr-2 text-gray-400" size={14} />
          <span className="text-sm">{location}</span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Price */}
        <div className="mb-4">
          <span className="text-2xl font-bold text-primary-600">{hourlyRate.toLocaleString()} RWF</span>
          <span className="text-sm text-gray-500">/hour</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link 
            to={`/providers/${id}`}
            className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 text-center"
          >
            View Profile
          </Link>
          <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
            <FaPhone className="text-primary-600" />
          </button>
          <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
            <FaEnvelope className="text-primary-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;