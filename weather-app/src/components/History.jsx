import React, { useState, useEffect } from 'react';
import axios from 'axios';

const History = ({ city, setError }) => {
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(null);
  const [date, setDate] = useState('');

  useEffect(() => {
    // Set default date to yesterday
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    setDate(yesterday.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (date) {
      fetchHistory();
    }
  }, [city, date]);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/history?city=${encodeURIComponent(city)}&date=${date}`);
      if (response.data.error) {
        setError(response.data.error.message);
      } else {
        setHistory(response.data);
      }
    } catch (err) {
      setError('Failed to fetch historical data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading historical data...</div>;
  }

  if (!history) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Historical Data</h3>
        <p>Search for a city to see historical weather.</p>
      </div>
    );
  }

  const { location, forecast } = history;
  const dayData = forecast.forecastday[0];

  const formatTime = (timeStr) => {
    const date = new Date(timeStr);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="history-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Historical Weather for {location.name}</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          {location.region}, {location.country}
        </p>
      </div>

      <div className="history-controls">
        <label>Select Date:</label>
        <input
          type="date"
          className="date-input"
          value={date}
          onChange={handleDateChange}
          max={new Date().toISOString().split('T')[0]}
        />
        <button className="history-btn" onClick={fetchHistory}>
          Get History
        </button>
      </div>

      <div className="history-data">
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
          Weather on {new Date(dayData.date).toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </h3>

        {/* Day Summary */}
        <div className="weather-details" style={{ marginBottom: '30px' }}>
          <div className="detail-card">
            <h4>Average Temperature</h4>
            <p>{dayData.day.avgtemp_c}°C</p>
          </div>
          <div className="detail-card">
            <h4>Max Temperature</h4>
            <p>{dayData.day.maxtemp_c}°C</p>
          </div>
          <div className="detail-card">
            <h4>Min Temperature</h4>
            <p>{dayData.day.mintemp_c}°C</p>
          </div>
          <div className="detail-card">
            <h4>Condition</h4>
            <p>{dayData.day.condition.text}</p>
          </div>
          <div className="detail-card">
            <h4>Avg Humidity</h4>
            <p>{dayData.day.avghumidity}%</p>
          </div>
          <div className="detail-card">
            <h4>UV Index</h4>
            <p>{dayData.day.uv}</p>
          </div>
          <div className="detail-card">
            <h4>Chance of Rain</h4>
            <p>{dayData.day.daily_chance_of_rain}%</p>
          </div>
          <div className="detail-card">
            <h4>Total Precipitation</h4>
            <p>{dayData.day.totalprecip_mm} mm</p>
          </div>
          <div className="detail-card">
            <h4>Max Wind</h4>
            <p>{dayData.day.maxwind_kph} km/h</p>
          </div>
          <div className="detail-card">
            <h4>Avg Visibility</h4>
            <p>{dayData.day.avgvis_km} km</p>
          </div>
          <div className="detail-card">
            <h4>Sunrise</h4>
            <p>{dayData.astro.sunrise}</p>
          </div>
          <div className="detail-card">
            <h4>Sunset</h4>
            <p>{dayData.astro.sunset}</p>
          </div>
        </div>

        {/* Hourly Data */}
        <h3 style={{ marginBottom: '15px', color: '#333' }}>Hourly Breakdown</h3>
        <div className="hourly-history">
          {dayData.hour.map((hour) => (
            <div key={hour.time} className="hour-card">
              <p style={{ fontWeight: 'bold' }}>{formatTime(hour.time)}</p>
              <img src={hour.condition.icon} alt={hour.condition.text} style={{ width: '40px' }} />
              <p>{hour.temp_c}°C</p>
              <p style={{ fontSize: '0.8rem', color: '#666' }}>{hour.condition.text}</p>
              <p style={{ fontSize: '0.8rem' }}>Hum: {hour.humidity}%</p>
              <p style={{ fontSize: '0.8rem' }}>Wind: {hour.wind_kph} km/h</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;
