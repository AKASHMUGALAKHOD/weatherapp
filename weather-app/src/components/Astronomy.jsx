import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Astronomy = ({ city, setError }) => {
  const [loading, setLoading] = useState(false);
  const [astronomy, setAstronomy] = useState(null);
  const [date, setDate] = useState('');

  useEffect(() => {
    // Set default date to today
    setDate(new Date().toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (date) {
      fetchAstronomy();
    }
  }, [city, date]);

  const fetchAstronomy = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/astronomy?city=${encodeURIComponent(city)}&date=${date}`);
      if (response.data.error) {
        setError(response.data.error.message);
      } else {
        setAstronomy(response.data);
      }
    } catch (err) {
      setError('Failed to fetch astronomy data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading astronomy data...</div>;
  }

  if (!astronomy) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Astronomy Data</h3>
        <p>Search for a city to see astronomy information.</p>
      </div>
    );
  }

  const { location, astronomy: astroData } = astronomy;
  const astro = astroData.astro;

  return (
    <div className="astronomy-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Astronomy Data for {location.name}</h2>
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
        />
        <button className="history-btn" onClick={fetchAstronomy}>
          Get Astronomy Data
        </button>
      </div>

      <div className="astronomy-grid">
        <div className="astronomy-card">
          <h4>Sun</h4>
          <p><strong>Sunrise:</strong> {astro.sunrise}</p>
          <p><strong>Sunset:</strong> {astro.sunset}</p>
          <p><strong>Dawn:</strong> {astro.dawn || 'N/A'}</p>
          <p><strong>Dusk:</strong> {astro.dusk || 'N/A'}</p>
        </div>

        <div className="astronomy-card">
          <h4>Moon</h4>
          <p><strong>Moonrise:</strong> {astro.moonrise}</p>
          <p><strong>Moonset:</strong> {astro.moonset}</p>
          <p><strong>Phase:</strong> {astro.moon_phase}</p>
          <p><strong>Illumination:</strong> {astro.moon_illumination}%</p>
        </div>

        <div className="astronomy-card">
          <h4>Sun Position</h4>
          <p><strong>Solar Noon:</strong> Calculated from sunrise/sunset</p>
          <p><strong>Day Length:</strong> {calculateDayLength(astro.sunrise, astro.sunset)}</p>
          <p><strong>Golden Hour:</strong> Around sunrise/sunset</p>
        </div>

        <div className="astronomy-card">
          <h4>Moon Details</h4>
          <p><strong>Current Phase:</strong> {astro.moon_phase}</p>
          <p><strong>Illuminated:</strong> {astro.moon_illumination}%</p>
          <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
            {getMoonPhaseDescription(astro.moon_phase)}
          </p>
        </div>
      </div>

      <div style={{ marginTop: '30px', padding: '20px', background: '#f5f5f5', borderRadius: '15px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>About Moon Phases</h3>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          The moon phase indicates the portion of the Moon that is illuminated by the Sun as seen from Earth. 
          The illumination percentage shows how much of the Moon's visible surface is lit. 
          Moonrise and moonset times vary daily due to the Moon's orbit around Earth.
        </p>
      </div>
    </div>
  );
};

// Helper function to calculate day length
const calculateDayLength = (sunrise, sunset) => {
  if (!sunrise || !sunset) return 'N/A';
  
  try {
    const rise = new Date(`2000-01-01 ${sunrise}`);
    const set = new Date(`2000-01-01 ${sunset}`);
    let diff = (set - rise) / 1000 / 60 / 60; // hours
    
    if (diff < 0) diff += 24;
    
    const hours = Math.floor(diff);
    const minutes = Math.floor((diff - hours) * 60);
    return `${hours}h ${minutes}m`;
  } catch {
    return 'N/A';
  }
};

// Helper function to get moon phase description
const getMoonPhaseDescription = (phase) => {
  const descriptions = {
    'New Moon': 'The Moon is between Earth and Sun. Not visible from Earth.',
    'Waxing Crescent': 'A sliver of the Moon becomes visible, growing larger each night.',
    'First Quarter': 'Half of the Moon is illuminated, visible in the afternoon/evening.',
    'Waxing Gibbous': 'More than half illuminated, approaching full moon.',
    'Full Moon': 'The entire face of the Moon is illuminated by the Sun.',
    'Waning Gibbous': 'The illuminated portion begins to decrease after full moon.',
    'Last Quarter': 'Half of the Moon is illuminated, visible in the late night/morning.',
    'Waning Crescent': 'A decreasing sliver visible before the new moon.',
  };
  return descriptions[phase] || 'Moon phase information';
};

export default Astronomy;
