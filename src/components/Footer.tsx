import Icon from '@/components/Icon';
import ResumeDownload from '@/components/ResumeDownload';
import { portfolio } from '@/data/portfolio';

export default function Footer() {
  const { profile } = portfolio;

  return (
    <footer className="site-footer">
      <section className="container contact" id="contact" aria-labelledby="contact-title">
        <div className="section-heading">
          <h2 id="contact-title">Have a mobile problem that won’t stay fixed?</h2>
          <p>Tell me what you’re seeing. {profile.availability}.</p>
        </div>
        <div className="contact-list">
          {profile.contactLinks.map((contact) => (
            <a
              className="contact-row"
              href={contact.href}
              key={contact.label}
              target={contact.external ? '_blank' : undefined}
              rel={contact.external ? 'noreferrer' : undefined}
            >
              <span>{contact.label}</span>
              <strong>{contact.value}</strong>
              <Icon name="arrow" />
            </a>
          ))}
          <ResumeDownload variant="contact" />
        </div>
      </section>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
