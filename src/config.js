// AgriGuard AI Configuration

export const CONFIG = {
  APP_NAME: 'AgriGuard AI',
  TAGLINE: 'Smarter crop care. Better harvests.',
  VERSION: '1.0.0',
  OPEN_METEO_BASE_URL: 'https://api.open-meteo.com/v1/forecast',
  NOMINATIM_BASE_URL: 'https://nominatim.openstreetmap.org',
  // API Keys (Optional - standard fallback mock vision and weather provided)
  GEMINI_API_KEY: import.meta?.env?.VITE_GEMINI_API_KEY || window.VITE_GEMINI_API_KEY || '',
  DEFAULT_LOCATION: {
    name: 'Nashik, Maharashtra',
    latitude: 20.0059,
    longitude: 73.7898
  }
};
