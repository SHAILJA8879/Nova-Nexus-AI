// Centralized API configuration for production and local development
const isProduction = import.meta.env.PROD;

// In Vite, environment variables starting with VITE_ are accessible via import.meta.env
// We'll prioritize VITE_API_URL if provided at build time
export const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (isProduction 
    ? 'https://nexus-backend-novas-nexus-ai.a.run.app' // Expected production URL
    : 'http://localhost:3000');
