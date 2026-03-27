import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaThLarge, FaList } from 'react-icons/fa';
import ProviderCard from '../components/providers/ProviderCard';
import ProviderCardHorizontal from '../components/providers/ProviderCardHorizontal';
import ProviderCardFeatured from '../components/providers/ProviderCardFeatured';
import AdvancedSearch from '../components/search/AdvancedSearch';
import { motion } from 'framer-motion';

// Mock data for providers
const mockProviders = [
  {
    id: 1,
    name: 'Jean Claude',
    serviceType: 'plumber',
    rating: 4.8,
    reviews: 124,
    location: 'Kigali, Rwanda',
    phone: '+250 788 123 456',
    email: 'jean.claude@example.com',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    description: 'Expert plumber with 10+ years experience. Specialized in pipe repair and installation.',
    hourlyRate: 5000,
    available: true,
    verified: true,
    experience: 10,
    completedJobs: 350,
    badges: ['Top Rated', 'Quick Responder', 'ID Verified']
  },
  {
    id: 2,
    name: 'Marie Louise',
    serviceType: 'electrician',
    rating: 4.9,
    reviews: 89,
    location: 'Kigali, Rwanda',
    phone: '+250 788 789 012',
    email: 'marie.louise@example.com',
    image: 'https://randomuser.me/api/portraits/women/2.jpg',
    description: 'Certified electrician. Expert in wiring, installation, and troubleshooting.',
    hourlyRate: 6000,
    available: true,
    verified: true,
    experience: 8,
    completedJobs: 420,
    badges: ['Premium', 'Emergency', 'Certified']
  },
  {
    id: 3,
    name: 'Peter Kamau',
    serviceType: 'carpenter',
    rating: 4.7,
    reviews: 56,
    location: 'Kigali, Rwanda',
    phone: '+250 788 345 678',
    email: 'peter.kamau@example.com',
    image: 'https://randomuser.me/api/portraits/men/3.jpg',
    description: 'Master carpenter specializing in custom furniture and home renovations.',
    hourlyRate: 5500,
    available: false,
    verified: true,
    experience: 15,
    completedJobs: 520,
    badges: ['Master Craftsman', 'Custom Work']
  },
  {
    id: 4,
    name: 'Alice Uwase',
    serviceType: 'cleaner',
    rating: 4.9,
    reviews: 203,
    location: 'Kigali, Rwanda',
    phone: '+250 788 901 234',
    email: 'alice.uwase@example.com',
    image: 'https://randomuser.me/api/portraits/women/4.jpg',
    description: 'Professional cleaning services for homes and offices. Eco-friendly products used.',
    hourlyRate: 4000,
    available: true,
    verified: true,
    experience: 5,
    completedJobs: 680,
    badges: ['Eco-Friendly', 'Deep Clean']
  },
  {
    id: 5,
    name: 'David Niyonshuti',
    serviceType: 'babysitter',
    rating: 4.8,
    reviews: 67,
    location: 'Kigali, Rwanda',
    phone: '+250 788 567 890',
    email: 'david.niyonshuti@example.com',
    image: 'https://randomuser.me/api/portraits/men/5.jpg',
    description: 'Experienced babysitter with first aid certification. Loving and caring.',
    hourlyRate: 3000,
    available: true,
    verified: true,
    experience: 3,
    completedJobs: 145,
    badges: ['First Aid Certified', 'Childcare']
  },
  {
    id: 6,
    name: 'Grace Mukamana',
    serviceType: 'mechanic',
    rating: 4.6,
    reviews: 42,
    location: 'Kigali, Rwanda',
    phone: '+250 788 234 567',
    email: 'grace.mukamana@example.com',
    image: 'https://randomuser.me/api/portraits/women/6.jpg',
    description: 'Auto mechanic specializing in all car makes and models. Quick and reliable.',
    hourlyRate: 7000,
    available: true,
    verified: true,
    experience: 12,
    completedJobs: 890,
    badges: ['Expert Mechanic', 'Fast Service']
  }
];

const ProvidersPage = () => {
  const [searchParams] = useSearchParams();
  const [providers, setProviders] = useState(mockProviders);
  const [filteredProviders, setFilteredProviders] = useState(mockProviders);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'list', 'featured'
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filter providers based on search
  useEffect(() => {
    let filtered = providers;

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.serviceType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Check for category in URL
    const category = searchParams.get('category');
    if (category) {
      filtered = filtered.filter(p => 
        p.serviceType.toLowerCase() === category.toLowerCase()
      );
    }

    setFilteredProviders(filtered);
  }, [searchTerm, providers, searchParams]);

  const handleAdvancedSearch = (filters) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let filtered = providers;

      if (filters.keyword) {
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(filters.keyword.toLowerCase()) ||
          p.description.toLowerCase().includes(filters.keyword.toLowerCase())
        );
      }

      if (filters.category) {
        filtered = filtered.filter(p => p.serviceType === filters.category);
      }

      if (filters.minRating > 0) {
        filtered = filtered.filter(p => p.rating >= filters.minRating);
      }

      if (filters.maxPrice) {
        filtered = filtered.filter(p => p.hourlyRate <= filters.maxPrice);
      }

      if (filters.verified) {
        filtered = filtered.filter(p => p.verified);
      }

      setFilteredProviders(filtered);
      setLoading(false);
      setShowAdvancedSearch(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-8">
      <div className="container-custom">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="section-title">Find Service Providers</h1>
          <p className="section-subtitle">
            Browse through our trusted and verified service providers in Kigali
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-white p-4 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search by name or service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* View Toggle */}
            <div className="flex gap-1 bg-neutral-100 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'grid' 
                    ? 'bg-white text-primary-600 shadow' 
                    : 'text-neutral-600 hover:text-primary-600'
                }`}
                title="Grid View"
              >
                <FaThLarge />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'list' 
                    ? 'bg-white text-primary-600 shadow' 
                    : 'text-neutral-600 hover:text-primary-600'
                }`}
                title="List View"
              >
                <FaList />
              </button>
              <button
                onClick={() => setViewMode('featured')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'featured' 
                    ? 'bg-white text-primary-600 shadow' 
                    : 'text-neutral-600 hover:text-primary-600'
                }`}
                title="Featured View"
              >
                ⭐
              </button>
            </div>

            {/* Advanced Search Button */}
            <button
              onClick={() => setShowAdvancedSearch(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-primary-50 transition"
            >
              <FaFilter />
              Advanced Filters
            </button>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-neutral-600 mb-4"
        >
          Found {filteredProviders.length} provider{filteredProviders.length !== 1 ? 's' : ''}
        </motion.p>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          /* Providers Grid */
          <motion.div 
            layout
            className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : viewMode === 'list'
                ? 'space-y-4'
                : 'grid grid-cols-1 md:grid-cols-2 gap-6'
            }
          >
            {filteredProviders.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {viewMode === 'grid' && <ProviderCard provider={provider} />}
                {viewMode === 'list' && <ProviderCardHorizontal provider={provider} />}
                {viewMode === 'featured' && <ProviderCardFeatured provider={provider} />}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* No Results */}
        {filteredProviders.length === 0 && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-neutral-500 text-lg">No providers found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilteredProviders(providers);
              }}
              className="mt-4 btn-primary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Advanced Search Modal */}
      {showAdvancedSearch && (
        <AdvancedSearch 
          onSearch={handleAdvancedSearch}
          onClose={() => setShowAdvancedSearch(false)}
        />
      )}
    </div>
  );
};

export default ProvidersPage;