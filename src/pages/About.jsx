const FEATURES = [
  { icon: '🌍', title: 'Pick a city', text: 'Choose from seven cities around the world and see their weather right away.' },
  { icon: '📅', title: 'Plan your week', text: 'A 7-day forecast plus today’s sunrise and sunset times.' },
  { icon: '🌡️', title: 'Your units', text: 'Switch between °C and °F. We’ll remember your choice next time.' },
]

const STACK = [
  { icon: '⚛️', name: 'React', text: 'Builds every screen out of small, reusable pieces.' },
  { icon: '🧭', name: 'React Router', text: 'Moves between pages instantly, without reloading.' },
  { icon: '⚡', name: 'Vite', text: 'Runs the app while we build it and packages it for the web.' },
  { icon: '🌦️', name: 'Open-Meteo', text: 'A free weather service that supplies the live data.' },
  { icon: '💾', name: 'Local Storage', text: 'Saves your °C / °F setting in your browser.' },
  { icon: '🎨', name: 'CSS', text: 'Gives the app its look on phones, tablets and laptops.' },
]

export default function About() {
  return (
    <div className="about">
      <section className="about__hero" aria-labelledby="about-heading">
        <div className="about__hero-text">
          <h1 id="about-heading" className="about__title">About SkyCast</h1>
          <p className="about__lead">
            SkyCast is a simple, friendly weather app. Check today’s conditions, see what the week holds and know
            when the sun comes up, all in one clean dashboard that works on any screen.
          </p>
        </div>
        <div className="about__sky" aria-hidden="true">
          <span className="about__sun">☀️</span>
          <span className="about__cloud">☁️</span>
          <span className="about__rain">🌧️</span>
          <span className="about__snow">❄️</span>
        </div>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="about__section-title">What you can do</h2>
        <ul className="about__features">
          {FEATURES.map((item) => (
            <li key={item.title} className="panel about__feature">
              <span className="about__icon" aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p className="muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading" className="about__section-title">Built with</h2>
        <ul className="about__stack">
          {STACK.map((item) => (
            <li key={item.name} className="panel about__tool">
              <span className="about__icon about__icon--small" aria-hidden="true">{item.icon}</span>
              <div>
                <h3>{item.name}</h3>
                <p className="muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
