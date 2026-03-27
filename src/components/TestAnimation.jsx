import React from 'react';
import { motion } from 'framer-motion';

const TestAnimation = () => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5 }}
      className="p-8 bg-primary-600 text-white rounded-lg text-center"
    >
      <h2 className="text-2xl font-bold">If you see me animated, it's working!</h2>
    </motion.div>
  );
};

export default TestAnimation;