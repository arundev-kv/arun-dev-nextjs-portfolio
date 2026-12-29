import AboutSection from '@/components/AboutSection';
import EducationSection from '@/components/EducationSection';
import FieldNotes from '@/components/FieldNotes';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import SiteHeader from '@/components/SiteHeader';
import SkillsSection from '@/components/SkillsSection';
import WorkSection from '@/components/WorkSection';

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <FieldNotes />
        <EducationSection />
      </main>
      <Footer />
    </>
  );
}
