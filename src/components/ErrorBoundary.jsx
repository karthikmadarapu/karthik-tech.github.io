import { Component } from 'react'
import { profile } from '../data/profile'

// Without this, an error thrown while rendering any page unmounts the whole app (blank screen).
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <section className="section page-head" role="alert">
        <h1>Something went wrong</h1>
        <p className="lead">
          Please reload the page, or email me at{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload
        </button>
      </section>
    )
  }
}
