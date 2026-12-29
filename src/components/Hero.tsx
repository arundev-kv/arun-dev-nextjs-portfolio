import Image from 'next/image';
import ResumeDownload from '@/components/ResumeDownload';
import { portfolio } from '@/data/portfolio';

export default function Hero() {
  const { profile, facts } = portfolio;

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              See my work
            </a>
            <ResumeDownload variant="hero" />
          </div>
        </div>
        <div className="hero-portrait">
          <Image src="/images/arun-dev.webp" alt="Portrait of Arun Dev K V" width={1000} height={1610} priority />
        </div>
      </div>
      <dl className="container facts">
        {facts.map((fact) => (
          <div key={fact.value}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
