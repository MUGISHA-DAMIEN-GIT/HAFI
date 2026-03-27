import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaWrench, FaBolt, FaHammer, FaBroom, FaBaby, FaCar,
  FaStar, FaUsers, FaHandshake, FaShieldAlt, FaClock,
  FaArrowRight, FaCheck, FaQuoteLeft, FaPlay, FaSearch
} from 'react-icons/fa';
import ProviderCard from '../components/providers/ProviderCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import CountUp from 'react-countup';

const categories = [
  { name: 'Plumbers', icon: FaWrench, color: 'from-blue-500 to-blue-600', count: 15, image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
  { name: 'Electricians', icon: FaBolt, color: 'from-yellow-500 to-yellow-600', count: 12, image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
  { name: 'Carpenters', icon: FaHammer, color: 'from-orange-500 to-orange-600', count: 8, image: 'https://images.unsplash.com/photo-1617529497471-9218633199c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
  { name: 'Cleaners', icon: FaBroom, color: 'from-green-500 to-green-600', count: 20, image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
  { name: 'Babysitters', icon: FaBaby, color: 'from-pink-500 to-pink-600', count: 10, image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
  { name: 'Mechanics', icon: FaCar, color: 'from-purple-500 to-purple-600', count: 7, image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
];

const featuredProviders = [
  {
    id: 1,
    name: 'Jean Claude',
    serviceType: 'Plumber',
    rating: 4.8,
    reviews: 124,
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    hourlyRate: 5000,
    verified: true,
  },
  {
    id: 2,
    name: 'Marie Louise',
    serviceType: 'Electrician',
    rating: 4.9,
    reviews: 89,
    image: 'https://randomuser.me/api/portraits/women/2.jpg',
    hourlyRate: 6000,
    verified: true,
  },
  {
    id: 3,
    name: 'David Niyonshuti',
    serviceType: 'Babysitter',
    rating: 4.8,
    reviews: 67,
    image: 'https://randomuser.me/api/portraits/men/5.jpg',
    hourlyRate: 3000,
    verified: true,
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Alice Uwase',
    role: 'Customer',
    content: 'Found an amazing plumber through Hafi Services. Quick, professional, and fairly priced!',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
  },
  {
    id: 2,
    name: 'Peter Kamau',
    role: 'Customer',
    content: 'As a busy professional, Hafi Services has been a lifesaver. Reliable providers every time.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
  },
  {
    id: 3,
    name: 'Grace Mukamana',
    role: 'Service Provider',
    content: 'Joining Hafi Services doubled my client base. Best decision for my cleaning business!',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
];

const stats = [
  { value: 500, label: 'Happy Customers', icon: FaUsers, suffix: '+' },
  { value: 100, label: 'Verified Providers', icon: FaHandshake, suffix: '+' },
  { value: 98, label: 'Satisfaction Rate', icon: FaStar, suffix: '%' },
  { value: 24, label: 'Response Time', icon: FaClock, suffix: 'h' },
];

const HomePage = () => {
  const [videoModal, setVideoModal] = useState(false);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 to-secondary-900/95"></div>
        </div>

        {/* Animated Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm mb-6">
                🔥 Trusted by 500+ customers in Kigali
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Find Trusted <br />
              <span className="bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent">
                Service Providers
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
            >
              Connect with verified plumbers, electricians, cleaners, and more. 
              Safe, reliable, and professional services at your fingertips.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {/* Search Bar */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 max-w-3xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="What service do you need?"
                    className="flex-1 px-6 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:border-primary-400"
                  />
                  <select className="px-6 py-4 bg-white/20 border border-white/30 rounded-xl text-white focus:outline-none focus:border-primary-400">
                    <option className="text-gray-900">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat.name} className="text-gray-900">{cat.name}</option>
                    ))}
                  </select>
                  <button className="px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all font-semibold">
                    Search
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex justify-center space-x-8 text-white"
            >
              <div className="text-center">
                <div className="text-3xl font-bold">100+</div>
                <div className="text-sm text-gray-300">Trusted Providers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm text-gray-300">Jobs Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">4.8★</div>
                <div className="text-sm text-gray-300">Avg Rating</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Categories</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Browse by Service</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find the perfect professional for your needs from our wide range of service categories
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Link
                    to={`/providers?category=${category.name.toLowerCase()}`}
                    className="group block relative overflow-hidden rounded-2xl"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                    <div className="relative p-6 text-white text-center">
                      <Icon className="text-3xl mx-auto mb-3 group-hover:scale-110 transition-transform" />
                      <h3 className="font-semibold">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.count} providers</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Featured</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Top Rated Providers</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Meet our highest-rated service professionals, trusted by the community
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProviders.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProviderCard provider={provider} featured />
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link
              to="/providers"
              className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:space-x-3 transition-all group"
            >
              <span>View All Providers</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <Icon className="text-4xl mx-auto mb-4 opacity-80" />
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    <CountUp end={stat.value} duration={2.5} />
                    {stat.suffix}
                  </div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Process</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">How It Works</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get your services done in three simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Find a Service',
                description: 'Browse through our verified providers or search for specific services',
                icon: FaSearch,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                step: '02',
                title: 'Book & Pay',
                description: 'Select your preferred provider, choose a time, and pay securely',
                icon: FaHandshake,
                color: 'from-purple-500 to-pink-500'
              },
              {
                step: '03',
                title: 'Get It Done',
                description: 'Relax while the professional completes your service. Rate afterwards',
                icon: FaCheck,
                color: 'from-green-500 to-emerald-500'
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl blur-xl"
                    style={{ background: `linear-gradient(135deg, ${item.color.split(' ')[1]}, ${item.color.split(' ')[3]})` }}
                  ></div>
                  <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all">
                    <div className={`absolute top-4 right-4 text-6xl font-bold text-gray-100 dark:text-gray-800`}>
                      {item.step}
                    </div>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center mb-4`}>
                      <Icon className="text-2xl text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">What Our Users Say</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real stories from our satisfied customers and providers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
            alt="Team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-secondary-900/90"></div>
        </div>

        <div className="relative h-full flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-4xl font-bold mb-4">See Hafi Services in Action</h2>
            <p className="text-xl mb-8 opacity-90">Watch how we connect you with trusted professionals</p>
            <button
              onClick={() => setVideoModal(true)}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto hover:scale-110 transition-transform group"
            >
              <FaPlay className="text-primary-600 text-2xl ml-1 group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers and trusted providers on Hafi Services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register?role=customer"
                className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all"
              >
                Find a Service
              </Link>
              <Link
                to="/register?role=provider"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-primary-600 transform hover:scale-105 transition-all"
              >
                Become a Provider
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      {videoModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setVideoModal(false)}>
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setVideoModal(false)}
              className="absolute -top-10 right-0 text-white hover:text-primary-400"
            >
              Close ✕
            </button>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Hafi Services Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;