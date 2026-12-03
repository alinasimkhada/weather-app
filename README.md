# SkyCast – Multi-Page Weather App

A responsive, client-side weather app built with **React**, **React Router** and **Vite**.
It fetches live weather from a third-party REST API and remembers your temperature unit in Local Storage.

## Features

- **Three routes with React Router:** Home (`/`), About (`/about`) and Contact (`/contact`), plus a 404 page.
  A shared `<Navbar>` uses `NavLink`, so moving between pages never reloads the browser.
- **Live weather dashboard (Home):**
  - On first load, a `useEffect` hook fetches weather for the default city (London).
  - A controlled `<select>` lists 7 cities (London, New York, Tokyo, Kathmandu, Sydney, Paris, Cairo).
    Choosing one triggers a new `fetch` for that city.
  - Shows **temperature, humidity and conditions**, plus feels-like, wind, local time,
    a **7-day forecast** and **sunrise/sunset**.
  - The page and the weather card are tinted to match the weather (sunny, cloudy, rainy…).
  - Loading shimmer while data arrives, and an error message with a "Try again" button.
- **Persistent setting:** the °C / °F toggle is saved to `localStorage`, so it survives refreshes and browser restarts.
- **Accessible contact form:** Name, Email and Message (`<textarea>`), each with an explicitly paired
  `<label htmlFor>`, plus inline validation.
- **Responsive:** works from phone width up to desktop.

## API choice: Open-Meteo

Weather data comes from [Open-Meteo](https://open-meteo.com/) (`https://api.open-meteo.com/v1/forecast`).

Why Open-Meteo:

- **No API key or sign-up.** The project runs straight after `npm install`, and there is no secret to leak in client-side code.
- **One request covers everything.** Current conditions, the 7-day forecast and sunrise/sunset come back in a single call.
- **Free for non-commercial use**, with CORS enabled so the browser can call it directly.

Each request sends the city's latitude and longitude. Open-Meteo returns a WMO weather code,
which `src/utils/weatherCodes.js` turns into a label ("Partly cloudy") and an icon.
Temperatures are always fetched in Celsius and converted on screen, so switching units never triggers another request.

## Getting started

Requirements: [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (npm comes with it).

```bash
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # lint the source with oxlint
```

## Environment variables / API keys

**None are required.** Open-Meteo does not use API keys.

Optionally, you can override the API endpoint by copying `.env.example` to `.env`:

```bash
VITE_WEATHER_API_URL=https://api.open-meteo.com/v1/forecast
```

## Project structure

```
src/
├── main.jsx                  # Entry: BrowserRouter + SettingsProvider
├── App.jsx                   # Layout and route table
├── index.css                 # All styles (design tokens, layout, components)
├── components/
│   ├── Navbar.jsx            # Shared navigation (NavLink) + unit toggle
│   ├── SettingsToggles.jsx   # °C / °F switch
│   ├── CitySelect.jsx        # Controlled <select> of cities
│   ├── WeatherCard.jsx       # Big current-weather card (loading / error / data)
│   ├── WeatherDetails.jsx    # Humidity, feels like, wind, local time tiles
│   ├── ForecastStrip.jsx     # 7-day forecast cards
│   └── SunTimes.jsx          # Sunrise / sunset arc
├── context/
│   ├── settingsContext.js    # React context object
│   └── SettingsProvider.jsx  # Holds the unit setting, saved to localStorage
├── hooks/
│   ├── useWeather.js         # Fetches weather when the city changes
│   ├── useLocalStorage.js    # useState mirrored to localStorage
│   └── useSettings.js        # Reads the settings context
├── services/
│   └── weatherApi.js         # The only place that calls Open-Meteo
├── data/
│   └── cities.js             # City list with coordinates
├── utils/
│   ├── weatherCodes.js       # WMO code → label, icon and mood
│   ├── temperature.js        # °C / °F formatting
│   └── time.js               # Local time and date helpers
└── pages/
    ├── Home.jsx              # Weather dashboard
    ├── About.jsx             # Build stack
    ├── Contact.jsx           # Contact form
    └── NotFound.jsx          # 404
```

## Avoiding infinite renders and stale data

- `useWeather` depends only on the selected `city` (a constant object from `cities.js`) and a retry counter,
  so the effect runs once on mount and once per city change, never in a loop.
- Each fetch gets an `AbortController`. Switching cities cancels the previous request, so a slow response
  can never overwrite the city you just picked.
- Loading state is derived during render instead of being set inside the effect, which avoids extra renders.
- `useLocalStorage` reads storage once (lazy `useState` initialiser) and writes only when the value changes.
  Invalid or missing stored values fall back to Celsius.

## Deployment

`npm run build` creates a static site in `dist/`. Because routing happens in the browser, the host must send
every path to `index.html`. `public/_redirects` already does this for Netlify. On Vercel, add a rewrite
from `/(.*)` to `/index.html`.
