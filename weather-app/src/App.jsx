import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import History from './components/History';
import Astronomy from './components/Astronomy';
import Sports from './components/Sports';
import Search from './components/Search';
import AirQuality from './components/AirQuality';

const App = () => {
  const [city, setCity] = useState('London');
  const [searchInput, setSearchInput] = useState('');
  const [activeTab, setActiveTab] = useState('current');
  const [error, setError] = useState(null);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setCity(searchInput);
      setError(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleLocationSelect = (locationName) => {
    setCity(locationName);
    setSearchInput(locationName);
    setActiveTab('current');
  };

  const tabs = [
    { id: 'current', label: 'Current Weather' },
    { id: 'forecast', label: 'Forecast' },
    { id: 'history', label: 'History' },
    { id: 'airquality', label: 'Air Quality' },
    { id: 'astronomy', label: 'Astronomy' },
    { id: 'sports', label: 'Sports' },
    { id: 'search', label: 'Search Locations' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'current':
        return <CurrentWeather city={city} setError={setError} />;
      case 'forecast':
        return <Forecast city={city} setError={setError} />;
      case 'history':
        return <History city={city} setError={setError} />;
      case 'astronomy':
        return <Astronomy city={city} setError={setError} />;
      case 'sports':
        return <Sports city={city} setError={setError} />;
      case 'search':
        return <Search onSelect={handleLocationSelect} setError={setError} />;
      case 'airquality':
        return <AirQuality city={city} setError={setError} />;
      default:
        return <CurrentWeather city={city} setError={setError} />;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Weather Dashboard</h1>
        <p>Real-time weather information at your fingertips</p>
      </header>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Enter city name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="content">
        {error && <div className="error">{error}</div>}
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
