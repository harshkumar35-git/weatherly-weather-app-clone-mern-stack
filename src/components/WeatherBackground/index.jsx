import "./WeatherBackground.css";

function WeatherBackground({ weather }) {

  const description = (
    weather?.description ||
    weather?.weather ||
    weather?.condition ||
    ""
  ).toLowerCase();

  let type = "sunny";

  if (description.includes("cloud"))
    type = "cloudy";

  if (description.includes("rain") || description.includes("drizzle"))
    type = "rainy";

  if (description.includes("thunder"))
    type = "storm";

  if (description.includes("snow"))
    type = "snow";

  if (description.includes("night"))
    type = "night";

  return (

    <div className={`weather-bg ${type}`}>

      {/* SUNNY */}

      {type === "sunny" && (
        <>
          <div className="sun"></div>

          <div className="cloud cloud1"></div>
          <div className="cloud cloud2"></div>
          <div className="cloud cloud3"></div>
        </>
      )}

      {/* CLOUDY */}

      {type === "cloudy" && (
        <>
          <div className="cloud cloud1"></div>
          <div className="cloud cloud2"></div>
          <div className="cloud cloud3"></div>
        </>
      )}

      {/* RAIN */}

      {type === "rainy" && (
        <>
          <div className="rain"></div>
          <div className="cloud cloud1"></div>
          <div className="cloud cloud2"></div>
        </>
      )}

      {/* STORM */}

      {type === "storm" && (
        <>
          <div className="rain"></div>
          <div className="lightning"></div>

          <div className="cloud cloud1"></div>
          <div className="cloud cloud2"></div>
          <div className="cloud cloud3"></div>
        </>
      )}

      {/* SNOW */}

      {type === "snow" && (
        <>
          <div className="snow"></div>
        </>
      )}

      {/* NIGHT */}

      {type === "night" && (
        <>
          <div className="stars"></div>
        </>
      )}

    </div>
  );
}

export default WeatherBackground;