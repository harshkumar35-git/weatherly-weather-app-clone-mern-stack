import getWeatherData, {
  getWeatherByCoordinates as getWeatherByCoordinatesService,
} from "../services/weatherService.js";

// Weather by City
export const getWeather = async (req, res) => {
  try {

    const city = req.params.city;

    const weather = await getWeatherData(city);

    res.status(200).json(weather);

  } catch (error) {

    res.status(404).json({
      message: error.message,
    });

  }
};

// Weather by Coordinates
export const getWeatherByCoordinates = async (req, res) => {
  try {

    const { latitude, longitude } = req.query;

    const weather = await getWeatherByCoordinatesService(
      latitude,
      longitude
    );

    res.status(200).json(weather);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};