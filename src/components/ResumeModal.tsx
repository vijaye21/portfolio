import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, MapPin, ExternalLink, FileText } from 'lucide-react';
import {
  personalInfo,
  experience,
  skillCategories,
  projects,
  certifications,
  education,
} from '../data/portfolioData';

export default function ResumeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handsOnSkills = skillCategories
    .flatMap((c) => c.items.filter((i) => i.level === 'Hands-On').map((i) => i.name));
  const learningSkills = skillCategories
    .flatMap((c) => c.items.filter((i) => i.level === 'Currently Learning').map((i) => i.name));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border-sky-400/25 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 id="resume-modal-title" className="font-display font-bold text-white text-lg">
                    ATS Resume Summary — {personalInfo.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Print or save as PDF directly from your browser
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="h-9 px-3.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-[#050B16] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer size={14} />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close resume summary"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="space-y-6 text-sm text-slate-300">
              {/* Top Info */}
              <div className="border-b border-slate-800/80 pb-4">
                <h4 className="font-display font-bold text-2xl text-white">{personalInfo.name}</h4>
                <p className="text-sky-400 font-semibold mt-0.5">{personalInfo.roleTitle}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-2.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-sky-400" />
                    {personalInfo.location}
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                  >
                    <Mail size={12} className="text-sky-400" />
                    {personalInfo.email}
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                  >
                    LinkedIn <ExternalLink size={11} />
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                  >
                    GitHub <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                  Professional Summary
                </h5>
                <p className="leading-relaxed text-slate-300">{personalInfo.heroIntro}</p>
              </div>

              {/* Experience */}
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                  Experience
                </h5>
                {experience.map((exp) => (
                  <div key={exp.company} className="space-y-2">
                    <div className="flex flex-wrap justify-between gap-2">
                      <div>
                        <span className="font-semibold text-white">{exp.role}</span> —{' '}
                        <span className="text-slate-300">{exp.company}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        {exp.period} ({exp.duration})
                      </span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300 leading-relaxed">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                  Technical Skills
                </h5>
                <p className="text-xs leading-relaxed mb-1.5">
                  <strong className="text-white">Hands-On:</strong> {handsOnSkills.join(', ')}
                </p>
                <p className="text-xs leading-relaxed">
                  <strong className="text-white">Currently Learning:</strong> {learningSkills.join(', ')}
                </p>
              </div>

              {/* Projects */}
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                  Key Projects
                </h5>
                <ul className="space-y-1.5 text-xs">
                  {projects.map((p) => (
                    <li key={p.id}>
                      <strong className="text-white">
                        {p.title} — {p.subtitle}
                      </strong>{' '}
                      <span className="text-slate-400">({p.status}):</span> {p.description}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Education & Certifications */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                    Education
                  </h5>
                  <p className="text-xs font-semibold text-white">{education[0].degree}</p>
                  <p className="text-xs text-slate-400">
                    {education[0].institution} · {education[0].period} · {education[0].grade}
                  </p>
                </div>
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                    Certifications
                  </h5>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {certifications.map((c) => (
                      <li key={c.title}>
                        {c.title} — <span className="text-slate-400">{c.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
