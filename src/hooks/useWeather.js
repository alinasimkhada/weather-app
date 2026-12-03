import { useEffect, useState } from 'react'
import { fetchCurrentWeather } from '../services/weatherApi.js'

/**
 * Fetches the current weather whenever `city` changes (and on first mount).
 *
 * Why this never loops or shows the wrong city:
 * - `city` comes from the constant CITIES list, so its identity only changes
 *   when the user picks a different city.
 * - Each result is tagged with the request it belongs to. "Loading" is derived
 *   during render (the latest result is for an older request), so the effect
 *   only sets state when a response arrives.
 * - An AbortController cancels the previous request when the city changes.
 */
export function useWeather(city) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const requestKey = `${city.id}#${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    const key = `${city.id}#${attempt}`

    fetchCurrentWeather(city, { signal: controller.signal })
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setResult({ key, data: null, error: error.message })
      })

    return () => controller.abort()
  }, [city, attempt])

  const isCurrent = result.key === requestKey
  const status = !isCurrent ? 'loading' : result.error ? 'error' : 'success'

  return {
    status,
    // While a new city loads, keep showing the previous card (dimmed) instead of flashing empty.
    data: result.data,
    error: isCurrent ? result.error : null,
    retry: () => setAttempt((n) => n + 1),
  }
}
