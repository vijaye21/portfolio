import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Download,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Contact({ onResumeClick }: { onResumeClick: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="section-padding border-t border-slate-900/80 bg-[#040914]"
      style={{
        background:
          'radial-gradient(ellipse 75% 55% at 50% 100%, rgba(56, 189, 248, 0.07) 0%, transparent 65%), #040914',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="// contact"
          title={
            <>
              Let&apos;s Connect About <span className="accent-text">QA Opportunities</span>
            </>
          }
          subtitle="Available for AI QA Engineer, QA Automation Engineer, and Software Test Engineer roles. Reach out directly via email, LinkedIn, or GitHub."
        />

        <div className="grid md:grid-cols-12 gap-6 items-stretch">
          {/* Primary Contact Channels */}
          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="surface-card p-5 flex flex-col justify-between sm:col-span-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-400">Email</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-display font-bold text-white text-base sm:text-lg hover:text-sky-300 transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-4 pt-4 border-t border-slate-800/80">
                <a
                  href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('QA Opportunity — Vijay E')}`}
                  className="h-9 px-4 rounded-lg bg-sky-500 hover:bg-sky-400 text-[#050B16] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail size={14} />
                  <span>Send Email</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="h-9 px-4 rounded-lg bg-[#050B16] border border-slate-800 hover:border-sky-400/40 text-slate-200 text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} className="text-sky-400" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="surface-card p-5 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 flex-shrink-0">
                  <LinkedinIcon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-400">LinkedIn</div>
                  <div className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors truncate">
                    /in/vijaye045
                  </div>
                </div>
              </div>
              <ExternalLink size={15} className="text-slate-500 group-hover:text-sky-400 flex-shrink-0" />
            </motion.a>

            {/* GitHub Card */}
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="surface-card p-5 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 flex-shrink-0">
                  <GithubIcon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-400">GitHub</div>
                  <div className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors truncate">
                    github.com/vijaye21
                  </div>
                </div>
              </div>
              <ExternalLink size={15} className="text-slate-500 group-hover:text-sky-400 flex-shrink-0" />
            </motion.a>
          </div>

          {/* Resume & Availability Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="md:col-span-5 surface-card p-6 flex flex-col justify-between border-sky-400/25"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {personalInfo.availabilityStatus}
              </div>

              <h3 className="font-display font-bold text-white text-xl mb-2">
                Ready for QA &amp; Automation Teams
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {personalInfo.availabilityNote}
              </p>

              <div className="space-y-1.5 text-xs font-mono text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-sky-400 flex-shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                {personalInfo.phone && (
                  <div className="flex items-center gap-2">
                    <span className="text-sky-400">Tel:</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="hover:text-sky-300 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
              <button
                id="contact-download-resume"
                onClick={onResumeClick}
                className="w-full h-11 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#050B16] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 rounded-xl bg-[#050B16] border border-slate-800 hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Message on LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
