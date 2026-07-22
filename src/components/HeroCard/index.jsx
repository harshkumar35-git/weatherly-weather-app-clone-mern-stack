import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiNightClear,
} from "react-icons/wi";

import "./HeroCard.css";

function HeroCard({ weather }) {

  if (!weather) {
    return (
      <div className="hero-card">
        <h2>No Weather Data</h2>
      </div>
    );
  }

  const description =
    weather.description ||
    weather.weather ||
    weather.condition ||
    "Weather";

  const desc = description.toLowerCase();

  const getWeatherIcon = () => {

    if (desc.includes("clear") || desc.includes("sun")) {
      return <WiDaySunny className="weather-icon sunny-icon" />;
    }

    if (desc.includes("cloud")) {
      return <WiCloud className="weather-icon cloud-icon" />;
    }

    if (desc.includes("rain") || desc.includes("drizzle")) {
      return <WiRain className="weather-icon rain-icon" />;
    }

    if (desc.includes("thunder")) {
      return <WiThunderstorm className="weather-icon storm-icon" />;
    }

    if (desc.includes("snow")) {
      return <WiSnow className="weather-icon snow-icon" />;
    }

    return <WiNightClear className="weather-icon night-icon" />;
  };

  return (

    <div className={`hero-card ${desc}`}>

      {/* Weather Animation */}

      <div className="hero-animation">

        {(desc.includes("clear") || desc.includes("sun")) && (
          <>
            <div className="hero-sun-rays"></div>

            <div className="hero-cloud hero-cloud1"></div>

            <div className="hero-cloud hero-cloud2"></div>
          </>
        )}

        {desc.includes("cloud") && (
          <>
            <div className="hero-cloud hero-cloud1"></div>

            <div className="hero-cloud hero-cloud2"></div>

            <div className="hero-cloud hero-cloud3"></div>
          </>
        )}

        {(desc.includes("rain") || desc.includes("drizzle")) && (
          <div className="hero-rain"></div>
        )}

        {desc.includes("thunder") && (
          <>
            <div className="hero-rain"></div>

            <div className="hero-lightning"></div>
          </>
        )}

      </div>

      <div className="left">

        {getWeatherIcon()}

        <h1>{Math.round(weather.temperature)}°</h1>

        <h2>{weather.city}</h2>

        <p>{description}</p>

      </div>

      <div className="right">

        <div className="item">
          <span>🌡 Feels Like</span>
          <strong>{Math.round(weather.feelsLike || weather.temperature)}°C</strong>
        </div>

        <div className="item">
          <span>💧 Humidity</span>
          <strong>{weather.humidity}%</strong>
        </div>

        <div className="item">
          <span>🌬 Wind</span>
          <strong>{weather.windSpeed} km/h</strong>
        </div>

        <div className="item">
          <span>📈 Pressure</span>
          <strong>{weather.pressure || 1013} hPa</strong>
        </div>

      </div>

    </div>
  );
}

export default HeroCard;