import { NavLink } from 'react-router-dom'
import SettingsToggles from './SettingsToggles.jsx'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Main">
        <NavLink to="/" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true" />
          SkyCast
        </NavLink>
        <ul className="navbar__links">
          {LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => (isActive ? 'navbar__link is-active' : 'navbar__link')}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <SettingsToggles />
      </nav>
    </header>
  )
}
