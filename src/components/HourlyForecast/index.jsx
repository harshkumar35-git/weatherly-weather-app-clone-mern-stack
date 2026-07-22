import "./HourlyForecast.css";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiThunderstorm,
} from "react-icons/wi";

const data = [
  { time: "Now", temp: 28, icon: <WiDaySunny /> },
  { time: "2 PM", temp: 29, icon: <WiCloud /> },
  { time: "3 PM", temp: 30, icon: <WiCloud /> },
  { time: "4 PM", temp: 29, icon: <WiRain /> },
  { time: "5 PM", temp: 28, icon: <WiRain /> },
  { time: "6 PM", temp: 27, icon: <WiThunderstorm /> },
  { time: "7 PM", temp: 26, icon: <WiCloud /> },
  { time: "8 PM", temp: 25, icon: <WiCloud /> },
];

function HourlyForecast() {
  return (
    <div className="hourly-card glass">

      <div className="hourly-header">
        <h2>Hourly Forecast</h2>
      </div>

      <div className="hourly-scroll">

        {data.map((item, index) => (

          <div className="hour-item" key={index}>

            <p>{item.time}</p>

            <div className="hour-icon">
              {item.icon}
            </div>

            <h3>{item.temp}°</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default HourlyForecast;