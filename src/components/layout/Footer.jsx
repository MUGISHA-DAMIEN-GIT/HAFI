import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaYoutube,
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope,
  FaClock,
  FaHeart
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Blog', path: '/blog' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/press' },
  ];

  const services = [
    { name: 'Plumbers', path: '/providers?category=plumber' },
    { name: 'Electricians', path: '/providers?category=electrician' },
    { name: 'Carpenters', path: '/providers?category=carpenter' },
    { name: 'Cleaners', path: '/providers?category=cleaner' },
    { name: 'Babysitters', path: '/providers?category=babysitter' },
    { name: 'Mechanics', path: '/providers?category=mechanic' },
    { name: 'Painters', path: '/providers?category=painter' },
    { name: 'Gardeners', path: '/providers?category=gardener' },
  ];

  const supportLinks = [
    { name: 'Help Center', path: '/help' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Safety Tips', path: '/safety' },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: 'https://facebook.com/hafiservices', color: 'hover:bg-blue-600' },
    { icon: FaTwitter, href: 'https://twitter.com/hafiservices', color: 'hover:bg-blue-400' },
    { icon: FaInstagram, href: 'https://instagram.com/hafiservices', color: 'hover:bg-pink-600' },
    { icon: FaLinkedin, href: 'https://linkedin.com/company/hafiservices', color: 'hover:bg-blue-700' },
    { icon: FaYoutube, href: 'https://youtube.com/hafiservices', color: 'hover:bg-red-600' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white mt-auto">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                Hafi Services
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Connecting Kigali residents with trusted, verified service providers. 
              Safe, reliable, and professional services at your fingertips.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-gray-400">
                <FaMapMarkerAlt className="text-primary-500" />
                <span>KG 123 St, Kigali, Rwanda</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <FaPhone className="text-primary-500" />
                <span>+250 798 377 171</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <FaEnvelope className="text-primary-500" />
                <span>damienmugisha2@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <FaClock className="text-primary-500" />
                <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 ${social.color}`}
                  >
                    <Icon className="text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 mr-0 group-hover:mr-2 transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 mr-0 group-hover:mr-2 transition-all"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Support
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 mr-0 group-hover:mr-2 transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 p-8 bg-gray-800/50 rounded-2xl backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-400">
                Subscribe to our newsletter for exclusive offers and updates
              </p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 text-white"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Hafi Services. Made with <FaHeart className="inline text-red-500 animate-pulse" /> in Rwanda
            </p>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                Terms
              </Link>
              <Link to="/privacy" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                Privacy
              </Link>
              <Link to="/cookies" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                Cookies
              </Link>
              <Link to="/sitemap" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;