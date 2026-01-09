export const CONFIG = {
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  ICON_URL: 'https://openweathermap.org/img/wn/',
  // Add your API key to .env and load via server or use .env.example
  KEY: (typeof window !== 'undefined' && window.__ENV && window.__ENV.OPENWEATHER_KEY) ? window.__ENV.OPENWEATHER_KEY : null,
  DEFAULT_CITY: 'New York'
};
