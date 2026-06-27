import React, { useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Container, Typography, Box, CircularProgress, Alert } from '@mui/material';
import Grid from '@mui/material/Grid';
import { theme } from './theme/theme';
import SearchBar from './components/SearchBar';
import WeatherDetails from './components/WeatherDetails';
import AirQuality from './components/AirQuality';
import ForecastCard from './components/ForecastCard';

import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm, WiFog } from 'react-icons/wi';

const getIconComponent = (iconCode) => {
  switch (iconCode) {
    case '01d': case '01n': return <WiDaySunny color="#FFB300" />;
    case '02d': case '02n': case '03d': case '03n': case '04d': case '04n': return <WiCloudy color="#6750A4" />;
    case '09d': case '09n': case '10d': case '10n': return <WiRain color="#0288D1" />;
    case '11d': case '11n': return <WiThunderstorm color="#D32F2F" />;
    case '13d': case '13n': return <WiSnow color="#00BCD4" />;
    default: return <WiFog color="#625B71" />;
  }
};

export default function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const fetchWeatherData = async (city) => {
    if (!API_KEY) {
      setError("Please add your OpenWeather API key inside App.jsx.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // 1. Fetch Current Weather Metrics
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
      );
      if (!currentRes.ok) throw new Error("City not found. Please try again.");
      const currentJson = await currentRes.json();
      
      const { lat, lon } = currentJson.coord;

      // 2. Concurrently fetch Air Pollution Index and 5-Day Forecast using coords
      const [pollutionRes, forecastRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`)
      ]);

      const pollutionJson = await pollutionRes.json();
      const forecastJson = await forecastRes.json();

      // 3. Transform OpenWeather data to clean local dashboard format
      // Group forecast lists by distinct calendar days (OpenWeather returns timestamps every 3 hours)
      const uniqueDays = {};
      forecastJson.list.forEach((item) => {
        const dateStr = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
        if (!uniqueDays[dateStr]) {
          uniqueDays[dateStr] = {
            day: dateStr,
            icon: getIconComponent(item.weather[0].icon),
            max: Math.round(item.main.temp_max),
            min: Math.round(item.main.temp_min)
          };
        } else {
          if (item.main.temp_max > uniqueDays[dateStr].max) uniqueDays[dateStr].max = Math.round(item.main.temp_max);
          if (item.main.temp_min < uniqueDays[dateStr].min) uniqueDays[dateStr].min = Math.round(item.main.temp_min);
        }
      });

      setWeatherData({
        city: currentJson.name,
        temp: Math.round(currentJson.main.temp),
        feelsLike: Math.round(currentJson.main.feels_like),
        humidity: currentJson.main.humidity,
        windSpeed: Math.round(currentJson.wind.speed * 3.6), // Convert m/s to km/h
        pressure: currentJson.main.pressure,
        description: currentJson.weather[0].description,
        weatherIcon: getIconComponent(currentJson.weather[0].icon),
        aqi: pollutionJson.list[0].main.aqi, // Returns numerical range index 1-5
        forecast: Object.values(uniqueDays).slice(0, 5) // Extract clean 5 days array
      });

    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Run initial city load mount lifecycle hook
  useEffect(() => {
    fetchWeatherData("London");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography variant="h4" component="h1" fontWeight="700" color="primary">
            Weather Pulse
          </Typography>
        </Box>

        <SearchBar onSearch={fetchWeatherData} />

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: '16px' }}>{error}</Alert>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
            <CircularProgress color="primary" size={50} />
          </Box>
        ) : (
          weatherData && (
            <Grid container spacing={3}>
              {/* Left Side Metrics Group Panel */}
              <Grid item xs={12} md={8}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <WeatherDetails data={weatherData} />
                  </Grid>
                  <Grid item xs={12}>
                    <AirQuality aqi={weatherData.aqi} />
                  </Grid>
                </Grid>
              </Grid>

              {/* Right Side Forecast Pane Panel */}
              <Grid item xs={12} md={4}>
                <ForecastCard forecast={weatherData.forecast} />
              </Grid>
            </Grid>
          )
        )}
      </Container>
    </ThemeProvider>
  );
}