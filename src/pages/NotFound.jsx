import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section page-head not-found">
      <h1>404</h1>
      <p className="lead">This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary">
        Back home
      </Link>
    </section>
  )
}
