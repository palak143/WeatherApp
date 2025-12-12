import React, { useState } from "react";
import "./weather.css";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    if (city === "") return;

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=9a7cb5c507870cd0efa24a867a546072`;
      const response = await fetch(url);
      const result = await response.json();
      setData(result);
    } catch (error) {
      alert("Error fetching data");
    }
  };

  const getBackgroundClass = () => {
    if (!data || !data.main) return "default-bg";

    const temp = data.main.temp;

    if (temp <= 10) return "winter-bg";     // Cold weather
    if (temp > 10 && temp <= 25) return "normal-bg"; // Pleasant weather
    if (temp > 25) return "summer-bg";     // Hot weather

    return "default-bg";
  };

  return (
    <div className={`container ${getBackgroundClass()}`}>
      <h2>Weather Forecast</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {data && data.main ? (
        <div className="weather-card">
          <h3>{data.name}, {data.sys.country}</h3>
          <p className="temp">{data.main.temp}°C</p>
          <p>Weather: {data.weather[0].main}</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind Speed: {data.wind.speed} m/s</p>
        </div>
      ) : data && data.cod === "404" ? (
        <p className="error">City Not Found</p>
      ) : null}
    </div>
  );
}

export default Weather;
