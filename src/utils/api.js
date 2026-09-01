// Central API base URL
// In single Vercel deployment & Vite proxy: defaults to '' (relative path: /api/...)
// In separate backend URL: falls back to VITE_API_URL or REACT_APP_API_URL
const API_BASE = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || '';

export default API_BASE;
