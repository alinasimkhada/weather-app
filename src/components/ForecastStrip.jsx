import { useSettings } from '../hooks/useSettings.js'
import { formatTemperature } from '../utils/temperature.js'
import { weekdayShort } from '../utils/time.js'

export default function ForecastStrip({ forecast }) {
  const { unit } = useSettings()

  return (
    <section className="panel" aria-labelledby="forecast-heading">
      <h2 id="forecast-heading" className="panel__title">7-day forecast</h2>
      <ol className="forecast">
        {forecast
          ? forecast.map((day, i) => (
              <li key={day.date} className={`day${i === 0 ? ' day--today' : ''}`}>
                <span className="day__name">{i === 0 ? 'Today' : weekdayShort(day.date)}</span>
                <span className="day__icon" role="img" aria-label={day.conditions}>{day.icon}</span>
                <span className="day__temps">
                  <span className="day__max" aria-label={`High ${formatTemperature(day.max, unit)}`}>
                    {formatTemperature(day.max, unit)}
                  </span>
                  <span className="day__min" aria-label={`Low ${formatTemperature(day.min, unit)}`}>
                    {formatTemperature(day.min, unit)}
                  </span>
                </span>
              </li>
            ))
          : Array.from({ length: 7 }, (_, i) => <li key={i} className="day skeleton" aria-hidden="true" />)}
      </ol>
    </section>
  )
}
