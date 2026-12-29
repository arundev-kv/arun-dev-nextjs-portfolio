import TechList from '@/components/TechList';
import { portfolio } from '@/data/portfolio';

export default function SkillsSection() {
  const [core, ...supporting] = portfolio.capabilities;
  const { learning } = portfolio;

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-heading">
          <h2 id="skills-title">Mobile first, and everything a mobile app relies on</h2>
        </header>
        <div className="skills-grid">
          <article className="skill skill-core">
            <h3>{core.title}</h3>
            <p>{core.description}</p>
            <TechList items={core.technologies} label={`${core.title} technologies`} />
          </article>
          {supporting.map((skill) => (
            <article className="skill" key={skill.id}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <TechList items={skill.technologies} label={`${skill.title} technologies`} />
            </article>
          ))}
          <article className="skill skill-learning">
            <h3>Currently learning</h3>
            <p>{learning.text}</p>
            <TechList items={learning.technologies} label="Technologies I am learning" />
          </article>
        </div>
      </div>
    </section>
  );
}
