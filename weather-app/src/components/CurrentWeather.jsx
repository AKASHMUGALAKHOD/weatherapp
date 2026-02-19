import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CurrentWeather = ({ city, setError }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCurrentWeather();
  }, [city]);

  const fetchCurrentWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/current?city=${encodeURIComponent(city)}`);
      if (response.data.error) {
        setError(response.data.error.message);
        setWeather(null);
      } else {
        setWeather(response.data);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading current weather...</div>;
  }

  if (!weather) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Weather Data</h3>
        <p>Search for a city to see current weather conditions.</p>
      </div>
    );
  }

  const { location, current } = weather;

  return (
    <div className="current-weather">
      <h2 className="location-name">{location.name}</h2>
      <p className="location-info">
        {location.region}, {location.country} | Local Time: {location.localtime}
      </p>

      <div className="weather-main">
        <img
          src={current.condition.icon}
          alt={current.condition.text}
          className="weather-icon"
        />
        <div className="temperature">{current.temp_c}°C</div>
      </div>

      <p className="condition">{current.condition.text}</p>

      <div className="weather-details">
        <div className="detail-card">
          <h4>Feels Like</h4>
          <p>{current.feelslike_c}°C</p>
        </div>
        <div className="detail-card">
          <h4>Humidity</h4>
          <p>{current.humidity}%</p>
        </div>
        <div className="detail-card">
          <h4>Wind</h4>
          <p>{current.wind_kph} km/h {current.wind_dir}</p>
        </div>
        <div className="detail-card">
          <h4>Pressure</h4>
          <p>{current.pressure_mb} mb</p>
        </div>
        <div className="detail-card">
          <h4>Visibility</h4>
          <p>{current.vis_km} km</p>
        </div>
        <div className="detail-card">
          <h4>UV Index</h4>
          <p>{current.uv}</p>
        </div>
        <div className="detail-card">
          <h4>Cloud Cover</h4>
          <p>{current.cloud}%</p>
        </div>
        <div className="detail-card">
          <h4>Precipitation</h4>
          <p>{current.precip_mm} mm</p>
        </div>
        <div className="detail-card">
          <h4>Heat Index</h4>
          <p>{current.heatindex_c}°C</p>
        </div>
        <div className="detail-card">
          <h4>Dew Point</h4>
          <p>{current.dewpoint_c}°C</p>
        </div>
        <div className="detail-card">
          <h4>Wind Gust</h4>
          <p>{current.gust_kph} km/h</p>
        </div>
        <div className="detail-card">
          <h4>Wind Degree</h4>
          <p>{current.wind_degree}°</p>
        </div>
      </div>

      {current.air_quality && (
        <div className="aqi-container" style={{ marginTop: '30px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Air Quality Index</h3>
          <div className="aqi-components">
            <div className="component-card">
              <h5>CO</h5>
              <p>{current.air_quality.co?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>NO2</h5>
              <p>{current.air_quality.no2?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>O3</h5>
              <p>{current.air_quality.o3?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>SO2</h5>
              <p>{current.air_quality.so2?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>PM2.5</h5>
              <p>{current.air_quality.pm2_5?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>PM10</h5>
              <p>{current.air_quality.pm10?.toFixed(2) || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>US EPA Index</h5>
              <p>{current.air_quality['us-epa-index'] || 'N/A'}</p>
            </div>
            <div className="component-card">
              <h5>UK DEFRA Index</h5>
              <p>{current.air_quality['gb-defra-index'] || 'N/A'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrentWeather;
