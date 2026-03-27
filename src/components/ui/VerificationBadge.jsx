import React from 'react';
import { FaCheckCircle, FaIdCard, FaPhone, FaEnvelope } from 'react-icons/fa';

const VerificationBadge = ({ provider, type = 'full' }) => {
  const getVerificationLevel = () => {
    let level = 'basic';
    let score = 0;
    
    if (provider.emailVerified) score += 25;
    if (provider.phoneVerified) score += 25;
    if (provider.idVerified) score += 25;
    if (provider.backgroundChecked) score += 25;
    
    if (score >= 100) level = 'premium';
    else if (score >= 75) level = 'verified';
    else if (score >= 50) level = 'basic';
    else level = 'unverified';
    
    return { level, score };
  };

  const { level, score } = getVerificationLevel();

  const getBadgeColor = () => {
    switch(level) {
      case 'premium': return 'bg-green-600';
      case 'verified': return 'bg-blue-600';
      case 'basic': return 'bg-yellow-600';
      default: return 'bg-gray-400';
    }
  };

  const getBadgeText = () => {
    switch(level) {
      case 'premium': return 'Premium Verified';
      case 'verified': return 'Verified';
      case 'basic': return 'Basic Verified';
      default: return 'Unverified';
    }
  };

  if (type === 'simple') {
    return (
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-white text-xs ${getBadgeColor()}`}>
        <FaCheckCircle className="mr-1" />
        {getBadgeText()}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="font-semibold mb-3">Verification Status</h3>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Verification Score</span>
          <span className="font-bold">{score}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full ${getBadgeColor()}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Verification Items */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm">
            <FaEnvelope className="mr-2 text-gray-400" />
            Email
          </span>
          {provider.emailVerified ? (
            <FaCheckCircle className="text-green-600" />
          ) : (
            <span className="text-xs text-gray-400">Pending</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm">
            <FaPhone className="mr-2 text-gray-400" />
            Phone
          </span>
          {provider.phoneVerified ? (
            <FaCheckCircle className="text-green-600" />
          ) : (
            <span className="text-xs text-gray-400">Pending</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm">
            <FaIdCard className="mr-2 text-gray-400" />
            ID Verification
          </span>
          {provider.idVerified ? (
            <FaCheckCircle className="text-green-600" />
          ) : (
            <span className="text-xs text-gray-400">Pending</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm">
            <FaCheckCircle className="mr-2 text-gray-400" />
            Background Check
          </span>
          {provider.backgroundChecked ? (
            <FaCheckCircle className="text-green-600" />
          ) : (
            <span className="text-xs text-gray-400">Pending</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationBadge;