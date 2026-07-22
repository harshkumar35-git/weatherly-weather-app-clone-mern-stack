function WeatherIcon({ code }) {
  let icon = "☀️";

  if ([1, 2].includes(code)) icon = "🌤️";
  else if (code === 3) icon = "☁️";
  else if ([45, 48].includes(code)) icon = "🌫️";
  else if ([51, 53, 55].includes(code)) icon = "🌦️";
  else if ([61, 63, 65, 80, 81, 82].includes(code)) icon = "🌧️";
  else if ([71, 73, 75].includes(code)) icon = "❄️";
  else if (code === 95) icon = "⛈️";

  return (
    <div
      style={{
        fontSize: "80px",
        margin: "20px 0",
      }}
    >
      {icon}
    </div>
  );
}

export default WeatherIcon;