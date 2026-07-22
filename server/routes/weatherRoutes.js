import express from "express";

import {
  getWeather,
  getWeatherByCoordinates,
} from "../controllers/weatherController.js";

const router = express.Router();

// Current location weather
router.get("/location/current", getWeatherByCoordinates);

// Search by city
router.get("/:city", getWeather);

export default router;