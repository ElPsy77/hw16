const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Server is running. Try GET /weather/:city',
    example: '/weather/almaty'
  });
});

app.get('/weather/:city', async (req, res) => {
  const { city } = req.params;

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoResponse = await axios.get(geoUrl);

    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      throw new Error(`City not found: ${city}`);
    }

    const place = geoResponse.data.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`;
    const weatherResponse = await axios.get(weatherUrl);

    if (!weatherResponse.data.current) {
      throw new Error('Weather data is unavailable');
    }

    const current = weatherResponse.data.current;

    res.json({
      city: place.name,
      country: place.country,
      temperature: current.temperature_2m,
      windSpeed: current.wind_speed_10m
    });
  } catch (error) {
    const message = error.message || 'Unknown error';

    res.status(500).json({
      error: 'Failed to fetch weather data',
      details: message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
