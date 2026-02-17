import React from 'react';
import { formatTemperature, getWeatherIcon, formatTime, formatDate } from '../utils/formatUtils';
import './WeatherHistory.css';

const WeatherHistory = ({ historyData }) => {
  if (!historyData || !historyData.list) return null;

  // Group forecasts by date
  const groupedForecasts = historyData.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Get the next 5 days of forecasts
  const dates = Object.keys(groupedForecasts).slice(0, 5);

  return (
    <div className="weather-history">
      <h3 className="history-title">5-Day Forecast</h3>
      <div className="daily-forecasts">
        {dates.map(date => (
          <div key={date} className="daily-forecast">
            <h4 className="forecast-date">{formatDate(new Date(date).getTime() / 1000)}</h4>
            <div className="forecast-items">
              {groupedForecasts[date].map((item, index) => (
                <div key={index} className="forecast-item">
                  <div className="forecast-time">{formatTime(item.dt)}</div>
                  <img 
                    src={getWeatherIcon(item.weather[0].icon)} 
                    alt={item.weather[0].description}
                    className="forecast-icon"
                  />
                  <div className="forecast-temp">{formatTemperature(item.main.temp)}</div>
                  <div className="forecast-desc">{item.weather[0].description}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherHistory;