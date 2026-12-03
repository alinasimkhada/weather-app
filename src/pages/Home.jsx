import { useEffect, useState } from 'react'
import CitySelect from '../components/CitySelect.jsx'
import ForecastStrip from '../components/ForecastStrip.jsx'
import SunTimes from '../components/SunTimes.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import WeatherDetails from '../components/WeatherDetails.jsx'
import { DEFAULT_CITY_ID, findCity } from '../data/cities.js'
import { useWeather } from '../hooks/useWeather.js'

function greeting(date) {
  const hour = date.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function Home() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID)
  const city = findCity(cityId)
  const { status, data, error, retry } = useWeather(city)
  // Read the clock once when the page mounts (keeps render pure).
  const [now] = useState(() => new Date())
  const today = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const shown = status === 'error' ? null : data
  const mood = shown?.mood

  // Tint the page background to match the weather (sunny, rainy, cloudy…).
  // This syncs with the DOM outside React, which is what effects are for; it resets when leaving Home.
  useEffect(() => {
    if (!mood) return
    document.body.dataset.weather = mood
    return () => {
      delete document.body.dataset.weather
    }
  }, [mood])

  return (
    <div className="dashboard">
      <header className="dashboard__intro area-intro">
        <h1 className="greeting">{greeting(now)}!</h1>
        <p className="muted">{today}</p>
      </header>

      <div className="area-hero">
        <WeatherCard city={city} status={status} data={data} error={error} onRetry={retry} />
      </div>

      <div className="area-side">
        <section className="panel">
          <h2 className="panel__title">Location</h2>
          <CitySelect value={cityId} onChange={setCityId} />
        </section>
        <WeatherDetails data={shown} />
      </div>

      <div className="area-forecast">
        <ForecastStrip forecast={shown?.forecast} />
      </div>

      <div className="area-sun">
        <SunTimes today={shown?.forecast?.[0]} observedAt={shown?.observedAt} />
      </div>
    </div>
  )
}
