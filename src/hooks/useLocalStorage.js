import { useEffect, useState } from 'react'

/**
 * useState that is mirrored to localStorage.
 * Reads once on first render (lazy initialiser) and writes whenever the value changes.
 */
export function useLocalStorage(key, initialValue, allowedValues) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored === null) return initialValue
      const parsed = JSON.parse(stored)
      if (allowedValues && !allowedValues.includes(parsed)) return initialValue
      return parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be unavailable (private mode, quota). The app still works for this session.
    }
  }, [key, value])

  return [value, setValue]
}
