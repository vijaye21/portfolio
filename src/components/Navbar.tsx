import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onResumeClick }: { onResumeClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    const targets = ['hero', ...NAV.map((n) => n.href.slice(1))];
    targets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navigateTo = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
            ? 'bg-[#0B1120]/90 backdrop-blur-md border-b border-[var(--border)] shadow-lg shadow-black/30'
            : 'bg-[#0B1120]/60 backdrop-blur-sm border-b border-transparent'
          }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 flex-shrink-0 group"
            aria-label="Vijay E — Back to top"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] group-hover:border-[var(--secondary)] flex items-center justify-center font-display font-extrabold text-[var(--primary)] group-hover:text-[var(--secondary)] text-base transition-colors">
              V
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-[var(--heading)] text-base leading-none">
                Vijay E<span className="text-[var(--secondary)]">.</span>
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)] mt-0.5 hidden sm:block">
                AI QA &amp; Automation
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-xl bg-[var(--bg-secondary)]/85 border border-[var(--border)]"
            aria-label="Primary navigation"
          >
            {NAV.map(({ label, href }) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(href);
                  }}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap border ${isActive
                      ? 'bg-[#3B82F6]/15 text-[#60A5FA] border-[#3B82F6]/45 font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--secondary)] hover:bg-[var(--bg-card)] border-transparent'
                    }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={onResumeClick}
              className="hidden sm:inline-flex h-9 px-4 text-xs font-semibold btn-primary items-center gap-1.5 cursor-pointer"
              aria-label="Download or preview resume"
            >
              <Download size={14} />
              <span>Resume</span>
            </button>

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-10 h-10 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--secondary)] hover:border-[var(--primary)] transition-colors cursor-pointer"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="fixed top-0 right-0 bottom-0 w-[min(84vw,320px)] z-50 lg:hidden flex flex-col bg-[var(--bg-primary)] border-l border-[var(--border)] shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-[var(--border)]">
                <span className="font-display font-bold text-[var(--heading)] text-base">
                  {personalInfo.name}
                  <span className="text-[var(--secondary)]">.</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--secondary)] cursor-pointer transition-colors"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="flex-1 px-4 py-5 space-y-1 overflow-y-auto" aria-label="Mobile navigation">
                {NAV.map(({ label, href }) => {
                  const isActive = active === href.slice(1);
                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(href);
                      }}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors border ${isActive
                          ? 'bg-[#3B82F6]/15 text-[#60A5FA] border-[#3B82F6]/45 font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--secondary)] hover:bg-[var(--bg-card)] border-transparent'
                        }`}
                    >
                      {label}
                    </a>
                  );
                })}
              </nav>

              <div className="p-5 border-t border-[var(--border)]">
                <button
                  onClick={() => {
                    setOpen(false);
                    onResumeClick();
                  }}
                  className="w-full h-11 text-sm font-semibold btn-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download size={15} />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
