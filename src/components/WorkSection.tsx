import { portfolio } from '@/data/portfolio';

export default function WorkSection() {
  return (
    <section className="section section-tint" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title">Work experience</h2>
        {portfolio.experience.map((job) => (
          <article className="job split" key={job.id} aria-labelledby={`job-${job.id}`}>
            <header className="job-header">
              <h3 id={`job-${job.id}`}>{job.organization}</h3>
              <ul className="job-roles">
                {job.roles.map((role) => (
                  <li key={role.title}>
                    <strong>{role.title}</strong>
                    <span>{role.period}</span>
                  </li>
                ))}
              </ul>
              <p>{job.location}</p>
            </header>
            <div>
              <p className="lede">{job.summary}</p>
              <dl className="highlights">
                {job.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <dt>{highlight.label}</dt>
                    <dd>{highlight.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
