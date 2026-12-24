
/* =========================================
   AdarshXAI - Weather Widget
   API: Open-Meteo | No API Key
========================================= */

(() => {
  "use strict";

  const API = "https://api.open-meteo.com/v1/forecast";
  const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";

  document.addEventListener("DOMContentLoaded", () => {
    initWeather();
  });

  function initWeather() {
    const cityInput = document.querySelector("#weather-city");
    const searchButton = document.querySelector("#weather-search");
    const output = document.querySelector("#weather-result");

    if (!cityInput || !searchButton || !output) return;

    searchButton.addEventListener("click", () => {
      searchCity(cityInput.value.trim());
    });

    cityInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        searchCity(cityInput.value.trim());
      }
    });

    // Default city
    cityInput.value = "Lucknow";
    searchCity("Lucknow");
  }

  async function searchCity(city) {
    const output = document.querySelector("#weather-result");

    if (!output || !city) return;

    output.textContent = "Loading weather...";

    try {
      const geoURL = `${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

      const geoResponse = await fetch(geoURL);

      if (!geoResponse.ok) {
        throw new Error("City search failed");
      }

      const geoData = await geoResponse.json();
      const place = geoData.results?.[0];

      if (!place) {
        output.textContent = "City not found. Try another city.";
        return;
      }

      const params = new URLSearchParams({
        latitude: place.latitude,
        longitude: place.longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
        forecast_days: "5"
      });

      const response = await fetch(`${API}?${params}`);

      if (!response.ok) {
        throw new Error("Weather request failed");
      }

      const data = await response.json();

      renderWeather(output, place, data);

    } catch (error) {
      console.error("Weather error:", error);
      output.textContent =
        "Weather unavailable. Check your internet connection and try again.";
    }
  }

  function getWeatherDescription(code) {
    const descriptions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      80: "Rain showers",
      81: "Moderate showers",
      82: "Heavy showers",
      95: "Thunderstorm",
      96: "Thunderstorm with hail",
      99: "Heavy thunderstorm"
    };

    return descriptions[code] || "Unknown conditions";
  }

  function renderWeather(output, place, data) {
    const current = data.current;
    const daily = data.daily;

    output.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = `${place.name}, ${place.country}`;

    const temperature = document.createElement("p");
    temperature.textContent =
      `${Math.round(current.temperature_2m)}°C`;

    const condition = document.createElement("p");
    condition.textContent = getWeatherDescription(current.weather_code);

    const details = document.createElement("p");
    details.textContent =
      `Feels like ${current.apparent_temperature}°C | Humidity ${current.relative_humidity_2m}% | Wind ${current.wind_speed_10m} km/h`;

    const forecastHeading = document.createElement("h4");
    forecastHeading.textContent = "5-Day Forecast";

    const forecast = document.createElement("div");
    forecast.className = "weather-forecast";

    daily.time.forEach((date, index) => {
      const item = document.createElement("div");
      item.className = "forecast-day";

      const day = document.createElement("strong");
      day.textContent = new Date(date + "T12:00:00").toLocaleDateString(
        undefined,
        { weekday: "short" }
      );

      const description = document.createElement("p");
      description.textContent =
        getWeatherDescription(daily.weather_code[index]);

      const range = document.createElement("p");
      range.textContent =
        `${Math.round(daily.temperature_2m_min[index])}° / ${Math.round(daily.temperature_2m_max[index])}°C`;

      item.append(day, description, range);
      forecast.appendChild(item);
    });

    output.append(
      heading,
      temperature,
      condition,
      details,
      forecastHeading,
      forecast
    );
  }
})();
