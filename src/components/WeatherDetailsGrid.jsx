import React from 'react';
import InfoCard from './InfoCard';
import { WiStrongWind, WiHumidity, WiThermometer, WiCloudy, WiSunrise, WiSunset } from 'react-icons/wi';

const WeatherDetailsGrid = ({ data }) => {
  if (!data || !data.current || !data.daily) return null;
  
  const { apparent_temperature, relative_humidity_2m, wind_speed_10m, cloud_cover } = data.current;
  const { temperature_2m_max, temperature_2m_min, sunrise, sunset } = data.daily;

  const sunriseTime = new Date(sunrise[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const sunsetTime = new Date(sunset[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div className="details-container">
      <h2 className="details-title">Weather details</h2>
      <div className="details-grid">
        <InfoCard 
          icon={<WiThermometer size={24} />}
          title="Feels like"
          value={Math.round(apparent_temperature)}
          unit="°"
          description={`High: ${Math.round(temperature_2m_max[0])}° / Low: ${Math.round(temperature_2m_min[0])}°`}
        />
        <InfoCard 
          icon={<WiStrongWind size={24} />}
          title="Wind"
          value={Math.round(wind_speed_10m)}
          unit="km/h"
        />
        <InfoCard 
          icon={<WiHumidity size={24} />}
          title="Humidity"
          value={relative_humidity_2m}
          unit="%"
        />
        <InfoCard 
          icon={<WiCloudy size={24} />}
          title="Cloud cover"
          value={cloud_cover}
          unit="%"
        />
        <InfoCard 
          icon={<WiSunrise size={24} />}
          title="Sunrise"
          value={sunriseTime}
        />
        <InfoCard 
          icon={<WiSunset size={24} />}
          title="Sunset"
          value={sunsetTime}
        />
      </div>
    </div>
  );
};
export default WeatherDetailsGrid;