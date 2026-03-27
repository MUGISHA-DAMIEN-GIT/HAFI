// src/config/lazyImports.js
import { lazy } from 'react';

// Lazy load pages
export const LazyHomePage = lazy(() => import('../pages/HomePage'));
export const LazyLoginPage = lazy(() => import('../pages/LoginPage'));
export const LazyRegisterPage = lazy(() => import('../pages/RegisterPage'));
export const LazyProvidersPage = lazy(() => import('../pages/ProvidersPage'));
export const LazyProviderDetailPage = lazy(() => import('../pages/ProviderDetailPage'));
export const LazyDashboardPage = lazy(() => import('../pages/DashboardPage'));
export const LazyAboutPage = lazy(() => import('../pages/AboutPage'));
export const LazyContactPage = lazy(() => import('../pages/ContactPage'));
export const LazyBlogPage = lazy(() => import('../pages/BlogPage'));
export const LazyFAQPage = lazy(() => import('../pages/FAQPage'));
export const LazyTermsPage = lazy(() => import('../pages/TermsPage'));
export const LazyPrivacyPage = lazy(() => import('../pages/PrivacyPage'));
export const LazyNotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// Preload function for critical routes
export const preloadRoute = (route) => {
  const preloadMap = {
    '/': () => import('../pages/HomePage'),
    '/providers': () => import('../pages/ProvidersPage'),
    '/dashboard': () => import('../pages/DashboardPage'),
    '/login': () => import('../pages/LoginPage'),
    '/register': () => import('../pages/RegisterPage'),
  };
  
  if (preloadMap[route]) {
    preloadMap[route]();
  }
};

// Prefetch on hover
export const prefetchOnHover = (element, importFunc) => {
  if (!element) return;
  
  let prefetched = false;
  
  const handleMouseEnter = () => {
    if (!prefetched) {
      importFunc();
      prefetched = true;
    }
  };
  
  element.addEventListener('mouseenter', handleMouseEnter);
  
  return () => {
    element.removeEventListener('mouseenter', handleMouseEnter);
  };
};