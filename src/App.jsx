import React, { useState, useEffect } from 'react';
import WeatherDetailsGrid from './components/WeatherDetailsGrid';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import './App.css';

const WeatherIcon = ({ code }) => {
  const icons = {
    0: '☀️', 1: '🌤️', 2: '⛅️', 3: '☁️', 45: '🌫️', 48: '🌫️', 51: '🌦️',
    53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '🌧️', 80: '🌧️', 81: '🌧️',
    82: '🌧️', 95: '⛈️',
  };
  return <span className="weather-icon">{icons[code] || '❓'}</span>;
};

const getWeatherDescription = (code) => {
  const descriptions = { 0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Rime Fog', 51: 'Light Drizzle', 53: 'Drizzle', 55: 'Dense Drizzle', 61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain', 80: 'Slight Showers', 81: 'Rain Showers', 82: 'Violent Showers', 95: 'Thunderstorm' };
  return descriptions[code] || 'Unknown Conditions';
};

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setIsLoading(false);
      setError("Geolocation is not supported. Please search for a city.");
      return;
    }
    const handleSuccess = async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,cloud_cover&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto`);
        const weatherJson = await weatherResponse.json();
        setWeatherData({ ...weatherJson, name: "Your Location" });
      } catch (err) {
        setError("Could not fetch weather data for your location.");
      } finally {
        setIsLoading(false);
      }
    };
    const handleError = (error) => {
      setIsLoading(false);
      setError(error.code === error.PERMISSION_DENIED ? "Location access denied. Please search for a city." : "Could not determine your location.");
    };
    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setIsLoading(true);
    setError(null);
    setWeatherData(null);
    try {
      const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
      const geoData = await geoResponse.json();
      if (!geoData.results || geoData.results.length === 0) throw new Error(`Could not find location: ${city}.`);
      const { latitude, longitude, name: cityName } = geoData.results[0];
      const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,cloud_cover&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto`);
      const weatherJson = await weatherResponse.json();
      setWeatherData({ ...weatherJson, name: cityName });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) return <div className="placeholder-text"><p>Loading weather data...</p></div>;
    if (error) return <p className="error-message">{error}</p>;
    if (weatherData) {
      return (
        <div className="fade-in">
          <div className="current-weather-card">
            <div className="current-weather-main">
              <h2 className="weather-description-large">
                {getWeatherDescription(weatherData.current.weather_code)}
              </h2>
              <p className="city-name">{weatherData.name}</p>
            </div>
            <div className="current-weather-temp">
              <p className="temperature">{Math.round(weatherData.current.temperature_2m)}°</p>
              <WeatherIcon code={weatherData.current.weather_code} />
            </div>
          </div>
          <WeatherDetailsGrid data={weatherData} />
          <HourlyForecast data={weatherData} />
          <DailyForecast data={weatherData} />
        </div>
      );
    }
    return <div className="placeholder-text"><p>Search for a city to see the weather forecast.</p></div>;
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <header className="app-header">
          <h1 className="main-title">Weather</h1>
          <form onSubmit={fetchWeather} className="search-form">
            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Search for another location..." className="search-input"/>
            <button type="submit" className="search-button" disabled={isLoading}>Search</button>
          </form>
        </header>
        <main>{renderContent()}</main>
      </div>
    </div>
  );
}
export default App;