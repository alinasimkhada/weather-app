import { useSettings } from '../hooks/useSettings.js'
import { formatTemperature } from '../utils/temperature.js'
import { longDate } from '../utils/time.js'

export default function WeatherCard({ city, status, data, error, onRetry }) {
  const { unit } = useSettings()

  if (status === 'error') {
    return (
      <div className="hero hero--error" role="alert">
        <p className="hero__message">Couldn't load the weather for {city.name}.</p>
        <p className="hero__detail">{error}</p>
        <button type="button" className="button button--light" onClick={onRetry}>Try again</button>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="hero hero--loading" aria-busy="true">
        <span className="hero__shine" aria-hidden="true" />
        <p className="hero__message">Loading weather for {city.name}…</p>
      </div>
    )
  }

  const isRefreshing = status === 'loading'
  // While a new city loads, the previous result stays on screen (dimmed), so label it with its own city.
  const shown = data.city

  return (
    <article className={`hero hero--${data.mood}${isRefreshing ? ' is-refreshing' : ''}`} aria-busy={isRefreshing} aria-live="polite">
      <div className="hero__top">
        <p className="hero__location">
          <span aria-hidden="true">📍</span> {shown.name}, {shown.country}
        </p>
        <p className="hero__date">{longDate(data.observedAt)}</p>
      </div>

      <div className="hero__body">
        <div className="hero__main">
          <p className="hero__label">Weather</p>
          <p className="hero__conditions">Now · {data.conditions}</p>
          <p className="hero__temp">{formatTemperature(data.temperature, unit)}</p>
          <p className="hero__feels">Feels like {formatTemperature(data.feelsLike, unit)}</p>
        </div>

        <div className="hero__aside">
          <span className="hero__icon" aria-hidden="true">{data.icon}</span>
          <dl className="hero__meta">
            <div className="hero__chip hero__chip--lime">
              <dt>Wind</dt>
              <dd>{Math.round(data.windSpeed)} km/h</dd>
            </div>
            <div className="hero__chip">
              <dt>Humidity</dt>
              <dd>{data.humidity}%</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  )
}
