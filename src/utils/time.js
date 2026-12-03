// Helpers for Open-Meteo local time strings like "2026-12-03T14:15".
// They are already in the city's own time zone, so we read them as plain text
// instead of converting through the browser's time zone.

export function timeOf(isoLocal) {
  return isoLocal ? isoLocal.slice(11, 16) : ''
}

export function minutesOf(isoLocal) {
  const [h, m] = timeOf(isoLocal).split(':').map(Number)
  return h * 60 + m
}

// Noon avoids any date shifting when the browser is in a very different time zone.
function dateOnly(isoDate) {
  return new Date(`${isoDate.slice(0, 10)}T12:00:00`)
}

export function weekdayShort(isoDate) {
  return dateOnly(isoDate).toLocaleDateString(undefined, { weekday: 'short' })
}

export function longDate(isoDate) {
  return dateOnly(isoDate).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })
}
