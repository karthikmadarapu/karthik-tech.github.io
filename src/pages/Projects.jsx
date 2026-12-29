import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const tags = ['All', ...new Set(projects.flatMap((p) => p.tags))]
  const shown = filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter))

  return (
    <section className="section page-head">
      <h1>Projects</h1>
      <p className="lead">Things I've built — coursework, side projects and client work.</p>

      <div className="filters" role="group" aria-label="Filter projects">
        {tags.map((t) => (
          <button
            key={t}
            className={`filter-btn ${filter === t ? 'active' : ''}`}
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid">
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  )
}
