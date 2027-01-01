export const webConfig = {
  apiUrl: (import.meta.env.VITE_API_URL || 'https://server-gnc4.onrender.com')
    .trim()
    .replace(/\/$/, ''),
};
