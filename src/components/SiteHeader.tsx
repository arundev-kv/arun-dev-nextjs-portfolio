import { portfolio } from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#approach', label: 'Approach' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <a className="wordmark" href="#top">
          {portfolio.profile.name}
        </a>
        <nav className="site-nav" aria-label="Primary">
          {LINKS.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
