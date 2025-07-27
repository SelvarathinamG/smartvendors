import { useState, useEffect } from 'react';

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  icon: string;
  description: string;
  windSpeed: number;
  pressure: number;
  location: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  };
}

interface GeolocationCoords {
  latitude: number;
  longitude: number;
}

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string>('');

  // Get user's current location
  const getCurrentLocation = (): Promise<GeolocationCoords> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        }
      );
    });
  };

  // Fetch weather data from OpenWeatherMap
  const fetchWeatherData = async (lat: number, lon: number, key: string) => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    
    const weatherCondition = data.weather[0].main;
    let icon = 'Sun';
    
    // Map OpenWeatherMap conditions to our icons
    switch (weatherCondition) {
      case 'Clear':
        icon = 'Sun';
        break;
      case 'Clouds':
        icon = 'Cloud';
        break;
      case 'Rain':
      case 'Drizzle':
        icon = 'CloudRain';
        break;
      case 'Thunderstorm':
        icon = 'CloudRain';
        break;
      case 'Snow':
        icon = 'Cloud';
        break;
      default:
        icon = 'Thermometer';
    }

    return {
      temperature: Math.round(data.main.temp),
      condition: weatherCondition,
      humidity: data.main.humidity,
      icon,
      description: data.weather[0].description,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      location: {
        city: data.name,
        country: data.sys.country,
        lat: data.coord.lat,
        lon: data.coord.lon,
      },
    };
  };

  // Get weather data with API key
  const getWeather = async (key?: string) => {
    const weatherApiKey = key || apiKey;
    if (!weatherApiKey) {
      setError('Please provide an OpenWeatherMap API key');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const location = await getCurrentLocation();
      const weatherData = await fetchWeatherData(location.latitude, location.longitude, weatherApiKey);
      
      setWeather(weatherData);
      if (key) setApiKey(key); // Store the key if provided
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Refresh weather data
  const refreshWeather = () => {
    if (apiKey) {
      getWeather(apiKey);
    }
  };

  useEffect(() => {
    // Try to get stored API key
    const storedKey = localStorage.getItem('openweather_api_key');
    if (storedKey) {
      setApiKey(storedKey);
      getWeather(storedKey);
    } else {
      setLoading(false);
    }
  }, []);

  const setWeatherApiKey = (key: string) => {
    localStorage.setItem('openweather_api_key', key);
    setApiKey(key);
    getWeather(key);
  };

  return {
    weather,
    loading,
    error,
    getWeather,
    refreshWeather,
    setWeatherApiKey,
    hasApiKey: !!apiKey,
  };
};