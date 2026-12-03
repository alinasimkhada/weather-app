import { useSettings } from '../hooks/useSettings.js'

const UNITS = [
  { value: 'celsius', label: '°C', name: 'Celsius' },
  { value: 'fahrenheit', label: '°F', name: 'Fahrenheit' },
]

// °C / °F switch. The choice is stored in localStorage by SettingsProvider.
export default function SettingsToggles() {
  const { unit, setUnit } = useSettings()

  return (
    <div className="segmented" role="group" aria-label="Temperature unit">
      {UNITS.map((option) => (
        <button
          key={option.value}
          type="button"
          className="segmented__option"
          aria-pressed={unit === option.value}
          aria-label={option.name}
          onClick={() => setUnit(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
