import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubShowcase from './components/GitHubShowcase';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ScrollProgress from './components/ScrollProgress';
import ResumeModal from './components/ResumeModal';
import { openOrDownloadResume } from './utils/resume';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleResumeClick = () => {
    openOrDownloadResume(() => setResumeOpen(true));
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar onResumeClick={handleResumeClick} />

      <main id="main-content">
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GitHubShowcase />
        <Certifications />
        <Education />
        <Contact onResumeClick={handleResumeClick} />
      </main>

      <Footer />
      <BackToTop />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
