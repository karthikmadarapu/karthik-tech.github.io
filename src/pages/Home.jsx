import { Link } from 'react-router-dom'
import { profile, skills } from '../data/profile'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const topSkills = skills.flatMap((g) => g.items).slice(0, 8)

  return (
    <>
      <section className="hero">
        {profile.available && <span className="badge">● Open to opportunities</span>}
        <h1>
          Hi, I'm <span className="accent">{profile.name}</span>
        </h1>
        <h2 className="hero-role">{profile.role}</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="btn-row">
          <Link to="/projects" className="btn btn-primary">
            View my work
          </Link>
          <Link to="/contact" className="btn btn-ghost">
            Get in touch
          </Link>
          {profile.resume && (
            <a
              href={`${import.meta.env.BASE_URL}${profile.resume}`}
              className="btn btn-ghost"
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          )}
        </div>
        <ul className="chips hero-skills">
          {topSkills.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Featured projects</h2>
          <Link to="/projects">See all →</Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="section cta card">
        <h2>Have a project in mind?</h2>
        <p>I'm available for freelance work, internships and collaborations.</p>
        <Link to="/contact" className="btn btn-primary">
          Let's talk
        </Link>
      </section>
    </>
  )
}
