export default function ProjectCard({ project }) {
  const { title, description, stack, github, live, image } = project

  return (
    <article className="card project-card">
      {image && (
        <img
          className="project-img"
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={`${title} screenshot`}
          loading="lazy"
        />
      )}
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="chips">
          {stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        {(github || live) && (
          <div className="project-links">
            {github && (
              <a href={github} target="_blank" rel="noreferrer">
                Code →
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noreferrer">
                Live demo →
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
