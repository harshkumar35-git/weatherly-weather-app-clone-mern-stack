import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import WeatherCard from "../components/WeatherCard";
import Footer from "../components/Footer";

import weatherVideo from "../assets/images/weather-bg.mp4";
import "../styles/Weather.css";

function Weather() {
  const location = useLocation();
  const navigate = useNavigate();

  const weather = location.state;

  // If user refreshes page without data
  if (!weather) {
    return (
      <div className="weather-page">

        <video
          className="background-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={weatherVideo} type="video/mp4" />
        </video>

        <div className="overlay">

          <Navbar />

          <div className="weather-container">

            <h1>No Weather Data Found</h1>

            <button
              className="back-btn"
              onClick={() => navigate(-1)}
            >
              ← Back to Home
            </button>

          </div>

          <Footer />

        </div>

      </div>
    );
  }

  return (
    <div className="weather-page">

      {/* Background Video */}
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={weatherVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="overlay">

        <Navbar />

        <div className="weather-container">

          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <WeatherCard weather={weather} />

        </div>

        <Footer />

      </div>

    </div>
  );
}

export default Weather;