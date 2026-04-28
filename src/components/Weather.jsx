import { useState, useEffect } from "react";

function Weather() {
  const API_KEY = "55140bef13c48664c68c05e193f57bf5";

  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [debouncedCity, setDebouncedCity] = useState(city);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(city);
    }, 500);

    return () => clearTimeout(timer);
  }, [city]);


  async function fetchWeather(cityName) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error("City not found");
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

 
  useEffect(() => {
    fetchWeather("Delhi");
  }, []);

  
  useEffect(() => {
    if (debouncedCity.trim() !== "") {
      fetchWeather(debouncedCity);
    }
  }, [debouncedCity]);

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <hr />

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      {weather && !loading && (
        <div>
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <h3>{Math.round(weather.main.temp)}°C</h3>

          <p>{weather.weather[0].description}</p>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </div>
      )}
    </div>
  );
}

export default Weather;