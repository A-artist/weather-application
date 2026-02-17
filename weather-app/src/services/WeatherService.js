import axios from 'axios';

// Temporary direct API key for testing
const API_KEY = 'e96720bfc66829252c1ce3048b24a35f';
console.log('Using API_KEY:', API_KEY);

// Original environment variable approach (commented out for testing)
// const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

class WeatherService {
  // Fetch current weather for a location
  async getCurrentWeather(location) {
    console.log('Fetching current weather for:', location);
    console.log('Using API KEY:', API_KEY); // Debug log
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: location,
          appid: API_KEY,
          units: 'metric'
        }
      });
      console.log('Current weather response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Full error response:', error.response);
      console.error('Error fetching current weather:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.error('API key validation failed');
        throw new Error('Invalid API key. Please check your API key in the .env file. Status: 401');
      } else if (error.response?.status === 404) {
        console.error('Location not found');
        throw new Error('Location not found. Please check the location name and try again. Status: 404');
      } else {
        console.error('Other error occurred');
        throw new Error(`Error fetching weather data: ${error.response?.data?.message || error.message}`);
      }
    }
  }

  // Fetch weather history (using 5-day forecast as historical data)
  async getWeatherHistory(location) {
    console.log('Fetching weather history for:', location);
    try {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: location,
          appid: API_KEY,
          units: 'metric'
        }
      });
      console.log('Weather history response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Full error response:', error.response);
      console.error('Error fetching weather history:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.error('API key validation failed for history');
        throw new Error('Invalid API key. Please check your API key in the .env file. Status: 401');
      } else if (error.response?.status === 404) {
        console.error('Location not found for history');
        throw new Error('Location not found. Please check the location name and try again. Status: 404');
      } else {
        console.error('Other error occurred for history');
        throw new Error(`Error fetching weather history: ${error.response?.data?.message || error.message}`);
      }
    }
  }

  // Fetch weather by coordinates
  async getWeatherByCoords(lat, lon) {
    console.log('Fetching weather by coordinates:', lat, lon);
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY,
          units: 'metric'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching weather by coordinates:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.error('API key validation failed for coordinates');
        throw new Error('Invalid API key. Please check your API key in the .env file. Status: 401');
      } else {
        throw new Error(`Error fetching weather by coordinates: ${error.response?.data?.message || error.message}`);
      }
    }
  }

  // Fetch air pollution data
  async getAirPollution(lat, lon) {
    console.log('Fetching air pollution data for:', lat, lon);
    try {
      const response = await axios.get(`${BASE_URL}/air_pollution`, {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching air pollution data:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.error('API key validation failed for air pollution');
        throw new Error('Invalid API key. Please check your API key in the .env file. Status: 401');
      } else {
        throw new Error(`Error fetching air pollution data: ${error.response?.data?.message || error.message}`);
      }
    }
  }

  // Fetch UV index
  async getUVIndex(lat, lon) {
    console.log('Fetching UV index for:', lat, lon);
    try {
      const response = await axios.get(`${BASE_URL}/uvi`, {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching UV index:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.error('API key validation failed for UV index');
        throw new Error('Invalid API key. Please check your API key in the .env file. Status: 401');
      } else {
        throw new Error(`Error fetching UV index: ${error.response?.data?.message || error.message}`);
      }
    }
  }
}

const weatherService = new WeatherService();
export default weatherService;