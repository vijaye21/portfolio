import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, User, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onResumeClick }: { onResumeClick: () => void }) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100dvh-1rem)] flex items-center subtle-grid pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 75% 50% at 68% 0%, rgba(59, 130, 246, 0.12) 0%, transparent 65%), var(--bg-primary)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Recruiter-Focused Value Proposition */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Status & Location Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#22C55E]/12 border border-[#22C55E]/35 text-[#4ADE80] text-xs font-mono font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]" />
                </span>
                {personalInfo.availabilityStatus}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-mono">
                <MapPin size={13} className="text-[var(--accent)]" />
                {personalInfo.shortLocation}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display font-extrabold text-[var(--heading)] tracking-tight leading-[1.08] mb-3"
              style={{ fontSize: 'clamp(2.25rem, 5.5vw, 3.75rem)' }}
            >
              Hi, I&apos;m <span className="text-[var(--primary)]">{personalInfo.name}</span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display font-bold text-lg sm:text-2xl text-[var(--subheading)] mb-3"
            >
              {personalInfo.roleTitle}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-[var(--secondary)] font-medium text-sm sm:text-base mb-4"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed max-w-2xl mb-7"
            >
              {personalInfo.heroIntro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <a
                id="hero-view-projects"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="h-11 px-6 text-sm font-semibold btn-primary inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <button
                id="hero-download-resume"
                onClick={onResumeClick}
                className="h-11 px-5 text-sm font-semibold btn-secondary inline-flex items-center gap-2 cursor-pointer"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Social Profile Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--secondary)] text-[var(--accent)] hover:text-[var(--secondary)] text-xs font-mono transition-colors"
                aria-label="GitHub profile (vijaye21)"
              >
                <GithubIcon size={15} />
                <span>github.com/vijaye21</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--secondary)] text-[var(--accent)] hover:text-[var(--secondary)] text-xs font-mono transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={15} />
                <span>linkedin.com/in/vijaye045</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Profile Image & Recruiter Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="surface-panel p-6 sm:p-7 relative overflow-hidden">
              {/* Top subtle accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-transparent" />

              {/* Profile Image (falls back to clean placeholder if profile.jpg is not present) */}
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--border)]">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--primary)]/45 flex flex-col items-center justify-center flex-shrink-0 overflow-hidden">
                  {!photoError ? (
                    <img
                      src={personalInfo.profilePhoto}
                      alt={`${personalInfo.name} — ${personalInfo.roleTitle}`}
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <User size={34} className="text-[var(--accent)]" aria-hidden="true" />
                      <span className="text-[10px] font-mono text-[var(--text-muted)] mt-1">Photo</span>
                    </>
                  )}
                  <span
                    className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[var(--success)] ring-2 ring-[var(--bg-secondary)]"
                    title="Open to Opportunities"
                  />
                </div>

                <div className="min-w-0">
                  <div className="text-xs font-mono text-[var(--secondary)] mb-1">
                    Candidate Snapshot
                  </div>
                  <h2 className="font-display font-bold text-[var(--heading)] text-lg truncate">
                    {personalInfo.name}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    6 Months QA Intern · B.E. CSE (2025)
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 flex items-center gap-1">
                    <MapPin size={11} className="text-[var(--accent)] flex-shrink-0" />
                    <span>{personalInfo.location}</span>
                  </p>
                </div>
              </div>

              {/* Scannable Target Roles */}
              <div className="mb-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Target Roles
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {personalInfo.targetRoles.map((role) => (
                    <span key={role} className="tech-badge text-xs">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Honest Hands-on vs Learning Summary */}
              <div className="space-y-2.5 text-xs">
                <div className="surface-inner p-3 flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[var(--success)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      Hands-On QA Experience
                    </div>
                    <div className="text-[var(--text-muted)] mt-0.5 leading-relaxed">
                      Manual, Compatibility, Postman &amp; Newman API, Apache JMeter, Grafana &amp; Prometheus
                    </div>
                  </div>
                </div>

                <div className="surface-inner p-3 flex items-start gap-2.5">
                  <Sparkles size={15} className="text-[var(--secondary)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      Automation &amp; AI QA Focus
                    </div>
                    <div className="text-[var(--text-muted)] mt-0.5 leading-relaxed">
                      Python &amp; Selenium, Appium &amp; Maestro, Promptfoo, DeepEval, Ragas, Docker &amp; GitHub Actions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
