import React from 'react';
import './AdditionalFeatures.css';

const AdditionalFeatures = ({ airPollutionData, uvIndexData, coordinates }) => {
  const getAirQualityLevel = (aqi) => {
    switch(aqi) {
      case 1: return { level: 'Good', color: '#4CAF50' };
      case 2: return { level: 'Fair', color: '#FFC107' };
      case 3: return { level: 'Moderate', color: '#FF9800' };
      case 4: return { level: 'Poor', color: '#F44336' };
      case 5: return { level: 'Very Poor', color: '#795548' };
      default: return { level: 'Unknown', color: '#9E9E9E' };
    }
  };

  const getUVIndexLevel = (uvIndex) => {
    if (uvIndex <= 2) return { level: 'Low', color: '#4CAF50' };
    if (uvIndex <= 5) return { level: 'Moderate', color: '#FFC107' };
    if (uvIndex <= 7) return { level: 'High', color: '#FF9800' };
    if (uvIndex <= 10) return { level: 'Very High', color: '#F44336' };
    return { level: 'Extreme', color: '#795548' };
  };

  return (
    <div className="additional-features">
      <h3>Additional Weather Features</h3>
      
      {airPollutionData && airPollutionData.list && airPollutionData.list[0] && (
        <div className="feature-card">
          <h4>Air Quality</h4>
          {(() => {
            const aqi = airPollutionData.list[0].main.aqi;
            const aqiInfo = getAirQualityLevel(aqi);
            
            return (
              <div className="air-quality-info">
                <div className="aqi-value" style={{ color: aqiInfo.color }}>
                  AQI: {aqi} ({aqiInfo.level})
                </div>
                
                <div className="pollutant-levels">
                  <div className="pollutant">
                    <span className="pollutant-name">PM2.5:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.pm2_5} μg/m³</span>
                  </div>
                  <div className="pollutant">
                    <span className="pollutant-name">PM10:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.pm10} μg/m³</span>
                  </div>
                  <div className="pollutant">
                    <span className="pollutant-name">CO:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.co} μg/m³</span>
                  </div>
                  <div className="pollutant">
                    <span className="pollutant-name">NO2:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.no2} μg/m³</span>
                  </div>
                  <div className="pollutant">
                    <span className="pollutant-name">O3:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.o3} μg/m³</span>
                  </div>
                  <div className="pollutant">
                    <span className="pollutant-name">SO2:</span>
                    <span className="pollutant-value">{airPollutionData.list[0].components.so2} μg/m³</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
      
      {uvIndexData && (
        <div className="feature-card">
          <h4>UV Index</h4>
          {(() => {
            const uvIndex = uvIndexData.value;
            const uvInfo = getUVIndexLevel(uvIndex);
            
            return (
              <div className="uv-index-info">
                <div className="uv-value" style={{ color: uvInfo.color }}>
                  UV Index: {uvIndex.toFixed(1)} ({uvInfo.level})
                </div>
                <div className="uv-recommendation">
                  {uvIndex <= 2 && "Low risk - No protection required."}
                  {uvIndex > 2 && uvIndex <= 5 && "Moderate risk - Protection required."}
                  {uvIndex > 5 && uvIndex <= 7 && "High risk - Protection essential."}
                  {uvIndex > 7 && uvIndex <= 10 && "Very high risk - Extra protection needed."}
                  {uvIndex > 10 && "Extreme risk - Avoid sun exposure."}
                </div>
              </div>
            );
          })()}
        </div>
      )}
      
      {coordinates && (
        <div className="feature-card">
          <h4>Coordinates</h4>
          <div className="coordinates-info">
            <div>Latitude: {coordinates.lat}</div>
            <div>Longitude: {coordinates.lon}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdditionalFeatures;