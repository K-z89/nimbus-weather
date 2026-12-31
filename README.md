<div align="center">

<img src="assets/icon.svg" width="130" alt="Nimbus mascot">

# 🌤️ Nimbus Weather ✨ v5

### A tiny, cute weather app with animated skies ☁️🌧️❄️

*Big temperatures, glassy cards, drifting clouds — and a little cloud friend watching over your forecast* 🥰

![HTML](https://img.shields.io/badge/HTML5-vanilla-orange?style=for-the-badge&logo=html5)
![CSS](https://img.shields.io/badge/CSS3-animated-blue?style=for-the-badge&logo=css3)
![JS](https://img.shields.io/badge/JavaScript-no_build-yellow?style=for-the-badge&logo=javascript)
![PWA](https://img.shields.io/badge/PWA-installable-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</div>

---

## 🌈 What is this?

**Nimbus** is a complete weather web app inspired by the iPhone Weather experience — huge temperature, hourly forecast with a temperature curve, a 10-day outlook with range bars, and a grid of detail cards — all floating on a living sky that changes with the real conditions outside. ☀️🌙

No build step, no framework, no API key. Just open it and it works. 🚀

## ✨ Features

- 🌡️ **Hero display** — city, giant temperature, condition, high/low
- 🕐 **Hourly forecast** — 24 hours, icons, rain chances, temperature curve
- 📅 **10-day forecast** — range bars with a "now" dot, just like iOS
- 🧭 **Detail cards** — feels-like, UV gauge, wind compass, sunrise/sunset arc, precipitation, humidity + dew point, visibility, pressure gauge
- 🍃 **Air quality** — US AQI with a color gauge (Open-Meteo AQ)
- 🎬 **Animated sky** — gradient scenes for clear/cloudy/rain/snow/storm/fog, sun glow, moon, twinkling stars, drifting clouds, canvas rain & snow
- 🔍 **City search** — autocomplete powered by Open-Meteo geocoding
- 💖 **Saved cities** — tap the heart, chips are stored locally
- 📍 **Geolocation** — one tap to your local weather
- 🌍 **English / فارسی** — full RTL Persian mode with Persian digits
- 🎨 **12 themes** — Auto Sky, **Petroleum Indigo** (آبی نفتی و نیلی) ✦, **Cream Noir** (کرم و مشکی) ✦, Ocean, Aurora, Sunset, Rose, Forest, Lavender, Midnight, Sand and Mono, with a glass theme picker and live previews
- ⚙️ **Settings sheet** — theme, units, language and refresh in one place
- 🗣️ **Conditions summary** — an iPhone-style sentence about the day ahead
- ⚠️ **Severe-weather banner** — thunderstorms, heavy rain/snow, ice, damaging gusts and extreme UV
- 🌧️ **Precipitation chart** — the next 24 hours at a glance
- 💨 **Wind chart** — hourly wind with the peak highlighted
- 🌙 **Moon phase** — illumination, phase name and moon age
- 👆 **Swipe between saved cities** with iPhone-style page dots
- ✨ **Micro-polish** — animated temperature, skeleton shimmer, springy taps, scroll-snapping hours with fading edges
- 🌡️ **°C / °F toggle**
- 📱 **PWA** — installable, offline shell via service worker
- ♿ **Reduced motion** respected, responsive from phone to desktop
- 🛰️ **Precipitation radar** — animated RainViewer frames on a custom canvas, play/pause + scrubber
- 📈 **Hourly trend tabs** — feels-like / UV / wind charts
- 📅 **Tap any day** — detail sheet with that day's hours, sun times, rain, UV and wind
- 🏙️ **City list** — mini temperatures for saved cities, reorder, delete, star a default
- 📤 **Share card** — a pretty canvas-generated weather image to share or download, plus copy-summary
- 🏝️ **Live pill + city clock** — condition at a glance, ticking local time
- 🌇 **Golden & blue hour**, 🍃 **pollen + full AQI breakdown** (PM, ozone, NO₂, SO₂, CO)
- 🧸 **Mascot outfits** — sunglasses, umbrella, scarf or night cap depending on the weather
- ⚙️ **More settings** — 12/24h clock, wind & pressure units, auto-refresh interval, reduce-motion toggle
- ✨ **Parallax sky**, staggered card entrances, animated weather icons
- 🍎 **iPhone-fidelity layout (v4)** — SF-style typography, huge thin hero temperature, translucent material cards with hairline separators and symbol-style card headers, iOS order: hourly → 10-day → precipitation map → detail grid (UV, Sunset, Wind, Precipitation, Feels Like, Humidity, Visibility, Pressure, Air Quality, Moon)
- 📌 **Condensed header** — hero shrinks on scroll and city + temperature pin to the top, just like iOS
- 🌦️ **Next-hours precipitation** — 15-minute bars from Open-Meteo `minutely_15` with a plain-language summary
- 🏙️ **Full-screen city list** — gradient mini cards per city (local time, temperature, condition, H/L), search-to-add at the top, swipe to delete
- 🌅 **Living sky** — sun and moon travel across the sky by time of day, subtle film grain + vignette
- ⚙️ **iOS grouped settings** — grouped rows with hairlines and green switches
- 🌫️ **Condition sky layers (v5)** — wind-angled rain, snow, drifting fog bands, lightning flashes, parallax cloud layers, scroll-linked sky darkening and vibrant card material
- 📊 **Hourly metric tabs** — temperature / feels-like / precipitation / wind / UV inside the hourly card, area-filled curve, sunrise & sunset markers in the strip
- 📅 **Expandable days** — tap a day to expand inline (hourly mini strip + facts), full-detail sheet still available; range bars share one global week scale
- 🗺️ **Map layers** — Precipitation (RainViewer radar) / Temperature / Wind tabs with legend and timeline scrubber; temperature & wind are a local gradient approximation from forecast data
- 🧭 **iOS-exact detail sentences** — UV protection by level, feels-like vs actual, dew-point comfort, visibility sentence, pressure trend arrow, precipitation last/next 24h, AQI health guidance, approximate moonrise/moonset, dawn/dusk
- ℹ️ **About weather data** footer with last-updated time (Open-Meteo + RainViewer)
- 🧩 **Widget previews** — small & medium live widget mockups in settings with copy/share
- 📳 **Haptics** on taps (guarded `navigator.vibrate`), particles pause when the tab is hidden, keyboard-friendly tabs

## 🎨 Themes

Open the palette button (top bar) and pick a look — it is remembered on your device. Themes recolor the sky and glass surfaces while the live weather effects (clouds, rain, snow, stars) keep adapting to real conditions. The two signature themes are **Petroleum Indigo** — deep petroleum teal melting into indigo — and **Cream Noir** — warm cream surfaces with elegant black ink. 🖤🤍

## 🛰️ Data

All data comes from the free [Open-Meteo](https://open-meteo.com) APIs — forecast, geocoding, and air quality. No key needed. If the network is unavailable, Nimbus gracefully shows demo weather instead of breaking. 🛟

## 🚀 Run it

```bash
# any static server works
python3 -m http.server 8000
# then open http://localhost:8000
```

Or deploy straight to **GitHub Pages**: push this folder to a repo and enable Pages on the branch. Done. 🎉

## 🗂️ Structure

```
nimbus-weather/
├── index.html            # layout & cards
├── style.css             # glass surfaces + animated sky scenes
├── script.js             # data, rendering, particles, i18n
├── manifest.webmanifest  # PWA manifest
├── sw.js                 # service worker (offline shell)
└── assets/               # mascot icon (svg + png)
```

## 💙 Credits

Weather data by [Open-Meteo](https://open-meteo.com) · Radar by [RainViewer](https://www.rainviewer.com) · Made with ☁️ and love

## 📜 License

[MIT](LICENSE) — do whatever makes you happy 🌤️
