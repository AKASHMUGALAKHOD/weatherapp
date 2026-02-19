import React, { useState, useEffect } from 'react';
import axios from 'axios';

const POPULAR_CITIES = [
  { name: 'London', country: 'United Kingdom' },
  { name: 'New York', country: 'United States' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'Paris', country: 'France' },
  { name: 'Sydney', country: 'Australia' },
  { name: 'Dubai', country: 'United Arab Emirates' },
  { name: 'Singapore', country: 'Singapore' },
  { name: 'Mumbai', country: 'India' },
  { name: 'Berlin', country: 'Germany' },
  { name: 'Toronto', country: 'Canada' },
  { name: 'Madrid', country: 'Spain' },
  { name: 'Rome', country: 'Italy' },
  { name: 'Moscow', country: 'Russia' },
  { name: 'Beijing', country: 'China' },
  { name: 'Rio de Janeiro', country: 'Brazil' },
  { name: 'Cairo', country: 'Egypt' },
  { name: 'Bangkok', country: 'Thailand' },
  { name: 'Istanbul', country: 'Turkey' },
  { name: 'Seoul', country: 'South Korea' },
  { name: 'Mexico City', country: 'Mexico' },
];

const Search = ({ onSelect, setError }) => {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = React.useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    setSearched(true);
    setShowDropdown(false);
    
    try {
      const response = await axios.get(`/api/search?q=${encodeURIComponent(query)}`);
      if (response.data.error) {
        setError(response.data.error.message);
        setResults([]);
      } else {
        setResults(response.data);
      }
    } catch (err) {
      setError('Failed to search locations. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSelect = (location) => {
    const locationName = `${location.name}, ${location.country}`;
    onSelect(locationName);
  };

  const handleCityClick = (city) => {
    setQuery(city.name);
    setShowDropdown(false);
    onSelect(`${city.name}, ${city.country}`);
  };

  const filteredCities = POPULAR_CITIES.filter(city =>
    city.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-container-component">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2>Search Locations</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Find cities, towns, or regions around the world
        </p>
      </div>

      <div className="history-controls" style={{ position: 'relative' }} ref={dropdownRef}>
        <input
          type="text"
          className="date-input"
          placeholder="Enter location name..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyPress={handleKeyPress}
          style={{ width: '300px' }}
        />
        <button className="history-btn" onClick={handleSearch}>
          Search
        </button>
        
        {/* Popular Cities Dropdown */}
        {showDropdown && (
          <div 
            style={{
              position: 'absolute',
              top: '100%',
              left: '0',
              right: '0',
              background: 'white',
              border: '2px solid #ddd',
              borderRadius: '10px',
              marginTop: '5px',
              maxHeight: '300px',
              overflowY: 'auto',
              zIndex: 1000,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            <div style={{ padding: '10px 15px', borderBottom: '1px solid #eee', background: '#f8f9fa' }}>
              <strong style={{ color: '#667eea' }}>Popular Cities</strong>
            </div>
            {(query ? filteredCities : POPULAR_CITIES).map((city, index) => (
              <div
                key={index}
                onClick={() => handleCityClick(city)}
                style={{
                  padding: '12px 15px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #f0f0f0',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.target.style.background = 'white'}
              >
                <span style={{ fontWeight: 'bold', color: '#333' }}>{city.name}</span>
                <span style={{ color: '#666', marginLeft: '10px', fontSize: '0.9rem' }}>{city.country}</span>
              </div>
            ))}
            {query && filteredCities.length === 0 && (
              <div style={{ padding: '15px', color: '#666', textAlign: 'center' }}>
                No matching cities. Press Enter to search.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="search-results">
        {searched && results.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <h3>No Locations Found</h3>
            <p>No locations match your search for "{query}".</p>
            <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
              Try searching for a city name, airport code, or postal code.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <>
            <h3 style={{ marginBottom: '15px', color: '#333' }}>
              Found {results.length} location(s)
            </h3>
            <div className="location-list">
              {results.map((location, index) => (
                <div 
                  key={index} 
                  className="location-item"
                  onClick={() => handleSelect(location)}
                >
                  <h4>{location.name}</h4>
                  <p><strong>Region:</strong> {location.region}</p>
                  <p><strong>Country:</strong> {location.country}</p>
                  <p><strong>Latitude:</strong> {location.lat}°</p>
                  <p><strong>Longitude:</strong> {location.lon}°</p>
                  <p style={{ marginTop: '10px', color: '#667eea', fontSize: '0.85rem' }}>
                    Click to view weather
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div style={{ marginTop: '30px', padding: '20px', background: '#f5f5f5', borderRadius: '15px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>Search Tips</h3>
        <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
          <li>Search by city name (e.g., "London", "New York", "Tokyo")</li>
          <li>Use airport codes (e.g., "JFK", "LHR", "NRT")</li>
          <li>Search by postal/ZIP code (e.g., "10001", "SW1A 1AA")</li>
          <li>Include country for better results (e.g., "Paris, France")</li>
          <li>Search for landmarks (e.g., "Eiffel Tower", "Statue of Liberty")</li>
        </ul>
      </div>
    </div>
  );
};

export default Search;
