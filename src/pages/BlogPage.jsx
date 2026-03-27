import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCalendar, 
  FaUser, 
  FaTag, 
  FaSearch,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp
} from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'All',
    'Home Improvement',
    'Cleaning Tips',
    'Electrical Safety',
    'Plumbing Guide',
    'Gardening',
    'Baby Care'
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Plumbing Tips Every Homeowner Should Know',
      excerpt: 'Prevent common plumbing issues with these simple maintenance tips that can save you thousands in repairs.',
      content: 'Full content here...',
      author: 'Jean Claude',
      authorImage: 'https://randomuser.me/api/portraits/men/1.jpg',
      date: '2024-03-15',
      readTime: '5 min read',
      category: 'Plumbing Guide',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 234,
      comments: 45
    },
    {
      id: 2,
      title: 'How to Choose the Right Electrician for Your Home',
      excerpt: 'A comprehensive guide to finding, vetting, and hiring a qualified electrician for your electrical projects.',
      author: 'Marie Louise',
      authorImage: 'https://randomuser.me/api/portraits/women/2.jpg',
      date: '2024-03-10',
      readTime: '4 min read',
      category: 'Electrical Safety',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 156,
      comments: 23
    },
    {
      id: 3,
      title: 'Eco-Friendly Cleaning Solutions for Your Home',
      excerpt: 'Discover natural, effective cleaning solutions that are safe for your family and the environment.',
      author: 'Alice Uwase',
      authorImage: 'https://randomuser.me/api/portraits/women/3.jpg',
      date: '2024-03-05',
      readTime: '6 min read',
      category: 'Cleaning Tips',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 189,
      comments: 34
    },
    {
      id: 4,
      title: 'Baby-Proofing Your Home: A Room-by-Room Guide',
      excerpt: 'Essential safety tips to make your home safe for your little explorer.',
      author: 'David Niyonshuti',
      authorImage: 'https://randomuser.me/api/portraits/men/5.jpg',
      date: '2024-02-28',
      readTime: '7 min read',
      category: 'Baby Care',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 312,
      comments: 67
    },
    {
      id: 5,
      title: 'Seasonal Gardening: What to Plant in Spring',
      excerpt: 'Get your garden ready for spring with this guide to seasonal planting and care.',
      author: 'Peter Kamau',
      authorImage: 'https://randomuser.me/api/portraits/men/2.jpg',
      date: '2024-02-20',
      readTime: '5 min read',
      category: 'Gardening',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 145,
      comments: 28
    },
    {
      id: 6,
      title: 'When to DIY vs. When to Hire a Professional',
      excerpt: 'Learn which home maintenance tasks you can handle yourself and when to call in the experts.',
      author: 'Grace Mukamana',
      authorImage: 'https://randomuser.me/api/portraits/women/4.jpg',
      date: '2024-02-15',
      readTime: '4 min read',
      category: 'Home Improvement',
      image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      likes: 278,
      comments: 52
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           post.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  const handleShare = (platform, post) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    
    let shareUrl = '';
    switch(platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${title}%20${url}`;
        break;
      default:
        return;
    }
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <>
      <SEOHead 
        title="Blog - Hafi Services | Tips & Guides for Home Services"
        description="Read our latest articles about home improvement, cleaning tips, electrical safety, and more. Expert advice from Hafi Services professionals."
        keywords="home services blog, plumbing tips, cleaning guide, electrical safety, home improvement, gardening tips, baby care"
      />

      <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
              alt="Blog Hero"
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
                Hafi Services Blog
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Expert tips, guides, and insights for your home service needs
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search articles..."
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
        <section className="py-8 border-b border-gray-200 dark:border-gray-700">
          <div className="container-custom">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category.toLowerCase() === 'all' ? 'all' : category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    (category.toLowerCase() === 'all' && selectedCategory === 'all') ||
                    selectedCategory === category.toLowerCase()
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {searchTerm === '' && selectedCategory === 'all' && (
          <section className="py-12">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="grid md:grid-cols-2">
                  <div className="h-64 md:h-auto">
                    <img 
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm rounded-full">
                        Featured
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={featuredPost.authorImage}
                          alt={featuredPost.author}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{featuredPost.author}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{featuredPost.date}</p>
                        </div>
                      </div>
                      <Link 
                        to={`/blog/${featuredPost.id}`}
                        className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Blog Posts Grid */}
        <section className="py-12">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all group"
                >
                  <Link to={`/blog/${post.id}`} className="block">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <span className="absolute top-4 right-4 px-3 py-1 bg-primary-600 text-white text-sm rounded-full">
                        {post.category}
                      </span>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <span className="flex items-center">
                          <FaCalendar className="mr-1" />
                          {post.date}
                        </span>
                        <span className="flex items-center">
                          <FaUser className="mr-1" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 transition">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <img 
                            src={post.authorImage}
                            alt={post.author}
                            className="w-8 h-8 rounded-full"
                          />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {post.author}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500">❤️ {post.likes}</span>
                          <span className="text-sm text-gray-500">💬 {post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Share buttons */}
                  <div className="px-6 pb-6 flex justify-end space-x-2">
                    <button 
                      onClick={() => handleShare('facebook', post)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition"
                    >
                      <FaFacebook />
                    </button>
                    <button 
                      onClick={() => handleShare('twitter', post)}
                      className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition"
                    >
                      <FaTwitter />
                    </button>
                    <button 
                      onClick={() => handleShare('linkedin', post)}
                      className="p-2 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition"
                    >
                      <FaLinkedin />
                    </button>
                    <button 
                      onClick={() => handleShare('whatsapp', post)}
                      className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition"
                    >
                      <FaWhatsapp />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No articles found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
          <div className="container-custom">
            <div className="max-w-2xl mx-auto text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
              <p className="mb-8 opacity-90">
                Get the latest tips, guides, and updates delivered straight to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-lg text-gray-900"
                />
                <button className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:shadow-lg transition">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPage;