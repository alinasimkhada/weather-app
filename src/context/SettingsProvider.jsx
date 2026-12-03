import { useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { SettingsContext } from './settingsContext.js'

export function SettingsProvider({ children }) {
  // Saved in localStorage, so the choice survives refreshes and browser restarts.
  const [unit, setUnit] = useLocalStorage('weather-app:unit', 'celsius', ['celsius', 'fahrenheit'])

  const value = useMemo(() => ({ unit, setUnit }), [unit, setUnit])

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
