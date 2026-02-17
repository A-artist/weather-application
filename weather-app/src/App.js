import './App.css';
import SearchComponent from './components/SearchComponent';
import CurrentWeather from './components/CurrentWeather';
import WeatherHistory from './components/WeatherHistory';
import AdditionalFeatures from './components/AdditionalFeatures';
import WeatherService from './services/WeatherService';
import { useState } from 'react';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [weatherHistory, setWeatherHistory] = useState(null);
  const [airPollution, setAirPollution] = useState(null);
  const [uvIndex, setUVIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleSearch = async (location) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather
      const currentData = await WeatherService.getCurrentWeather(location);
      setCurrentWeather(currentData);
      
      // Fetch weather history (5-day forecast)
      const historyData = await WeatherService.getWeatherHistory(location);
      setWeatherHistory(historyData);
      
      // Extract coordinates for additional features
      const { lat, lon } = currentData.coord;
      
      // Fetch air pollution data
      const pollutionData = await WeatherService.getAirPollution(lat, lon);
      setAirPollution(pollutionData);
      
      // Fetch UV index
      const uvData = await WeatherService.getUVIndex(lat, lon);
      setUVIndex(uvData);
      
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      console.error('Error fetching weather data:', err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather Application</h1>
      </header>
      
      <main className="App-main">
        <SearchComponent onSearch={handleSearch} />
        
        {loading && <div className="loading">Loading...</div>}
        
        {error && <div className="error">Error: {error}</div>}
        
        {currentWeather && (
          <CurrentWeather weatherData={currentWeather} />
        )}
        
        {weatherHistory && (
          <WeatherHistory historyData={weatherHistory} />
        )}
        
        {(airPollution || uvIndex || currentWeather?.coord) && (
          <AdditionalFeatures 
            airPollutionData={airPollution}
            uvIndexData={uvIndex}
            coordinates={currentWeather?.coord}
          />
        )}
      </main>
    </div>
  );
}

export default App;
