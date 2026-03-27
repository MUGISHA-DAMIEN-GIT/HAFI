import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, content, rating, image } = testimonial;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all relative group"
    >
      <FaQuoteLeft className="absolute top-4 right-4 text-4xl text-gray-200 dark:text-gray-700 group-hover:text-primary-100 dark:group-hover:text-primary-900 transition-colors" />
      
      {/* Rating */}
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{content}"</p>

      {/* Author */}
      <div className="flex items-center space-x-3">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{name}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;