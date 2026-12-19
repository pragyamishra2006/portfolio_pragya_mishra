import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import {
  NAV_LINKS,
  PROJECTS,
  SITE_CONFIG,
  type ProjectCaseStudy,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { CodingProfiles } from './components/CodingProfiles';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { BeyondCode } from './components/BeyondCode';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { InfoModal } from './components/InfoModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(
    null
  );
  const [infoModal, setInfoModal] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (activeProject) {
        setActiveProject(null);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
          setActiveSection(sectionId);
        }, 80);
        return;
      }

      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeProject]
  );

  const handleUnconfiguredLink = useCallback((title: string, message: string) => {
    setInfoModal({ title, message });
  }, []);

  const handleSelectProjectById = useCallback((projectId: string) => {
    const match = PROJECTS.find((p) => p.id === projectId);
    if (match) setActiveProject(match);
  }, []);

  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(SITE_CONFIG.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const isPdf = response.ok && contentType.toLowerCase().includes('pdf');

      if (!isPdf) {
        setInfoModal({
          title: 'Resume PDF Not Added Yet',
          message: `Place your PDF resume at public${SITE_CONFIG.resumeUrl} (or update SITE_CONFIG.resumeUrl in src/data/portfolio.ts) to enable direct downloads.`,
        });
        return;
      }

      const link = document.createElement('a');
      link.href = SITE_CONFIG.resumeUrl;
      link.download = SITE_CONFIG.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setInfoModal({
        title: 'Resume File Unavailable',
        message: `Could not locate a PDF at ${SITE_CONFIG.resumeUrl}. Add your resume file to the public directory and update src/data/portfolio.ts if needed.`,
      });
    }
  }, []);

  useEffect(() => {
    if (activeProject) return;

    const sectionIds = ['home', ...NAV_LINKS.map((item) => item.id), 'coding', 'certifications'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'coding' || id === 'certifications') {
            setActiveSection('achievements');
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [activeProject]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fcf8f3] text-[#1d1714] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:px-4 focus:py-2 focus:bg-[#c44a22] focus:text-white focus:rounded-full focus:outline-none"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeProject ? 'projects' : activeSection}
          onNavigate={handleNavigate}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            {activeProject ? (
              <ProjectCaseStudyPage
                key={activeProject.id}
                project={activeProject}
                onBack={() => handleNavigate('projects')}
                onSelectProject={(next) => setActiveProject(next)}
                onUnconfiguredLink={handleUnconfiguredLink}
              />
            ) : (
              <div key="portfolio-home">
                <Hero
                  onExploreWork={() => handleNavigate('projects')}
                  onDownloadResume={handleDownloadResume}
                  onSelectProject={handleSelectProjectById}
                  onContactClick={() => handleNavigate('contact')}
                  onUnconfiguredLink={handleUnconfiguredLink}
                />
                <About />
                <Skills />
                <Projects
                  onOpenCaseStudy={(project) => setActiveProject(project)}
                  onUnconfiguredLink={handleUnconfiguredLink}
                />
                <CodingProfiles />
                <Achievements />
                <Certifications onUnconfiguredLink={handleUnconfiguredLink} />
                <BeyondCode />
                <Contact
                  onDownloadResume={handleDownloadResume}
                  onUnconfiguredLink={handleUnconfiguredLink}
                />
              </div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onUnconfiguredLink={handleUnconfiguredLink}
        />

        <BackToTop
          onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />

        <InfoModal modal={infoModal} onClose={() => setInfoModal(null)} />
      </div>
    </MotionConfig>
  );
}
