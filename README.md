<h1 align="center">🌤️ Skye — Weather App</h1>

Skye is a modern Android weather app built with React Native.
It provides accurate real-time conditions, hourly forecasts, and
weekly outlooks, while letting you search cities, pin locations
on a map, and save your favorite places for quick access.

<p align="center">
  <img src="@/../assets/screenshots/preview.gif" width="200" alt="Skye Demo"/>
</p>

## ✨ Features

- 📍 **Current location forecast** — automatically detects your location and shows live conditions
- 🕐 **Hourly forecast** — plan your day with hour-by-hour weather updates
- 📅 **7-day forecast** — stay ahead of the week with a full weekly outlook
- 🔍 **City search** — look up weather for any city around the world
- 🗺️ **Map picker** — select any location directly on an interactive map
- ⭐ **Saved cities** — bookmark your favorite cities for quick access

## 🛠️ Tech Stack

- React Native + Expo SDK 54
- TypeScript (strict mode)
- Redux Toolkit
- React Navigation
- Open-Meteo API
- Feature-Sliced Design (FSD) architecture
- axios

## 📸 Screenshots

| Home                                                          | Forecast                                                             | Saved                                                      | Map                                                      |
| ------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| <img src="@/../assets/screenshots/homepage.jpg" width="180"/> | <img src="@/../assets/screenshots/search-forecast.jpg" width="180"/> | <img src="@/../assets/screenshots/saved.jpg" width="180"/> | <img src="@/../assets/screenshots/map.jpg" width="180"/> |

---

## 📲 Try It Out

### Download APK

[Download latest build](https://expo.dev/accounts/olhalishenko/projects/skye-weather/builds/53b7f002-fb19-4865-b59c-1b90b55d7c92)

**Or use QR-Code**

<img src='@/../assets/screenshots/QRCode.png'>

> ⚠️ Note: The map screen requires a Google Maps API key to work in the
> installed APK. To use the map feature, run the app locally via Expo Go
> where the map works out of the box.

## Run locally

### Prerequisites

- Node.js 18+
- Expo Go app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

```bash
  git clone https://github.com/OlhaLishenko/Skye-weather.git
  cd skye-weather
  npm install
  npx expo start
```

Scan QR code with Expo Go app.
