import "../styles/WeatherCard.css";
import WeatherIcon from "./WeatherIcon";

function WeatherCard({ weather }) {
  if (!weather) {
    return (
      <div className="weather-card">
        <h2>🌍 Search for a city</h2>
        <p>Enter a city name to view live weather.</p>
      </div>
    );
  }

  const weatherStatus = {
    0: "☀️ Clear Sky",
    1: "🌤️ Mainly Clear",
    2: "⛅ Partly Cloudy",
    3: "☁️ Cloudy",
    45: "🌫️ Fog",
    48: "🌫️ Dense Fog",
    51: "🌦️ Light Drizzle",
    53: "🌦️ Moderate Drizzle",
    55: "🌧️ Heavy Drizzle",
    61: "🌦️ Light Rain",
    63: "🌧️ Moderate Rain",
    65: "⛈️ Heavy Rain",
    71: "❄️ Light Snow",
    73: "❄️ Snow",
    75: "🌨️ Heavy Snow",
    80: "🌦️ Rain Showers",
    81: "🌧️ Moderate Showers",
    82: "⛈️ Violent Rain Showers",
    95: "⛈️ Thunderstorm"
  };

  return (
    <div className="weather-card">
      <h2>
        {weather.city}, {weather.country}
      </h2>
      <WeatherIcon code={weather.weatherCode} />

      <h1>{weather.temperature}°C</h1>

      <h3>
        {weatherStatus[weather.weatherCode] || "Weather Unavailable"}
      </h3>

      <div className="details">
        <div className="detail-box">
          <span>💧 Humidity</span>
          <h4>{weather.humidity}%</h4>
        </div>

        <div className="detail-box">
          <span>💨 Wind Speed</span>
          <h4>{weather.windSpeed} km/h</h4>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;