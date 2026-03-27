import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaUserSecret, 
  FaCookieBite, 
  FaMobile,
  FaEnvelope,
  FaLock
} from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';

const PrivacyPage = () => {
  const lastUpdated = 'March 15, 2024';

  const sections = [
    {
      icon: FaUserSecret,
      title: 'Information We Collect',
      content: 'We collect information to provide better services to all our users. This includes:',
      list: [
        'Personal information (name, email, phone number)',
        'Payment information (processed securely through our partners)',
        'Location information (for service matching)',
        'Usage data (how you interact with our platform)',
        'Device information (browser type, IP address)'
      ]
    },
    {
      icon: FaShieldAlt,
      title: 'How We Use Your Information',
      content: 'We use the information we collect to:',
      list: [
        'Provide and improve our services',
        'Match you with suitable service providers',
        'Process payments and bookings',
        'Send important updates and notifications',
        'Prevent fraud and enhance security',
        'Analyze usage patterns to improve user experience'
      ]
    },
    {
      icon: FaCookieBite,
      title: 'Cookies and Tracking',
      content: 'We use cookies and similar technologies to track activity on our service and hold certain information. Cookies are files with small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
    },
    {
      icon: FaMobile,
      title: 'Data Security',
      content: 'The security of your data is important to us. We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.'
    },
    {
      icon: FaEnvelope,
      title: 'Third-Party Services',
      content: 'We may employ third-party companies and individuals due to the following reasons:',
      list: [
        'To facilitate our Service',
        'To provide the Service on our behalf',
        'To perform Service-related services',
        'To assist us in analyzing how our Service is used'
      ]
    },
    {
      icon: FaLock,
      title: 'Your Data Protection Rights',
      content: 'You have the following data protection rights:',
      list: [
        'The right to access your personal data',
        'The right to rectification of inaccurate data',
        'The right to erasure of your data',
        'The right to restrict processing',
        'The right to data portability',
        'The right to object to processing'
      ]
    }
  ];

  return (
    <>
      <SEOHead 
        title="Privacy Policy - Hafi Services"
        description="Learn how Hafi Services collects, uses, and protects your personal information. Our commitment to your privacy and data security."
        keywords="privacy policy, data protection, personal information, privacy rights"
      />

      <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen py-12">
        <div className="container-custom max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block p-4 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
              <FaShieldAlt className="text-4xl text-primary-600 dark:text-primary-400" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Last Updated: {lastUpdated}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto mt-4"></div>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8"
          >
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              At Hafi Services, we take your privacy seriously. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website or use our services. 
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, 
              please do not access the site.
            </p>
          </motion.div>

          {/* Privacy Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                        <Icon className="text-2xl text-white" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        {section.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {section.content}
                      </p>
                      {section.list && (
                        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                          {section.list.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl shadow-lg p-8 text-white"
          >
            <h2 className="text-2xl font-bold mb-4">Contact Us About Privacy</h2>
            <p className="mb-6 opacity-90">
              If you have questions or concerns about our privacy practices, please contact our Data Protection Officer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:shadow-lg transition inline-block text-center"
              >
                Contact Privacy Officer
              </Link>
              <a
                href="mailto:privacy@hafiservices.rw"
                className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition inline-block text-center"
              >
                privacy@hafiservices.rw
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPage;