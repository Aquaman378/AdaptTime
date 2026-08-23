import { useState, useEffect } from 'react';

export function useWeather(lat = 38.6350, lon = -90.2350) {
  const [weather, setWeather] = useState({
    temp: 74,
    condition: 'Partly Cloudy',
    precipitationProb: 10,
    loading: true
  });

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=precipitation_probability`
        );
        const data = await res.json();
        
        if (data.current_weather) {
          const tempF = Math.round((data.current_weather.temperature * 9) / 5 + 32);
          setWeather({
            temp: tempF,
            condition: 'Clear Sky',
            precipitationProb: data.hourly?.precipitation_probability?.[0] || 0,
            loading: false
          });
        }
      } catch (err) {
        console.error("Failed to fetch weather data:", err);
        setWeather((prev) => ({ ...prev, loading: false }));
      }
    }

    fetchWeather();
    const interval = setInterval(fetchWeather, 10 * 60 * 1000); // Refresh every 10 mins
    return () => clearInterval(interval);
  }, [lat, lon]);

  return weather;
}