import React, { useEffect, useState, useCallback } from 'react';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsArchive } from './components/ProjectsArchive';
import { ProjectModal } from './components/ProjectModal';
import { CompanySections } from './components/CompanySections';
import { OfflineIndicator } from './components/PWAInstallButton';
import { Language, ProjectItem } from './data/shieldData';

function getInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem('shield-lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem('shield-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync language & direction on <html>
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('shield-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync dark/light mode class and browser theme-color meta
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#080B12' : '#F4F5F8');
    }
    try {
      window.localStorage.setItem('shield-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Smooth IntersectionObserver scroll reveals
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (elements.length === 0) return;

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    revealInView();

    return () => observer.disconnect();
  }, [lang, showIntro]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F4F5F8] text-slate-900 transition-colors duration-300 dark:bg-[#080B12] dark:text-slate-100">
      {/* Global ambient glass backdrop layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 arch-grid opacity-55" />
        <div className="absolute top-[22%] -start-32 h-[30rem] w-[30rem] rounded-full bg-[#1F206E]/10 blur-[140px] dark:bg-[#4550D6]/14" />
        <div className="absolute top-[55%] -end-32 h-[28rem] w-[28rem] rounded-full bg-[#D98824]/10 blur-[140px] dark:bg-[#F2A84B]/10" />
        <div className="absolute bottom-[8%] start-[28%] h-[24rem] w-[24rem] rounded-full bg-[#4550D6]/8 blur-[130px] dark:bg-[#4550D6]/10" />
      </div>

      {/* Opening Logo Splash */}
      {showIntro && (
        <IntroSplash key={introKey} lang={lang} onComplete={handleIntroComplete} />
      )}

      {/* Persistent Single-Row Glass Navbar */}
      <Navbar
        lang={lang}
        theme={theme}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection lang={lang} />
        <ProjectsArchive lang={lang} onSelectProject={setSelectedProject} />
        <CompanySections
          lang={lang}
          theme={theme}
          onToggleLang={handleToggleLang}
          onToggleTheme={handleToggleTheme}
          onReplayIntro={handleReplayIntro}
        />
      </main>

      {/* Project Dossier Lightbox */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      {/* Offline Connectivity Banner */}
      <OfflineIndicator lang={lang} />
    </div>
  );
}

export default App;
