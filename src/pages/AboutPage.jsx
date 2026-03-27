import React from 'react';
import { Link } from 'react-router-dom';  // Added this line
import { FaUsers, FaHandshake, FaShieldAlt, FaClock, FaStar, FaMapMarkerAlt } from 'react-icons/fa';

const AboutPage = () => {
  const stats = [
    { label: 'Active Providers', value: '100+', icon: FaUsers },
    { label: 'Jobs Completed', value: '500+', icon: FaHandshake },
    { label: 'Verified Professionals', value: '100%', icon: FaShieldAlt },
    { label: 'Average Response Time', value: '< 2hrs', icon: FaClock },
    { label: 'Customer Satisfaction', value: '4.8/5', icon: FaStar },
    { label: 'Cities Covered', value: '5+', icon: FaMapMarkerAlt }
  ];

  const team = [
    {
      name: 'Jean Pierre',
      role: 'Founder & CEO',
      image: 'https://randomuser.me/api/portraits/men/10.jpg',
      bio: 'Passionate about connecting people with trusted service providers.'
    },
    {
      name: 'Claire Uwase',
      role: 'Operations Manager',
      image: 'https://randomuser.me/api/portraits/women/11.jpg',
      bio: 'Ensuring quality service delivery and customer satisfaction.'
    },
    {
      name: 'Michael Habimana',
      role: 'Technology Lead',
      image: 'https://randomuser.me/api/portraits/men/12.jpg',
      bio: 'Building innovative solutions for seamless service booking.'
    }
  ];

  const values = [
    {
      title: 'Trust & Safety',
      description: 'All providers are thoroughly vetted and verified to ensure your safety.',
      icon: FaShieldAlt
    },
    {
      title: 'Quality Service',
      description: 'We maintain high standards through regular reviews and feedback.',
      icon: FaStar
    },
    {
      title: 'Community Focus',
      description: 'Supporting local businesses and creating jobs in our community.',
      icon: FaUsers
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Hafi Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Connecting Kigali residents with trusted local service providers since 2024
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="text-3xl text-primary-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Hafi Services was born from a simple observation: finding reliable service providers in Kigali was challenging. We saw the need for a platform that connects residents with trusted, vetted professionals for all their service needs.
              </p>
              <p className="text-gray-600 mb-4">
                Founded in 2024, our mission is to make quality services accessible to everyone while creating opportunities for local professionals to grow their businesses.
              </p>
              <p className="text-gray-600">
                Today, we're proud to be Kigali's fastest-growing service marketplace, with hundreds of verified providers and thousands of satisfied customers.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Team meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-primary-600 mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join thousands of satisfied customers and trusted providers</p>
          <div className="flex gap-4 justify-center">
            <Link to="/register?role=customer" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Find a Service
            </Link>
            <Link to="/register?role=provider" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600">
              Become a Provider
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;