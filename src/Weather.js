import axios from "axios";
import React from "react";
import { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("");
  const handleCityChange = (event) => {
    setCity(event.target.value);
  };
  const [weather, setWeather] = useState();
  const handleClick = () => {
    fetchWeatherData();
  };
  const fetchWeatherData = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=df6d6d786ab6f426d3846c7ba217e6c0`
      );
      setWeather(response);
    } catch(error){
        console.log("Error in Fetching Weather Data", error);
    }
  };
  return (
    <div className="weather-container">
      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={handleCityChange}
      />
      <button onClick={handleClick}>Get Weather</button>
      {weather && <>
      <div className="weather-info">
        <h3>{weather.data.name}</h3>
        <p>Temp is {weather.data.main.temp}</p>
        <p>{weather.data.weather[0].description}</p>
      </div>
      </>}
    </div>
  );
}
