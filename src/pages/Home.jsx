import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";

import weatherVideo from "../assets/images/weather-bg.mp4";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);

  const [loading, setLoading] = useState(false);
  const [recentCities, setRecentCities] = useState([]);

  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentWeather, setCurrentWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [greeting, setGreeting] = useState("");
  const [greetingIcon, setGreetingIcon] = useState("");

  useEffect(() => {

    const timer = setTimeout(() => {

        setShowIntro(false);

    },3000);

    return ()=>clearTimeout(timer);

},[]);
  

  /* =========================
      CLOCK & GREETING
  ========================= */

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      setCurrentTime(now);

      const hour = now.getHours();

      if (hour >= 5 && hour < 12) {
        setGreeting("Good Morning");
        setGreetingIcon("☀️");
      } else if (hour >= 12 && hour < 17) {
        setGreeting("Good Afternoon");
        setGreetingIcon("🌤");
      } else if (hour >= 17 && hour < 20) {
        setGreeting("Good Evening");
        setGreetingIcon("🌇");
      } else {
        setGreeting("Good Night");
        setGreetingIcon("🌙");
      }
    };

    updateClock();

    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, []);

  /* =========================
      RECENT SEARCHES
  ========================= */
  useEffect(() => {

  if (!navigator.geolocation) {
    setWeatherLoading(false);
    return;
  }

  navigator.geolocation.getCurrentPosition(

    async (position) => {

      try {

        const { latitude, longitude } = position.coords;

        const response = await fetch(
          `http://localhost:5000/api/weather/location/current?latitude=${latitude}&longitude=${longitude}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch weather");
        }

        const data = await response.json();

        setCurrentWeather(data);

      } catch (err) {

        console.log(err);

      } finally {

        setWeatherLoading(false);

      }

    },

    () => {

      setWeatherLoading(false);

    }

  );

}, []);
  
  useEffect(() => {
    const cities =
      JSON.parse(localStorage.getItem("recentCities")) || [];

    setRecentCities(cities);
  }, []);

  const saveRecentCity = (city) => {
    let cities =
      JSON.parse(localStorage.getItem("recentCities")) || [];

    cities = cities.filter(
      (item) => item.toLowerCase() !== city.toLowerCase()
    );

    cities.unshift(city);

    cities = cities.slice(0, 4);

    localStorage.setItem(
      "recentCities",
      JSON.stringify(cities)
    );

    setRecentCities(cities);
  };

  /* =========================
      SEARCH CITY
  ========================= */

  const handleSearch = async (city) => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/weather/${city}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      saveRecentCity(data.city);

      navigate("/dashboard", {
        state: data,
      });

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };
  <div className="current-weather-card">

  {weatherLoading ? (

    <h3>Loading Local Weather...</h3>

  ) : currentWeather ? (

    <>

      <h2>📍 {currentWeather.city}</h2>

      <div className="current-temp">

        {Math.round(currentWeather.temperature)}°C

      </div>

      <p>

        Feels Like {Math.round(currentWeather.feelsLike)}°C

      </p>

      <h3>

        {currentWeather.description}

      </h3>

    </>

  ) : (

    <h3>Location unavailable</h3>

  )}

</div>
  /* =========================
      CURRENT LOCATION
  ========================= */

  const handleLocationSearch = () => {

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          setLoading(true);

          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `http://localhost:5000/api/weather/location/current?latitude=${latitude}&longitude=${longitude}`
          );

          if (!response.ok) {
            throw new Error("Unable to fetch weather");
          }

          const data = await response.json();

          saveRecentCity(data.city);

          navigate("/dashboard", {
            state: data,
          });

        } catch (err) {
          alert(err.message);
        } finally {
          setLoading(false);
        }

      },

      () => {
        alert("Location permission denied");
      }

    );

  };

  return (
    <div className="home">

      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src={weatherVideo}
          type="video/mp4"
        />
      </video>
      {showIntro && (

<div className="intro-screen">

    <div className="intro-content">

        <h1>Weatherly</h1>

        <p>Your Personal Weather Companion</p>

    </div>

</div>

)}

      <div className={`overlay ${showIntro ? "hide-home" : "show-home"}`}>

        <Navbar />

        {/* Welcome Card */}

        <div className="welcome-card">

          <h2>
            {greetingIcon} {greeting}
          </h2>

          <h1 className="live-time">
            {currentTime.toLocaleTimeString()}
          </h1>

          <p className="live-date">
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

        </div>

        <div className="main-content">

          

          <SearchBar
            onSearch={handleSearch}
            onLocationSearch={handleLocationSearch}
          />

          {loading && (
            <h2
              style={{
                color: "white",
                marginTop: "20px",
              }}
            >
              Loading...
            </h2>
          )}

          <div className="recent-searches">

            <h2>Recent Searches</h2>

            {recentCities.length === 0 ? (

              <p style={{ color: "white" }}>
                No recent searches
              </p>

            ) : (

              recentCities.map((city, index) => (

                <div
                  key={index}
                  className="city-card"
                  onClick={() => handleSearch(city)}
                >
                  📍 {city}
                </div>

              ))

            )}

          </div>

        </div>

        <Footer />

      </div>

    </div>
  );
}

export default Home;