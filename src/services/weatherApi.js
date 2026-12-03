import { describeWeatherCode } from '../utils/weatherCodes.js'

const BASE_URL = import.meta.env.VITE_WEATHER_API_URL || 'https://api.open-meteo.com/v1/forecast'

/**
 * Fetch current conditions plus a 7-day daily forecast for a city from the
 * Open-Meteo REST API, in a single request.
 * Always requests Celsius; the UI converts to Fahrenheit locally so that
 * switching units never triggers another network request.
 */
export async function fetchCurrentWeather(city, { signal } = {}) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
    forecast_days: '7',
    timezone: 'auto',
  })

  const response = await fetch(`${BASE_URL}?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`Weather service responded with ${response.status}`)
  }

  const data = await response.json()
  const current = data.current
  if (!current) {
    throw new Error('Weather service returned no current conditions')
  }

  const { label, icon, mood } = describeWeatherCode(current.weather_code)
  return {
    city,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    conditions: label,
    icon,
    mood,
    observedAt: current.time,
    forecast: toForecast(data.daily),
  }
}

// Open-Meteo returns daily data as parallel arrays; turn it into one object per day.
// Times are the city's local time, e.g. "2026-12-03T07:43".
function toForecast(daily) {
  if (!daily?.time) return []
  return daily.time.map((date, i) => {
    const { label, icon } = describeWeatherCode(daily.weather_code[i])
    return {
      date,
      max: daily.temperature_2m_max[i],
      min: daily.temperature_2m_min[i],
      conditions: label,
      icon,
      sunrise: daily.sunrise[i],
      sunset: daily.sunset[i],
    }
  })
}
