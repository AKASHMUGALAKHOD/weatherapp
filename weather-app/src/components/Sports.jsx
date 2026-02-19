import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Sports = ({ city, setError }) => {
  const [loading, setLoading] = useState(false);
  const [sports, setSports] = useState(null);

  useEffect(() => {
    fetchSports();
  }, [city]);

  const fetchSports = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/sports?city=${encodeURIComponent(city)}`);
      if (response.data.error) {
        setError(response.data.error.message);
        setSports(null);
      } else {
        setSports(response.data);
      }
    } catch (err) {
      setError('Failed to fetch sports data. Please try again.');
      setSports(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading sports data...</div>;
  }

  if (!sports) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <h3>No Sports Data</h3>
        <p>Search for a city to see sports events.</p>
      </div>
    );
  }

  const { football, cricket, golf } = sports;

  return (
    <div className="sports-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Sports Weather</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Weather conditions for sporting events near {sports.location?.name || city}
        </p>
      </div>

      {/* Football */}
      {football && football.length > 0 && (
        <div className="sport-category">
          <h4>Football / Soccer Matches</h4>
          <div className="sport-list">
            {football.map((match, index) => (
              <div key={index} className="sport-item">
                <h5>{match.match}</h5>
                <p><strong>Stadium:</strong> {match.stadium}</p>
                <p><strong>Country:</strong> {match.country}</p>
                <p><strong>Region:</strong> {match.region}</p>
                <p><strong>Tournament:</strong> {match.tournament}</p>
                <p><strong>Start:</strong> {match.start}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cricket */}
      {cricket && cricket.length > 0 && (
        <div className="sport-category">
          <h4>Cricket Matches</h4>
          <div className="sport-list">
            {cricket.map((match, index) => (
              <div key={index} className="sport-item">
                <h5>{match.match}</h5>
                <p><strong>Stadium:</strong> {match.stadium}</p>
                <p><strong>Country:</strong> {match.country}</p>
                <p><strong>Region:</strong> {match.region}</p>
                <p><strong>Tournament:</strong> {match.tournament}</p>
                <p><strong>Start:</strong> {match.start}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Golf */}
      {golf && golf.length > 0 && (
        <div className="sport-category">
          <h4>Golf Tournaments</h4>
          <div className="sport-list">
            {golf.map((tournament, index) => (
              <div key={index} className="sport-item">
                <h5>{tournament.match}</h5>
                <p><strong>Course:</strong> {tournament.stadium}</p>
                <p><strong>Country:</strong> {tournament.country}</p>
                <p><strong>Region:</strong> {tournament.region}</p>
                <p><strong>Tournament:</strong> {tournament.tournament}</p>
                <p><strong>Start:</strong> {tournament.start}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Events Message */}
      {((!football || football.length === 0) && 
        (!cricket || cricket.length === 0) && 
        (!golf || golf.length === 0)) && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <h3>No Sporting Events Found</h3>
          <p>There are no major football, cricket, or golf events scheduled near {city} at this time.</p>
          <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>
            Try searching for a major city known for sporting events.
          </p>
        </div>
      )}

      <div style={{ marginTop: '30px', padding: '20px', background: '#f5f5f5', borderRadius: '15px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>About Sports Weather</h3>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Weather plays a crucial role in outdoor sports. This feature shows upcoming sporting events 
          in the searched location along with current weather conditions. Weather can affect match 
          schedules, player performance, and spectator experience.
        </p>
      </div>
    </div>
  );
};

export default Sports;
