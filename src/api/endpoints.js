export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  VERIFY_EMAIL: '/auth/verify-email',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  
  // Users
  GET_USER: '/users/me',
  UPDATE_USER: '/users/me',
  
  // Workers
  GET_WORKERS: '/workers',
  GET_WORKER: '/workers/:id',
  CREATE_WORKER_PROFILE: '/workers/profile',
  UPDATE_WORKER_PROFILE: '/workers/profile',
  GET_WORKER_AVAILABILITY: '/workers/:id/availability',
  
  // Categories
  GET_CATEGORIES: '/categories',
  
  // Bookings
  CREATE_BOOKING: '/bookings',
  GET_CUSTOMER_BOOKINGS: '/bookings/customer',
  GET_WORKER_BOOKINGS: '/bookings/worker',
  UPDATE_BOOKING_STATUS: '/bookings/:id/status',
  CANCEL_BOOKING: '/bookings/:id/cancel',
  
  // Reviews
  CREATE_REVIEW: '/reviews',
  GET_WORKER_REVIEWS: '/reviews/worker/:id',
  
  // Payments
  INITIATE_PAYMENT: '/payments/initiate',
  VERIFY_PAYMENT: '/payments/verify/:id',
  
  // Subscriptions
  GET_PLANS: '/subscription/plans',
  SUBSCRIBE: '/subscription/subscribe',
  GET_CURRENT_SUBSCRIPTION: '/subscription/current',
  
  // Admin
  ADMIN_STATS: '/admin/stats',
  ADMIN_PENDING_WORKERS: '/admin/pending-workers',
  APPROVE_WORKER: '/admin/workers/:id/approve',
  REJECT_WORKER: '/admin/workers/:id/reject',
  ADMIN_RECENT_ACTIVITY: '/admin/recent-activity'
};