import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-grid">
      <section className="panel page">
        <h1>Page not found</h1>
        <p>
          That page doesn't exist. <Link to="/">Back to the dashboard</Link>
        </p>
      </section>
    </div>
  )
}
