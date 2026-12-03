export function formatTemperature(celsius, unit) {
  const value = unit === 'fahrenheit' ? (celsius * 9) / 5 + 32 : celsius
  const symbol = unit === 'fahrenheit' ? '°F' : '°C'
  return `${Math.round(value)}${symbol}`
}
