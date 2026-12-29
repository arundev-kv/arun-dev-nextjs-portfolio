import { portfolio } from '@/data/portfolio';

export default function EducationSection() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="container split">
        <h2 id="education-title">Education and certification</h2>
        <ul className="education">
          {portfolio.education.map((item) => (
            <li key={item.title}>
              <span>{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                {item.note ? <p>{item.note}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
