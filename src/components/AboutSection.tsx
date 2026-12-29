import { portfolio } from '@/data/portfolio';

export default function AboutSection() {
  const [lede, ...rest] = portfolio.profile.about;

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container split">
        <h2 id="about-title">The screen is only the part you can see</h2>
        <div className="prose">
          <p className="lede">{lede}</p>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
