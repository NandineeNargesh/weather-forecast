import React from 'react';
import { WiRaindrop } from 'react-icons/wi';

const SmallWeatherIcon = ({ code }) => {
  const icons = { 0: '☀️', 1: '🌤️', 2: '⛅️', 3: '☁️', 45: '🌫️', 48: '🌫️', 51: '🌦️', 53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '🌧️', 80: '🌧️', 81: '🌧️', 82: '🌧️', 95: '⛈️' };
  return <span className="daily-icon">{icons[code] || '❓'}</span>;
};

const getWeatherDescription = (code) => {
  const descriptions = { 0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Rime Fog', 51: 'Light Drizzle', 53: 'Drizzle', 55: 'Dense Drizzle', 61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain', 80: 'Slight Showers', 81: 'Rain Showers', 82: 'Violent Showers', 95: 'Thunderstorm' };
  return descriptions[code] || 'Unknown';
};

const DailyForecast = ({ data }) => {
  if (!data || !data.daily || !data.daily.time) return null;

  const next7Days = data.daily.time.map((time, index) => ({
    time: new Date(time),
    code: data.daily.weather_code[index],
    maxTemp: data.daily.temperature_2m_max[index],
    minTemp: data.daily.temperature_2m_min[index],
    rain: data.daily.precipitation_probability_max ? data.daily.precipitation_probability_max[index] : 0,
  }));

  const formatDay = (date, index) => {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  return (
    <div className="forecast-card">
      <h2 className="details-title">7-Day Forecast</h2>
      <div className="daily-forecast-container">
        {next7Days.map((day, index) => (
          <div key={day.time.toISOString()} className="daily-item-card">
            <div className="daily-day-section">
              <p className="daily-day">{formatDay(day.time, index)}</p>
            </div>
            <div className="daily-weather-section">
              <SmallWeatherIcon code={day.code} />
              <div className="daily-temps">
                <p className="daily-temp-max">{Math.round(day.maxTemp)}°</p>
                <p className="daily-temp-min">{Math.round(day.minTemp)}°</p>
              </div>
            </div>
            <div className="daily-details-section">
              <p className="daily-description">{getWeatherDescription(day.code)}</p>
              <span className="daily-rain"><WiRaindrop /> {day.rain}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default DailyForecast;