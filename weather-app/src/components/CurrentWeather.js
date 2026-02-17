import React from 'react';
import { formatTemperature, getWeatherIcon, capitalizeWords } from '../utils/formatUtils';
import './CurrentWeather.css';

const CurrentWeather = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    name,
    sys,
    main,
    weather,
    wind,
    clouds,
    visibility
  } = weatherData;

  return (
    <div className="current-weather">
      <h2 className="location">
        {name}, {sys?.country}
      </h2>
      
      <div className="weather-main">
        <img 
          src={getWeatherIcon(weather[0]?.icon)} 
          alt={weather[0]?.description} 
          className="weather-icon"
        />
        <div className="temperature">{formatTemperature(main.temp)}</div>
      </div>
      
      <div className="weather-description">
        {capitalizeWords(weather[0]?.description)}
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Feels like:</span>
          <span className="detail-value">{formatTemperature(main.feels_like)}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Humidity:</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Wind Speed:</span>
          <span className="detail-value">{wind.speed} m/s</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Wind Direction:</span>
          <span className="detail-value">{wind.deg}°</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Cloudiness:</span>
          <span className="detail-value">{clouds.all}%</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Visibility:</span>
          <span className="detail-value">{visibility ? (visibility / 1000).toFixed(1) + ' km' : 'N/A'}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Pressure:</span>
          <span className="detail-value">{main.pressure} hPa</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Min Temp:</span>
          <span className="detail-value">{formatTemperature(main.temp_min)}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Max Temp:</span>
          <span className="detail-value">{formatTemperature(main.temp_max)}</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;