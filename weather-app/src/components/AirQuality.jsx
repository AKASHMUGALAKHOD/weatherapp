import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AirQuality = ({ city, setError }) => {
  const [loading, setLoading] = useState(false);
  const [airQuality, setAirQuality] = useState(null);

  useEffect(() => {
    fetchAirQuality();
  }, [city]);

  const fetchAirQuality = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/current?city=${encodeURIComponent(city)}`);
      if (response.data.error) {
        setError(response.data.error.message);
        setAirQuality(null);
      } else {
        setAirQuality(response.data);
      }
    } catch (err) {
      setError('Failed to fetch air quality data. Please try again.');
      setAirQuality(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading air quality data...</div>;
  }

  if (!airQuality) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Air Quality Data</h3>
        <p>Search for a city to see air quality information.</p>
      </div>
    );
  }

  const { location, current } = airQuality;
  const aqi = current.air_quality;

  if (!aqi) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h3>Air Quality Data Unavailable</h3>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Air quality information is not available for {location.name}.
        </p>
      </div>
    );
  }

  const getAQIStatus = (epaIndex) => {
    const statuses = {
      1: { label: 'Good', class: 'aqi-good', description: 'Air quality is satisfactory, and air pollution poses little or no risk.' },
      2: { label: 'Moderate', class: 'aqi-moderate', description: 'Air quality is acceptable. However, there may be a risk for some people.' },
      3: { label: 'Unhealthy for Sensitive Groups', class: 'aqi-unhealthy', description: 'Members of sensitive groups may experience health effects.' },
      4: { label: 'Unhealthy', class: 'aqi-unhealthy', description: 'Everyone may begin to experience health effects.' },
      5: { label: 'Very Unhealthy', class: 'aqi-unhealthy', description: 'Health warnings of emergency conditions.' },
      6: { label: 'Hazardous', class: 'aqi-unhealthy', description: 'Health alert: everyone may experience more serious health effects.' },
    };
    return statuses[epaIndex] || { label: 'Unknown', class: '', description: 'Air quality status unknown.' };
  };

  const epaIndex = aqi['us-epa-index'] || 1;
  const status = getAQIStatus(epaIndex);

  return (
    <div className="aqi-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Air Quality Index for {location.name}</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          {location.region}, {location.country}
        </p>
      </div>

      <div className="aqi-card">
        <h3>US EPA Air Quality Index</h3>
        <div className="aqi-value">{epaIndex}</div>
        <div className={`aqi-status ${status.class}`}>
          {status.label}
        </div>
        <p style={{ marginTop: '20px', maxWidth: '500px', margin: '20px auto 0' }}>
          {status.description}
        </p>
      </div>

      <h3 style={{ marginBottom: '15px', color: '#333' }}>Pollutant Components</h3>
      <div className="aqi-components">
        <div className="component-card">
          <h5>Carbon Monoxide (CO)</h5>
          <p>{aqi.co?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            From vehicle exhaust and fuel burning
          </p>
        </div>
        <div className="component-card">
          <h5>Nitrogen Dioxide (NO₂)</h5>
          <p>{aqi.no2?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            From vehicles and power plants
          </p>
        </div>
        <div className="component-card">
          <h5>Ozone (O₃)</h5>
          <p>{aqi.o3?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            Forms in sunlight with pollutants
          </p>
        </div>
        <div className="component-card">
          <h5>Sulfur Dioxide (SO₂)</h5>
          <p>{aqi.so2?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            From burning fossil fuels
          </p>
        </div>
        <div className="component-card">
          <h5>PM2.5</h5>
          <p>{aqi.pm2_5?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            Fine particles, most harmful
          </p>
        </div>
        <div className="component-card">
          <h5>PM10</h5>
          <p>{aqi.pm10?.toFixed(2) || 'N/A'} μg/m³</p>
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
            Coarse particles, dust and pollen
          </p>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>Air Quality Scale</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '15px', background: '#e8f5e9', borderRadius: '10px' }}>
            <div style={{ width: '30px', height: '30px', background: '#4caf50', borderRadius: '50%', marginRight: '15px' }}></div>
            <div>
              <strong>1 - Good</strong>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Air quality is satisfactory</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '15px', background: '#fff8e1', borderRadius: '10px' }}>
            <div style={{ width: '30px', height: '30px', background: '#ff9800', borderRadius: '50%', marginRight: '15px' }}></div>
            <div>
              <strong>2 - Moderate</strong>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Acceptable quality</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '15px', background: '#ffebee', borderRadius: '10px' }}>
            <div style={{ width: '30px', height: '30px', background: '#f44336', borderRadius: '50%', marginRight: '15px' }}></div>
            <div>
              <strong>3+ - Unhealthy</strong>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Health concerns for sensitive groups or everyone</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px', padding: '20px', background: '#f5f5f5', borderRadius: '15px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>Health Recommendations</h3>
        <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
          {epaIndex <= 2 && (
            <>
              <li>Enjoy outdoor activities</li>
              <li>Air quality is good for everyone</li>
              <li>Great time for outdoor exercise</li>
            </>
          )}
          {epaIndex === 3 && (
            <>
              <li>Sensitive individuals should limit prolonged outdoor exertion</li>
              <li>Consider indoor activities if you have respiratory issues</li>
              <li>Monitor air quality for changes</li>
            </>
          )}
          {epaIndex >= 4 && (
            <>
              <li>Avoid prolonged outdoor activities</li>
              <li>Keep windows closed</li>
              <li>Use air purifiers indoors</li>
              <li>Wear masks if going outside</li>
              <li>Stay hydrated</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AirQuality;
