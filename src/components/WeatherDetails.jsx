import { useSettings } from '../hooks/useSettings.js'
import { formatTemperature } from '../utils/temperature.js'
import { timeOf } from '../utils/time.js'

export default function WeatherDetails({ data }) {
  const { unit } = useSettings()
  const tiles = data && [
    { icon: '💧', label: 'Humidity', value: `${data.humidity}%`, tone: 'navy' },
    { icon: '🤗', label: 'Feels like', value: formatTemperature(data.feelsLike, unit) },
    { icon: '🌬️', label: 'Wind', value: `${Math.round(data.windSpeed)} km/h`, tone: 'lime' },
    { icon: '🕑', label: 'Local time', value: timeOf(data.observedAt) },
  ]

  return (
    <section className="panel" aria-labelledby="details-heading">
      <h2 id="details-heading" className="panel__title">Today's details</h2>
      <ul className="tiles">
        {!tiles && Array.from({ length: 4 }, (_, i) => <li key={i} className="tile skeleton" aria-hidden="true" />)}
        {tiles?.map((tile) => (
          <li key={tile.label} className={`tile${tile.tone ? ` tile--${tile.tone}` : ''}`}>
            <span className="tile__icon" aria-hidden="true">{tile.icon}</span>
            <span className="tile__label">{tile.label}</span>
            <span className="tile__value">{tile.value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
