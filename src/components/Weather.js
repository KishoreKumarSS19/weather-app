import React, { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "3765c72849c40f1ce62a65d0dd8e585d";

  const getWeather = async () => {
    if (!city) return;

    try {
      setError("");
      const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

      setWeatherData(response.data);
    } catch (err) {
      setWeatherData(null);
      setError("City not found. Please enter a valid city name.");
    }
  };

  return (
    <div className="weather-card">
      <h1>Weather Report</h1>
      <p className="subtitle">I can give you a weather report about your city!</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter your City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Get Report</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weatherData && (
        <div className="result">
          <p><strong>Weather:</strong> {weatherData.weather[0].main}</p>
          <p><strong>Temperature:</strong> {weatherData.main.temp} °C</p>
          <p><strong>Description:</strong> {weatherData.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;