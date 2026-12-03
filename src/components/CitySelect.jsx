import { CITIES } from '../data/cities.js'

export default function CitySelect({ value, onChange, disabled }) {
  return (
    <div className="field">
      <label htmlFor="city-select">Choose a city</label>
      <div className="select-wrap">
        <select
          id="city-select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        >
          {CITIES.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}, {city.country}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
