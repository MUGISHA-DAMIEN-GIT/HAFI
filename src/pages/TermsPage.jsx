import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGavel, FaShieldAlt, FaUserLock, FaFileContract } from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';

const TermsPage = () => {
  const lastUpdated = 'March 15, 2024';

  const sections = [
    {
      icon: FaFileContract,
      title: '1. Acceptance of Terms',
      content: `By accessing or using Hafi Services, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not access or use our services. These terms apply to all visitors, users, and others who access or use our service.`
    },
    {
      icon: FaUserLock,
      title: '2. User Accounts',
      content: `When you create an account with us, you must provide accurate, complete, and current information. You are responsible for safeguarding the password and for all activities that occur under your account. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.`,
      list: [
        'You must be at least 18 years old to use our services',
        'You are responsible for maintaining the security of your account',
        'You are responsible for all content posted under your account',
        'We reserve the right to terminate accounts that violate our terms'
      ]
    },
    {
      icon: FaGavel,
      title: '3. Services and Bookings',
      content: `Hafi Services provides a platform connecting service providers with customers. We are not directly involved in the actual service delivery. The quality of services provided is the responsibility of the individual service provider.`,
      list: [
        'All service providers are independently verified',
        'Payments are processed securely through our platform',
        'Cancellation policies apply as outlined in each booking',
        'Disputes should be reported within 48 hours of service completion'
      ]
    },
    {
      icon: FaShieldAlt,
      title: '4. Payments and Fees',
      content: `We strive to be transparent about our fees. Service providers agree to pay a commission on completed jobs. Customers pay the displayed service rates. All payments are processed securely through our payment partners.`,
      list: [
        'All prices are in Rwandan Francs (RWF)',
        'Payment is required at the time of booking for online payments',
        'Refunds are processed according to our refund policy',
        'We use industry-standard encryption for all transactions'
      ]
    },
    {
      icon: FaShieldAlt,
      title: '5. User Conduct',
      content: `You agree not to engage in any of the following prohibited activities:`,
      list: [
        'Violating any laws or regulations',
        'Impersonating any person or entity',
        'Interfering with the proper functioning of the platform',
        'Harassing, abusing, or harming others',
        'Using the platform for any illegal purposes',
        'Attempting to bypass our security measures'
      ]
    },
    {
      icon: FaShieldAlt,
      title: '6. Intellectual Property',
      content: `The Hafi Services platform, including its original content, features, and functionality, is owned by Hafi Services and is protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.`
    },
    {
      icon: FaShieldAlt,
      title: '7. Limitation of Liability',
      content: `In no event shall Hafi Services, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:`,
      list: [
        'Your use or inability to use the service',
        'Any conduct or content of any third party on the service',
        'Any content obtained from the service',
        'Unauthorized access, use or alteration of your transmissions or content'
      ]
    },
    {
      icon: FaShieldAlt,
      title: '8. Indemnification',
      content: `You agree to defend, indemnify and hold harmless Hafi Services and its licensee and licensors, and their employees, contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney's fees), resulting from or arising out of:`,
      list: [
        'Your use and access of the service',
        'Your violation of any term of these Terms',
        'Your violation of any third-party right',
        'Any claim that your content caused damage to a third party'
      ]
    },
    {
      icon: FaShieldAlt,
      title: '9. Changes to Terms',
      content: `We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.`
    }
  ];

  return (
    <>
      <SEOHead 
        title="Terms of Service - Hafi Services"
        description="Read our Terms of Service to understand the rules and guidelines for using Hafi Services platform."
        keywords="terms of service, terms and conditions, legal, user agreement"
      />

      <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen py-12">
        <div className="container-custom max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Terms of Service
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
              Welcome to Hafi Services. These Terms of Service govern your use of our website and services. 
              By accessing or using Hafi Services, you agree to be bound by these terms. Please read them carefully.
            </p>
          </motion.div>

          {/* Terms Sections */}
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
            <h2 className="text-2xl font-bold mb-4">Questions About Our Terms?</h2>
            <p className="mb-6 opacity-90">
              If you have any questions about these Terms, please contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:shadow-lg transition inline-block text-center"
              >
                Contact Us
              </Link>
              <Link
                to="/privacy"
                className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition inline-block text-center"
              >
                Read Privacy Policy
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default TermsPage;