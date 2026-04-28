import axios from 'axios';

// Tu API key de OpenWeatherMap
const API_KEY = 'af742787e2f01c8661e88e4cbbd8a2b1';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getWeatherByCity = async (city) => {
  const response = await api.get('', {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
      lang: 'es',
    },
  });
  return response.data;
};

export const getWeatherByCoords = async (lat, lon) => {
  const response = await api.get('', {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
      lang: 'es',
    },
  });
  return response.data;
};
