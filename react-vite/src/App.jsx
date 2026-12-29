import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from './data/portfolio.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!targets.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = useCallback((project, triggerRef) => {
    returnFocusRef.current = triggerRef?.current ?? null;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    const trigger = returnFocusRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
}
