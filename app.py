from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# WeatherAPI.com configuration
API_KEY = "54a8fab40c0d440fa3643550261802"
BASE_URL = "http://api.weatherapi.com/v1"

@app.route('/api/current', methods=['GET'])
def get_current_weather():
    """Get current weather for a location"""
    city = request.args.get('city', 'London')
    
    url = f"{BASE_URL}/current.json"
    params = {
        'key': API_KEY,
        'q': city,
        'aqi': 'yes'
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/forecast', methods=['GET'])
def get_forecast():
    """Get weather forecast for a location"""
    city = request.args.get('city', 'London')
    days = request.args.get('days', 3)
    
    url = f"{BASE_URL}/forecast.json"
    params = {
        'key': API_KEY,
        'q': city,
        'days': days,
        'aqi': 'yes',
        'alerts': 'yes'
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/history', methods=['GET'])
def get_history():
    """Get historical weather data"""
    city = request.args.get('city', 'London')
    date = request.args.get('date')
    
    if not date:
        # Default to yesterday
        date = (datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d')
    
    url = f"{BASE_URL}/history.json"
    params = {
        'key': API_KEY,
        'q': city,
        'dt': date
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/search', methods=['GET'])
def search_locations():
    """Search for locations"""
    query = request.args.get('q', '')
    
    url = f"{BASE_URL}/search.json"
    params = {
        'key': API_KEY,
        'q': query
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/timezone', methods=['GET'])
def get_timezone():
    """Get timezone information for a location"""
    city = request.args.get('city', 'London')
    
    url = f"{BASE_URL}/timezone.json"
    params = {
        'key': API_KEY,
        'q': city
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/sports', methods=['GET'])
def get_sports():
    """Get sports weather for a location"""
    city = request.args.get('city', 'London')
    
    url = f"{BASE_URL}/sports.json"
    params = {
        'key': API_KEY,
        'q': city
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/astronomy', methods=['GET'])
def get_astronomy():
    """Get astronomy data for a location"""
    city = request.args.get('city', 'London')
    date = request.args.get('date', datetime.now().strftime('%Y-%m-%d'))
    
    url = f"{BASE_URL}/astronomy.json"
    params = {
        'key': API_KEY,
        'q': city,
        'dt': date
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

@app.route('/api/ip', methods=['GET'])
def get_ip_lookup():
    """Get weather based on IP address"""
    ip = request.args.get('ip', 'auto:ip')
    
    url = f"{BASE_URL}/ip.json"
    params = {
        'key': API_KEY,
        'q': ip
    }
    
    response = requests.get(url, params=params)
    return jsonify(response.json()), response.status_code

if __name__ == '__main__':
    app.run(debug=True, port=5000)
