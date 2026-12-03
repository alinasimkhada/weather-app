import { minutesOf, timeOf } from '../utils/time.js'

// Semicircle from sunrise (left) to sunset (right); the dot shows where the sun is now.
const R = 80
const CX = 100
const CY = 95

export default function SunTimes({ today, observedAt }) {
  if (!today) {
    return (
      <section className="panel" aria-busy="true">
        <h2 className="panel__title">Sunrise &amp; sunset</h2>
        <div className="skeleton sun__skeleton" />
      </section>
    )
  }

  const rise = minutesOf(today.sunrise)
  const set = minutesOf(today.sunset)
  const now = minutesOf(observedAt)
  const progress = Math.min(1, Math.max(0, (now - rise) / (set - rise)))
  const isDaytime = now >= rise && now <= set

  const angle = Math.PI * (1 - progress)
  const sunX = CX + R * Math.cos(angle)
  const sunY = CY - R * Math.sin(angle)
  const daylight = set - rise
  const arcLength = Math.PI * R

  return (
    <section className="panel" aria-labelledby="sun-heading">
      <h2 id="sun-heading" className="panel__title">Sunrise &amp; sunset</h2>
      <svg className="sun__arc" viewBox="0 0 200 110" aria-hidden="true">
        <path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`} className="sun__track" />
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          className="sun__done"
          strokeDasharray={`${arcLength * progress} ${arcLength}`}
        />
        <line x1="10" y1={CY} x2="190" y2={CY} className="sun__horizon" />
        {isDaytime && <circle cx={sunX} cy={sunY} r="9" className="sun__dot" />}
      </svg>
      <dl className="sun__times">
        <div>
          <dt><span aria-hidden="true">🌅</span> Sunrise</dt>
          <dd>{timeOf(today.sunrise)}</dd>
        </div>
        <div>
          <dt><span aria-hidden="true">🌇</span> Sunset</dt>
          <dd>{timeOf(today.sunset)}</dd>
        </div>
      </dl>
      <p className="sun__daylight muted">
        {Math.floor(daylight / 60)}h {daylight % 60}m of daylight
        {isDaytime ? '' : ' · the sun is down'}
      </p>
    </section>
  )
}
