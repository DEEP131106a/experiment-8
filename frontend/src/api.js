// Central API Configuration
// Handles both development and production API endpoints

const API_BASE = (() => {
  // Production: Use environment variable (set in Vercel/deployment platform)
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Development: Use Vite proxy
  if (!import.meta.env.PROD) {
    return '';
  }

  // Fallback for production without VITE_API_URL
  return '';
})();

export default API_BASE;
