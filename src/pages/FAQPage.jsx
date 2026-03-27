import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaQuestionCircle, 
  FaSearch, 
  FaChevronDown,
  FaUser,
  FaBriefcase,
  FaCreditCard,
  FaShieldAlt,
  FaClock,
  FaStar
} from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';
import { Link } from 'react-router-dom';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');
  const [openItems, setOpenItems] = useState({});

  const categories = [
    { id: 'general', name: 'General', icon: FaQuestionCircle },
    { id: 'customers', name: 'For Customers', icon: FaUser },
    { id: 'providers', name: 'For Providers', icon: FaBriefcase },
    { id: 'payments', name: 'Payments', icon: FaCreditCard },
    { id: 'safety', name: 'Safety & Trust', icon: FaShieldAlt },
    { id: 'bookings', name: 'Bookings', icon: FaClock },
  ];

  const faqs = {
    general: [
      {
        question: 'What is Hafi Services?',
        answer: 'Hafi Services is a platform that connects Kigali residents with trusted, verified local service providers. We offer a wide range of services including plumbing, electrical work, cleaning, babysitting, and more.'
      },
      {
        question: 'How do I get started?',
        answer: 'Simply create an account, browse through our verified providers, and book the service you need. You can search by category, read reviews, and compare providers before making your choice.'
      },
      {
        question: 'Is Hafi Services available in my area?',
        answer: 'We currently operate in Kigali and surrounding areas. We\'re working on expanding to other cities in Rwanda soon!'
      },
      {
        question: 'How are providers verified?',
        answer: 'All providers go through a rigorous verification process including identity verification, background checks, and skill assessments. We also continuously monitor their performance through customer reviews.'
      }
    ],
    customers: [
      {
        question: 'How do I find a service provider?',
        answer: 'You can browse providers by category, use our search feature, or filter by rating, price, and availability. Each provider has a detailed profile with reviews, photos, and pricing information.'
      },
      {
        question: 'How do I book a service?',
        answer: 'Once you find a provider you like, select your preferred date and time, provide any specific requirements, and confirm your booking. You\'ll receive a confirmation immediately.'
      },
      {
        question: 'Can I cancel or reschedule a booking?',
        answer: 'Yes, you can cancel or reschedule bookings up to 24 hours before the scheduled time without any penalty. Cancellations within 24 hours may be subject to a small fee.'
      },
      {
        question: 'What if I\'m not satisfied with the service?',
        answer: 'Customer satisfaction is our priority. If you\'re not happy with the service, please contact us within 48 hours and we\'ll work with you and the provider to resolve the issue.'
      }
    ],
    providers: [
      {
        question: 'How do I become a provider?',
        answer: 'Click on "Register as Provider" and fill out the application form. We\'ll review your application, verify your credentials, and get back to you within 2-3 business days.'
      },
      {
        question: 'What are the requirements to join?',
        answer: 'You need valid identification, proof of qualifications/certifications, a clean background check, and relevant experience in your field. Some categories may have additional requirements.'
      },
      {
        question: 'How much does it cost to join?',
        answer: 'Joining Hafi Services is free! We charge a small commission on completed jobs. This helps us maintain platform quality and provide support services.'
      },
      {
        question: 'How do I get paid?',
        answer: 'Payments are processed through our secure platform and transferred to your account within 3-5 business days after job completion. You can track your earnings in your dashboard.'
      }
    ],
    payments: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept mobile money (MTN, Airtel), credit/debit cards, and cash on service. Online payments are processed securely through our platform.'
      },
      {
        question: 'Is it safe to pay online?',
        answer: 'Absolutely! We use industry-standard encryption and security measures to protect your payment information. Your financial data is never stored on our servers.'
      },
      {
        question: 'When am I charged?',
        answer: 'For online payments, you\'re charged at the time of booking. The payment is held securely and released to the provider after service completion.'
      },
      {
        question: 'Can I get a refund?',
        answer: 'Refunds are handled on a case-by-case basis. If you\'re unsatisfied with a service, contact our support team within 48 hours and we\'ll investigate.'
      }
    ],
    safety: [
      {
        question: 'How do you verify providers?',
        answer: 'We verify provider identities through government-issued ID, conduct background checks, and validate their professional qualifications. We also monitor reviews and ratings.'
      },
      {
        question: 'What if I feel unsafe?',
        answer: 'Your safety is our priority. If you ever feel unsafe, please contact our emergency support immediately. We have a 24/7 support team ready to help.'
      },
      {
        question: 'Are providers insured?',
        answer: 'Many of our providers carry their own insurance. We also provide additional coverage for verified providers to protect both parties during service delivery.'
      }
    ],
    bookings: [
      {
        question: 'How far in advance should I book?',
        answer: 'We recommend booking at least 24-48 hours in advance for best availability. However, you can also find providers available for immediate service.'
      },
      {
        question: 'What if the provider is late?',
        answer: 'Providers are expected to arrive on time. If they\'re running late, they should notify you. If a provider is significantly late, please contact our support team.'
      },
      {
        question: 'Can I book recurring services?',
        answer: 'Yes! Many customers book regular services like cleaning or babysitting. You can set up recurring bookings with your preferred provider.'
      }
    ]
  };

  const toggleItem = (categoryId, index) => {
    setOpenItems(prev => ({
      ...prev,
      [`${categoryId}-${index}`]: !prev[`${categoryId}-${index}`]
    }));
  };

  const filteredFaqs = Object.entries(faqs).reduce((acc, [categoryId, categoryFaqs]) => {
    if (searchTerm) {
      const filtered = categoryFaqs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filtered.length > 0) {
        acc[categoryId] = filtered;
      }
    } else {
      acc[categoryId] = categoryFaqs;
    }
    return acc;
  }, {});

  return (
    <>
      <SEOHead 
        title="FAQ - Frequently Asked Questions | Hafi Services"
        description="Find answers to common questions about Hafi Services. Learn about booking, payments, safety, and how to become a provider."
        keywords="FAQ, frequently asked questions, help, support, booking help, payment help"
      />

      <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
              alt="FAQ Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 to-secondary-900/95"></div>
          </div>

          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-white max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Find answers to common questions about Hafi Services
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-gray-300 focus:outline-none focus:border-primary-400"
                />
                <FaSearch className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white/60" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="container-custom">
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                      activeCategory === category.id
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
                    }`}
                  >
                    <Icon />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* FAQ Items */}
            <div className="max-w-3xl mx-auto">
              {!searchTerm && (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {faqs[activeCategory]?.map((faq, index) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(activeCategory, index)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                      >
                        <span className="font-medium text-gray-900 dark:text-white">
                          {faq.question}
                        </span>
                        <FaChevronDown
                          className={`text-gray-500 transition-transform ${
                            openItems[`${activeCategory}-${index}`] ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openItems[`${activeCategory}-${index}`] && (
                        <div className="px-6 pb-4 text-gray-600 dark:text-gray-400">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}

              {searchTerm && (
                <div className="space-y-8">
                  {Object.entries(filteredFaqs).map(([categoryId, categoryFaqs]) => (
                    <div key={categoryId}>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
                        {categories.find(c => c.id === categoryId)?.name}
                      </h3>
                      <div className="space-y-4">
                        {categoryFaqs.map((faq, index) => (
                          <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
                          >
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {faq.question}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400">
                              {faq.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Still have questions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-16 text-center"
            >
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Still have questions?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Can't find the answer you're looking for? Please chat with our friendly team.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="px-8 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    Contact Us
                  </Link>
                  <Link
                    to="/help"
                    className="px-8 py-3 border-2 border-primary-600 text-primary-600 dark:text-primary-400 rounded-lg font-semibold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition"
                  >
                    Visit Help Center
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default FAQPage;