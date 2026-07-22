import "../styles/Dashboard.css";
import { useLocation } from "react-router-dom";
import HeroCard from "../components/HeroCard";
import WeatherBackground from "../components/WeatherBackground";
import HourlyForecast from "../components/HourlyForecast";
import { useEffect, useState } from "react";
function Dashboard() {
    const location = useLocation();

const weather = location.state;

console.log(weather);

// Temporary: Local system time se day/night detect
const currentHour = new Date().getHours();

const isNight = currentHour >= 18 || currentHour < 6;
   let weatherClass = "default-bg";

if (weather) {

  const desc = (
    weather.description ||
    weather.weather ||
    weather.condition ||
    ""
  ).toLowerCase();

  if (desc.includes("clear") || desc.includes("sun")) {

    weatherClass = "sunny";

  } else if (desc.includes("cloud")) {

    weatherClass = "cloudy";

  } else if (desc.includes("rain") || desc.includes("drizzle")) {

    weatherClass = "rainy";

  } else if (desc.includes("thunder")) {

    weatherClass = "storm";

  }

}

  return (

    <div className={`dashboard ${weatherClass} ${isNight ? "night-mode" : "day-mode"}`}>
        {isNight && (
  <div className="night-background">

    <div className="moon"></div>

    <div className="stars"></div>

  </div>
)}

  <WeatherBackground weather={weather} />

  {weatherClass === "rainy" && (
    <div className="rain"></div>
  )}



      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          ☀
        </div>

        <nav>

          <button>🏠</button>

          <button>🔍</button>

          <button>⭐</button>

          <button>⚙</button>

        </nav>

      </aside>

      {/* Main */}

      <main className="dashboard-main">

  {/* Top Header */}

  <header className="topbar">

    <div className="location">

      <h2>📍 {weather?.city || "Dehradun"}, India</h2>

      <p>{weather?.description || "Live Weather Dashboard"}</p>

    </div>

    <div className="top-actions">

      <button className="search-btn">
        🔍 Search
      </button>

    </div>

  </header>

  {/* HERO */}

  <section className="hero">
    <div className="hero-effects">

  {(weatherClass === "sunny" || weatherClass === "default-bg") && (
    <>
      <div className="inside-sun"></div>

      <div className="inside-cloud cloud-a"></div>

      <div className="inside-cloud cloud-b"></div>
    </>
  )}

  {weatherClass === "cloudy" && (
    <>
      <div className="inside-cloud cloud-a"></div>

      <div className="inside-cloud cloud-b"></div>

      <div className="inside-cloud cloud-c"></div>
    </>
  )}

  {weatherClass === "rainy" && (
    <div className="inside-rain"></div>
  )}

  {weatherClass === "storm" && (
    <>
      <div className="inside-rain"></div>

      <div className="inside-lightning"></div>
    </>
  )}

</div>

    {/* LEFT */}

    <div className="hero-card glass">

      <div className="hero-left">

        <div className="weather-icon">

    {weatherClass === "sunny" &&
        (isNight ? "🌙" : "☀️")
    }

    {weatherClass === "cloudy" &&
        (isNight ? "☁️" : "⛅")
    }

    {weatherClass === "rainy" && "🌧️"}

    {weatherClass === "storm" && "⛈️"}

    {weatherClass === "snow" && "❄️"}

    {weatherClass === "default-bg" &&
        (isNight ? "🌙" : "🌤️")
    }

</div>

        <h1>

          {Math.round(weather?.temperature ?? 0)}°

        </h1>

        <h2>

          {weather?.city}

        </h2>

        <p>

          {weather?.description}

        </p>

      </div>

      {/* RIGHT */}

      <div className="hero-right">

        <div className="small-card">

          🌡

          <span>Feels Like</span>

          <h3>

            {Math.round(
              weather?.feelsLike ??
              weather?.temperature ??
              0
            )}°

          </h3>

        </div>

        <div className="small-card">

          💧

          <span>Humidity</span>

          <h3>{weather?.humidity}%</h3>

        </div>

        <div className="small-card">

          🌬

          <span>Wind</span>

          <h3>{weather?.windSpeed} km/h</h3>

        </div>

        <div className="small-card">

          📈

          <span>Pressure</span>

          <h3>

            {weather?.pressure || 1013} hPa

          </h3>

        </div>

      </div>

    </div>

    {/* RIGHT PANEL */}

    <div className="live-card glass">

      <h3>Live Conditions</h3>

      <div className="live-items">

        <div>

          <span>Humidity</span>

          <h2>{weather?.humidity}%</h2>

        </div>

        <div>

          <span>Wind</span>

          <h2>{weather?.windSpeed} km/h</h2>

        </div>

        <div>

          <span>Pressure</span>

          <h2>{weather?.pressure || 1013}</h2>

        </div>

        <div>

          <span>Feels Like</span>

          <h2>

            {Math.round(
              weather?.feelsLike ??
              weather?.temperature ??
              0
            )}°

          </h2>

        </div>

      </div>

    </div>

  </section>

  {/* LOWER GRID */}

  <section className="dashboard-grid">

    <div className="glass hourly-card">

<h3>Hourly Forecast</h3>

<div className="hourly-list">

{[
["Now","☁",18],
["2 PM","☁",19],
["3 PM","☁",20],
["4 PM","🌧",20],
["5 PM","🌧",19],
["6 PM","☁",18],
["7 PM","☁",17],
["8 PM","🌙",16],

].map((item,index)=>(

<div className="hour-box" key={index}>

<p>{item[0]}</p>

<h2>{item[1]}</h2>

<h3>{item[2]}°</h3>

</div>

))}

</div>

</div>

    


    <div className="glass grid-card wind-map-card">

  <h3>🌬 Wind Map</h3>

  <div className="wind-circle">

    <div className="wind-arrow">🧭</div>

    <div className="wind-speed">

      {weather?.windSpeed || 0}

      <span>km/h</span>

    </div>

  </div>

  <div className="wind-info">

    <div>

      <small>Direction</small>

      <strong>{weather?.windDirection || "NW"}</strong>

    </div>

    <div>

      <small>Pressure</small>

      <strong>{weather?.pressure || 1013} hPa</strong>

    </div>

  </div>

</div>


    <div className="glass details-card">

<h2>Today's Highlights</h2>

<div className="details-grid">

<div className="detail-box">

<span>🌞 UV Index</span>

<h3>7.2</h3>

<p>High</p>

</div>

<div className="detail-box">

<span>👀 Visibility</span>

<h3>10 km</h3>

<p>Clear</p>

</div>

<div className="detail-box">

<span>🌅 Sunrise</span>

<h3>05:42 AM</h3>

</div>

<div className="detail-box">

<span>🌇 Sunset</span>

<h3>06:58 PM</h3>

</div>

<div className="detail-box">

<span>🌬 Air Quality</span>

<h3>52 AQI</h3>

<p>Good</p>

</div>

<div className="detail-box">

<span>💧 Dew Point</span>

<h3>18°C</h3>

</div>

</div>

</div>


<div className="glass grid-card">

  <h3>🌍 Environment</h3>

  <div className="environment">

    <div className="env-box">

      <span>🌫</span>

      <p>Air Quality</p>

      <strong>Good</strong>

    </div>

    <div className="env-box">

      <span>☀</span>

      <p>Sunrise</p>

      <strong>05:42 AM</strong>

    </div>

    <div className="env-box">

      <span>🌇</span>

      <p>Sunset</p>

      <strong>06:57 PM</strong>

    </div>

    <div className="env-box">

      <span>🌙</span>

      <p>Moon Phase</p>

      <strong>Waxing</strong>

    </div>

  </div>

</div>

  </section>

</main>

    </div>
  );
}


export default Dashboard;