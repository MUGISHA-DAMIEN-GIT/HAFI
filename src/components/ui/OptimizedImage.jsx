// src/components/ui/OptimizedImage.jsx
import React, { useState, useEffect } from 'react';

const OptimizedImage = ({ 
  src, 
  alt, 
  className, 
  width, 
  height,
  lazy = true,
  placeholderColor = 'bg-gray-200'
}) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!src) return;
    
    setIsLoading(true);
    setError(false);
    
    // Check if WebP is supported
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').indexOf('image/webp') === 0;
    };
    
    const useWebP = checkWebPSupport();
    
    // Optimize Unsplash images
    if (useWebP && src.includes('unsplash.com')) {
      // Add WebP format and quality parameters
      const separator = src.includes('?') ? '&' : '?';
      setImageSrc(`${src}${separator}fm=webp&q=80&w=${width || 800}&h=${height || 600}&fit=crop`);
    } else {
      setImageSrc(src);
    }
  }, [src, width, height]);

  if (error) {
    return (
      <div className={`${className} ${placeholderColor} flex items-center justify-center`}>
        <span className="text-gray-400 text-sm">Failed to load image</span>
      </div>
    );
  }

  if (lazy) {
    return (
      <>
        {isLoading && (
          <div className={`${className} ${placeholderColor} animate-pulse`} />
        )}
        <img
          src={imageSrc || src}
          alt={alt}
          className={`${className} ${isLoading ? 'hidden' : ''}`}
          width={width}
          height={height}
          loading="lazy"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setError(true);
            setIsLoading(false);
          }}
        />
      </>
    );
  }

  return (
    <img
      src={imageSrc || src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      onError={() => setError(true)}
    />
  );
};

export default OptimizedImage;