import { useState } from 'react'
import { profile } from '../data/profile'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // No Formspree ID yet → open the visitor's email app with the message filled in
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(15000), // don't stay on "Sending…" forever
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section page-head contact">
      <h1>Contact</h1>
      <p className="lead">
        Want to work together or just say hi? Send a message, or email me at{' '}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>

      {status === 'sent' ? (
        <div className="card success">
          <h3>Thanks! 🎉</h3>
          <p>Your message was sent — I'll get back to you soon.</p>
          <button className="btn btn-ghost" onClick={() => setStatus('idle')}>
            Send another
          </button>
        </div>
      ) : (
        <form className="card form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" rows="6" required />
          </label>
          {/* Honeypot field — bots fill it, humans don't see it */}
          <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />
          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'error' && (
            <p className="error" role="alert">Something went wrong. Please email me directly instead.</p>
          )}
        </form>
      )}
    </section>
  )
}
