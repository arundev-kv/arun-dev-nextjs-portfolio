import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import { portfolio } from '@/data/portfolio';
import './globals.css';

const SITE_URL = 'https://arundevkv.netlify.app';
const TITLE = 'Arun Dev K V | Senior React Native Engineer';
const DESCRIPTION =
  'Senior React Native engineer in Kochi, India, with 9+ years in software. iOS and Android apps, authentication, APIs, native builds and releases.';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const themeScript = `
  (() => {
    try {
      const saved = localStorage.getItem('arun-portfolio-theme');
      const theme = saved === 'light' || saved === 'dark'
        ? saved
        : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = 'light';
    }
  })();
`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#6b1a30',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  authors: [{ name: portfolio.profile.name, url: SITE_URL }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: portfolio.profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolio.profile.name,
    jobTitle: portfolio.profile.role,
    worksFor: {
      '@type': 'Organization',
      name: 'Zero Pixels',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Cochin University of Science and Technology',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'St. Berchmans College',
      },
    ],
    url: SITE_URL,
    sameAs: [portfolio.profile.linkedin],
    email: portfolio.profile.email,
    telephone: portfolio.profile.phone,
    knowsAbout: [
      'React Native',
      'Mobile application engineering',
      'TypeScript',
      'iOS and Android release engineering',
      'Auth0 integration',
      'REST API integration',
    ],
  };

  return (
    <html lang="en" className={hankenGrotesk.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
