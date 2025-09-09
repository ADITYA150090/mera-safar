"use client";
import { useEffect, useState } from "react";

interface WeatherWidgetProps {
  lat: number;
  lng: number;
}

interface Weather {
  temp: number;
  description: string;
}

// Map Open-Meteo weather codes to human-readable descriptions
const weatherCodeMap: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Drizzle: Light",
  53: "Drizzle: Moderate",
  55: "Drizzle: Dense",
  56: "Freezing drizzle: Light",
  57: "Freezing drizzle: Dense",
  61: "Rain: Slight",
  63: "Rain: Moderate",
  65: "Rain: Heavy",
  66: "Freezing rain: Light",
  67: "Freezing rain: Heavy",
  71: "Snow fall: Slight",
  73: "Snow fall: Moderate",
  75: "Snow fall: Heavy",
  77: "Snow grains",
  80: "Rain showers: Slight",
  81: "Rain showers: Moderate",
  82: "Rain showers: Violent",
  85: "Snow showers: Slight",
  86: "Snow showers: Heavy",
  95: "Thunderstorm: Slight or moderate",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

export default function WeatherWidget({ lat, lng }: WeatherWidgetProps) {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`
        );
        const data = await res.json();
        setWeather({
          temp: data.current_weather.temperature,
          description:
            weatherCodeMap[data.current_weather.weathercode] || "Unknown",
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchWeather();
  }, [lat, lng]);

  if (!weather) return <p>Loading weather...</p>;

  return (
    <div className="p-3 bg-gray-800 text-white rounded mt-4 inline-block">
      🌡 {weather.temp}°C – {weather.description}
    </div>
  );
}
