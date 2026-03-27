import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = ({ 
  title = 'Hafi Services - Find Trusted Local Service Providers in Kigali',
  description = 'Connect with verified plumbers, electricians, cleaners, and more in Kigali, Rwanda. Safe, reliable, and affordable services at your fingertips.',
  keywords = 'service providers, plumbers, electricians, cleaners, Kigali, Rwanda, home services',
  image = 'https://hafiservices.rw/og-image.jpg',
  url = 'https://hafiservices.rw'
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="Hafi Services" />
      
      {/* Geo Tags for Rwanda */}
      <meta name="geo.region" content="RW" />
      <meta name="geo.placename" content="Kigali" />
      <meta name="geo.position" content="-1.944073;30.061885" />
      <meta name="ICBM" content="-1.944073, 30.061885" />
    </Helmet>
  );
};

export default SEOHead;