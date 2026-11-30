import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  FileCheck2,
  ClipboardList,
  ArrowUpRight,
} from 'lucide-react';
import { projects, type ProjectItem } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

type ProjectFilter = 'all' | 'internship' | 'learning';

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="surface-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border-sky-400/30 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${project.isLearning
                  ? 'bg-amber-500/10 border-amber-400/30 text-amber-300'
                  : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
                  }`}
              >
                {project.isLearning ? <BookOpen size={11} /> : <CheckCircle2 size={11} />}
                {project.status}
              </span>
              <span className="text-xs font-mono text-sky-400">{project.category}</span>
            </div>

            <h3 id="project-modal-title" className="font-display font-bold text-white text-xl sm:text-2xl">
              {project.title} — {project.subtitle}
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">Role: {project.role}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 text-sm">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
              Project Overview
            </h4>
            <p className="text-slate-300 leading-relaxed">{project.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Key Testing Activities
            </h4>
            <ul className="space-y-2">
              {project.activities.map((activity) => (
                <li key={activity} className="flex items-start gap-2.5 text-slate-300 leading-relaxed">
                  <CheckCircle2 size={15} className="text-sky-400 flex-shrink-0 mt-0.5" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* QA Scope & Report Preview Box */}
          <div className="p-4 rounded-xl bg-[#050B16] border border-slate-800">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-300 font-semibold">
                <FileCheck2 size={14} />
                {project.reportPreview.scopeLabel}
              </span>
              <span className="text-[11px] font-mono text-slate-500">QA Artifact Preview</span>
            </div>
            <ul className="space-y-1.5 mb-3">
              {project.reportPreview.checklist.map((item) => (
                <li key={item} className="text-xs text-slate-300 flex items-center gap-2 font-mono">
                  <span className="text-sky-400">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
              {project.reportPreview.artifactNote}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Technologies &amp; Methods
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.githubUrl && (
            <div className="pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500/15 border border-sky-400/35 text-sky-300 hover:bg-sky-500/25 text-xs font-mono transition-colors"
              >
                <span>View GitHub Repository</span>
                <ExternalLink size={13} />
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'internship') return projects.filter((p) => !p.isLearning);
    if (filter === 'learning') return projects.filter((p) => p.isLearning);
    return projects;
  }, [filter]);

  return (
    <section
      id="projects"
      className="section-padding border-t border-slate-900/80 bg-[#040914]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="// featured projects"
          title={
            <>
              Testing &amp; Automation <span className="accent-text">Projects</span>
            </>
          }
          subtitle="Real-world web and mobile applications tested during my QA internship alongside hands-on automation and AI evaluation learning projects."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: 'all' as ProjectFilter, label: `All Projects (${projects.length})` },
            {
              id: 'internship' as ProjectFilter,
              label: `Internship Projects (${projects.filter((p) => !p.isLearning).length})`,
            },
            {
              id: 'learning' as ProjectFilter,
              label: `Learning Projects (${projects.filter((p) => p.isLearning).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer border ${filter === tab.id
                ? 'bg-sky-500/15 text-sky-300 border-sky-400/40'
                : 'bg-[#0B1324] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="surface-card p-6 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-200"
            >
              <div>
                {/* Top Status & Category */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border ${project.isLearning
                      ? 'bg-amber-500/10 border-amber-400/30 text-amber-300'
                      : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
                      }`}
                  >
                    {project.isLearning ? <BookOpen size={11} /> : <CheckCircle2 size={11} />}
                    {project.isLearning ? 'Learning · In Progress' : 'Internship Project'}
                  </span>

                  <span className="text-[11px] font-mono text-slate-400">{project.role}</span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-white text-lg leading-snug">
                  {project.title}
                </h3>
                <p className="text-sky-400 text-xs font-mono mt-0.5 mb-3">{project.subtitle}</p>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Compact QA Preview */}
                <div className="p-3 rounded-xl bg-[#050B16]/90 border border-slate-800/80 mb-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-sky-300 mb-1.5">
                    <ClipboardList size={12} />
                    <span>{project.reportPreview.scopeLabel}</span>
                  </div>
                  <ul className="space-y-1">
                    {project.activities.slice(0, 2).map((act) => (
                      <li key={act} className="text-xs text-slate-400 leading-snug flex items-start gap-1.5">
                        <span className="text-sky-400 mt-0.5">•</span>
                        <span className="line-clamp-2">{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#050B16] border border-slate-800 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    <span>Inspect QA Scope</span>
                    <ArrowUpRight size={14} />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <span>Repo</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-500">
                      {project.isLearning ? 'In Development' : 'Internal App'}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
