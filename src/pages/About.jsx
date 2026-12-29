import { profile, skills, timeline } from '../data/profile'

const icons = { work: '💼', education: '🎓', venture: '🚀' }

export default function About() {
  return (
    <>
      <section className="section page-head">
        <h1>About me</h1>
        {profile.about.map((para, i) => (
          <p key={i} className="lead">
            {para}
          </p>
        ))}
        <p className="muted">📍 {profile.location}</p>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="grid">
          {skills.map((g) => (
            <div key={g.group} className="card">
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Experience & education</h2>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title + t.org} className="timeline-item">
              <span className="timeline-icon">{icons[t.type] ?? '•'}</span>
              <div>
                <h3>
                  {t.title} <span className="muted">· {t.org}</span>
                </h3>
                <p className="muted small">{t.period}</p>
                <p>{t.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
