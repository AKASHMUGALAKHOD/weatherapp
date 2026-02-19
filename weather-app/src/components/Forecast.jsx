import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Forecast = ({ city, setError }) => {
  const [forecast, setForecast] = useState(null);
  const [days, setDays] = useState(3);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchForecast();
  }, [city, days]);

  const fetchForecast = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/forecast?city=${encodeURIComponent(city)}&days=${days}`);
      if (response.data.error) {
        setError(response.data.error.message);
        setForecast(null);
      } else {
        setForecast(response.data);
      }
    } catch (err) {
      setError('Failed to fetch forecast data. Please try again.');
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading forecast...</div>;
  }

  if (!forecast) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Forecast Data</h3>
        <p>Search for a city to see weather forecast.</p>
      </div>
    );
  }

  const { location, forecast: forecastData, alerts } = forecast;
  const forecastDays = forecastData.forecastday;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="forecast-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Weather Forecast for {location.name}</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          {location.region}, {location.country}
        </p>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>Forecast Days: </label>
        <select 
          value={days} 
          onChange={(e) => setDays(e.target.value)}
          style={{ padding: '8px 15px', borderRadius: '5px', border: '2px solid #ddd' }}
        >
          <option value={1}>1 Day</option>
          <option value={3}>3 Days</option>
          <option value={5}>5 Days</option>
          <option value={7}>7 Days</option>
          <option value={10}>10 Days</option>
        </select>
      </div>

      {/* Daily Forecast */}
      <h3 style={{ marginBottom: '15px', color: '#333' }}>Daily Forecast</h3>
      <div className="forecast-days">
        {forecastDays.map((day) => (
          <div key={day.date} className="forecast-card">
            <h4>{formatDate(day.date)}</h4>
            <img src={day.day.condition.icon} alt={day.day.condition.text} />
            <p style={{ margin: '10px 0' }}>{day.day.condition.text}</p>
            <div className="forecast-temps">
              <span className="max-temp">{day.day.maxtemp_c}°C</span>
              <span className="min-temp">{day.day.mintemp_c}°C</span>
            </div>
            <div style={{ marginTop: '15px', fontSize: '0.9rem' }}>
              <p>Rain: {day.day.daily_chance_of_rain}%</p>
              <p>Humidity: {day.day.avghumidity}%</p>
              <p>UV: {day.day.uv}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hourly Forecast - Show for first day */}
      <div className="hourly-forecast">
        <h3 style={{ marginBottom: '15px', color: '#333' }}>
          Hourly Forecast - {formatDate(forecastDays[0].date)}
        </h3>
        <div className="hourly-container">
          {forecastDays[0].hour.map((hour) => {
            const hourTime = new Date(hour.time).getHours();
            return (
              <div key={hour.time} className="hour-card">
                <p style={{ fontWeight: 'bold' }}>{hourTime}:00</p>
                <img src={hour.condition.icon} alt={hour.condition.text} style={{ width: '40px' }} />
                <p>{hour.temp_c}°C</p>
                <p style={{ fontSize: '0.8rem', color: '#666' }}>{hour.condition.text}</p>
                <p style={{ fontSize: '0.8rem' }}>Rain: {hour.chance_of_rain}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weather Alerts */}
      {alerts && alerts.alert && alerts.alert.length > 0 && (
        <div className="alerts-container">
          <h3 style={{ marginBottom: '15px', color: '#333' }}>Weather Alerts</h3>
          {alerts.alert.map((alert, index) => (
            <div key={index} className={`alert-card ${alert.severity === 'Severe' ? 'severe' : ''}`}>
              <h4>{alert.headline}</h4>
              <p><strong>Event:</strong> {alert.event}</p>
              <p><strong>Effective:</strong> {alert.effective}</p>
              <p><strong>Expires:</strong> {alert.expires}</p>
              <p><strong>Description:</strong> {alert.desc}</p>
              <p><strong>Instruction:</strong> {alert.instruction}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Forecast;
