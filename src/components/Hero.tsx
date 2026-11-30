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
          'radial-gradient(ellipse 80% 55% at 65% 0%, rgba(56, 189, 248, 0.08) 0%, transparent 65%), #050b16',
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
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                {personalInfo.availabilityStatus}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1324] border border-slate-800 text-slate-300 text-xs font-mono">
                <MapPin size={13} className="text-sky-400" />
                {personalInfo.shortLocation}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display font-extrabold text-white tracking-tight leading-[1.08] mb-3"
              style={{ fontSize: 'clamp(2.25rem, 5.5vw, 3.75rem)' }}
            >
              Hi, I&apos;m <span className="text-sky-400">{personalInfo.name}</span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display font-bold text-lg sm:text-2xl text-slate-100 mb-3"
            >
              {personalInfo.roleTitle}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-sky-300 font-medium text-sm sm:text-base mb-4"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mb-7"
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
                className="h-11 px-6 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-[#050B16] transition-all inline-flex items-center gap-2 shadow-lg shadow-sky-500/20"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <button
                id="hero-download-resume"
                onClick={onResumeClick}
                className="h-11 px-5 rounded-xl text-sm font-semibold bg-[#0B1324] border border-sky-400/35 text-sky-300 hover:bg-sky-500/10 hover:border-sky-400 transition-all inline-flex items-center gap-2 cursor-pointer"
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
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1324] border border-slate-800 hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-mono transition-colors"
                aria-label="GitHub profile (vijaye21)"
              >
                <GithubIcon size={15} className="text-sky-400" />
                <span>github.com/vijaye21</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1324] border border-slate-800 hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-mono transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={15} className="text-sky-400" />
                <span>linkedin.com/in/vijaye045</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Profile Image Placeholder & Recruiter Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-6 sm:p-7 relative overflow-hidden">
              {/* Top subtle accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 via-sky-500/50 to-transparent" />

              {/* Profile Image (falls back to clean placeholder if profile.jpg is not present) */}
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-slate-800/80">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#0F192E] border border-sky-400/30 flex flex-col items-center justify-center flex-shrink-0 overflow-hidden">
                  {!photoError ? (
                    <img
                      src={personalInfo.profilePhoto}
                      alt={`${personalInfo.name} — ${personalInfo.roleTitle}`}
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <User size={34} className="text-sky-400/80" aria-hidden="true" />
                      <span className="text-[10px] font-mono text-slate-400 mt-1">Photo</span>
                    </>
                  )}
                  <span
                    className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0F192E]"
                    title="Open to Opportunities"
                  />
                </div>

                <div className="min-w-0">
                  <div className="text-xs font-mono text-sky-400 mb-1">Candidate Snapshot</div>
                  <h2 className="font-display font-bold text-white text-lg truncate">
                    {personalInfo.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    6 Months QA Intern · B.E. CSE (2025)
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <MapPin size={11} className="text-sky-400 flex-shrink-0" />
                    <span>{personalInfo.location}</span>
                  </p>
                </div>
              </div>

              {/* Scannable Target Roles */}
              <div className="mb-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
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
                <div className="p-3 rounded-xl bg-[#050B16]/80 border border-slate-800/80 flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Hands-On QA Experience</div>
                    <div className="text-slate-400 mt-0.5 leading-relaxed">
                      Manual, Compatibility, Postman &amp; Newman API, Apache JMeter, Grafana &amp; Prometheus
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#050B16]/80 border border-slate-800/80 flex items-start gap-2.5">
                  <Sparkles size={15} className="text-sky-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Automation &amp; AI QA Focus</div>
                    <div className="text-slate-400 mt-0.5 leading-relaxed">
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
