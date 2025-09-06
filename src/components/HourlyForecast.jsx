import React from 'react';
import { WiStrongWind, WiHumidity } from 'react-icons/wi';

const SmallWeatherIcon = ({ code }) => {
  const icons = { 0: '☀️', 1: '🌤️', 2: '⛅️', 3: '☁️', 45: '🌫️', 48: '🌫️', 51: '🌦️', 53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '🌧️', 80: '🌧️', 81: '🌧️', 82: '🌧️', 95: '⛈️' };
  return <span className="hourly-icon">{icons[code] || '❓'}</span>;
};

const getWeatherDescription = (code) => {
  const descriptions = { 0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Rime Fog', 51: 'Light Drizzle', 53: 'Drizzle', 55: 'Dense Drizzle', 61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain', 80: 'Slight Showers', 81: 'Rain Showers', 82: 'Violent Showers', 95: 'Thunderstorm' };
  return descriptions[code] || 'Unknown';
};

const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

const HourlyForecast = ({ data }) => {
  if (!data || !data.hourly || !data.hourly.time) return null;

  const now = new Date();
  const currentHourIndex = data.hourly.time.findIndex(time => new Date(time) > now);
  
  if (currentHourIndex === -1) return null;

  const next8Hours = data.hourly.time.slice(currentHourIndex, currentHourIndex + 24).map((time, i) => {
    const index = currentHourIndex + i;
    return {
      time: new Date(time),
      temp: data.hourly.temperature_2m[index],
      feelsLike: data.hourly.apparent_temperature[index],
      code: data.hourly.weather_code[index],
      humidity: data.hourly.relative_humidity_2m[index],
      windSpeed: data.hourly.wind_speed_10m[index],
      windDirection: data.hourly.wind_direction_10m[index],
    };
  });

  return (
    <div className="forecast-card">
      <h2 className="details-title">Hourly Forecast</h2>
      <div className="hourly-forecast-container">
        {next8Hours.map((hour) => (
          <div key={hour.time.toISOString()} className="hourly-item-card">
            <div className="hourly-time-section">
              <p className="hourly-time">{hour.time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}</p>
              <p className="hourly-date">{hour.time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase()}</p>
            </div>
            <div className="hourly-weather-section">
              <SmallWeatherIcon code={hour.code} />
              <div className="hourly-temps">
                <p className="hourly-temp">{Math.round(hour.temp)}°</p>
                <p className="hourly-feels-like">Feels like {Math.round(hour.feelsLike)}°</p>
              </div>
            </div>
            <div className="hourly-details-section">
              <p className="hourly-description">{getWeatherDescription(hour.code)}</p>
              <div className="hourly-details-grid">
                <span><WiStrongWind /> {getWindDirection(hour.windDirection)} {Math.round(hour.windSpeed)} km/h</span>
                <span><WiHumidity /> {hour.humidity}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default HourlyForecast;