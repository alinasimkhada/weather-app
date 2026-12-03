import { useState } from 'react'

const EMPTY = { name: '', email: '', message: '' }

const CONTACT_INFO = [
  { icon: '✉️', label: 'Email', value: 'hello@skycast.example' },
  { icon: '⏱️', label: 'Reply time', value: 'Usually within 1 working day' },
  { icon: '📍', label: 'Based in', value: 'Kathmandu, Nepal' },
]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sentTo, setSentTo] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    // No backend in this project: we confirm on screen instead of sending anywhere.
    setSentTo(values.name.trim())
    setValues(EMPTY)
  }

  return (
    <div className="contact">
      <aside className="contact__visual" aria-labelledby="contact-visual-heading">
        <div className="contact__sky" aria-hidden="true">
          <span className="contact__sun">☀️</span>
          <span className="contact__cloud contact__cloud--big">☁️</span>
          <span className="contact__cloud contact__cloud--small">🌦️</span>
          <span className="contact__drop">💧</span>
        </div>

        <p id="contact-visual-heading" className="contact__heading">Rain or shine, we'd love to hear from you</p>
        <p className="contact__lead">
          Spotted a bug, want a new city in the list, or just have an idea? Drop us a message.
        </p>

        <ul className="contact__info">
          {CONTACT_INFO.map((item) => (
            <li key={item.label}>
              <span className="contact__info-icon" aria-hidden="true">{item.icon}</span>
              <span>
                <span className="contact__info-label">{item.label}</span>
                <span className="contact__info-value">{item.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </aside>

      <section className="panel contact__form-panel" aria-labelledby="contact-heading">
        <h1 id="contact-heading" className="greeting contact__title">Contact us</h1>
        <p className="muted contact__subtitle">Fill in the form and we'll get back to you.</p>

        {sentTo && (
          <p className="notice" role="status">
            Thanks, {sentTo}! Your message has been received.
          </p>
        )}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              required
            />
            {errors.name && <p id="contact-name-error" className="field__error">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              required
            />
            {errors.email && <p id="contact-email-error" className="field__error">{errors.email}</p>}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
            />
            {errors.message && <p id="contact-message-error" className="field__error">{errors.message}</p>}
          </div>

          <button type="submit" className="button form__submit">Send message</button>
        </form>
      </section>
    </div>
  )
}
