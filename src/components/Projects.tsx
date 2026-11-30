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
        className="surface-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[var(--border)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${
                  project.isLearning
                    ? 'bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[var(--subheading)]'
                    : 'bg-[#22C55E]/12 border-[#22C55E]/35 text-[#4ADE80]'
                }`}
              >
                {project.isLearning ? <BookOpen size={11} /> : <CheckCircle2 size={11} />}
                {project.status}
              </span>
              <span className="text-xs font-mono text-[var(--secondary)]">{project.category}</span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display font-bold text-[var(--heading)] text-xl sm:text-2xl"
            >
              {project.title} — {project.subtitle}
            </h3>
            <p className="text-xs font-mono text-[var(--text-muted)] mt-1">Role: {project.role}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--heading)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 text-sm">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--subheading)] mb-1.5">
              Project Overview
            </h4>
            <p className="text-[var(--text-secondary)] leading-relaxed">{project.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--subheading)] mb-2">
              Key Testing Activities
            </h4>
            <ul className="space-y-2">
              {project.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-2.5 text-[var(--text-secondary)] leading-relaxed"
                >
                  <CheckCircle2 size={15} className="text-[var(--secondary)] flex-shrink-0 mt-0.5" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* QA Scope & Report Preview Box */}
          <div className="surface-inner p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)] font-semibold">
                <FileCheck2 size={14} />
                {project.reportPreview.scopeLabel}
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                QA Artifact Preview
              </span>
            </div>
            <ul className="space-y-1.5 mb-3">
              {project.reportPreview.checklist.map((item) => (
                <li
                  key={item}
                  className="text-xs text-[var(--text-primary)] flex items-center gap-2 font-mono"
                >
                  <span className="text-[var(--secondary)]">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-[var(--text-muted)] border-t border-[var(--border)] pt-2">
              {project.reportPreview.artifactNote}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--subheading)] mb-2">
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
                className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-xs font-mono"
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
      className="section-padding section-primary"
      style={{
        background:
          'radial-gradient(ellipse 70% 45% at 75% 15%, rgba(59, 130, 246, 0.07) 0%, transparent 65%), var(--bg-primary)',
      }}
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
              className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer border ${
                filter === tab.id
                  ? 'bg-[var(--primary)] text-[var(--button-text)] border-[var(--primary)] shadow-sm shadow-blue-500/25'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--secondary)] hover:border-[var(--primary)]'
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
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border ${
                      project.isLearning
                        ? 'bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[var(--subheading)]'
                        : 'bg-[#22C55E]/12 border-[#22C55E]/35 text-[#4ADE80]'
                    }`}
                  >
                    {project.isLearning ? <BookOpen size={11} /> : <CheckCircle2 size={11} />}
                    {project.isLearning ? 'Learning · In Progress' : 'Internship Project'}
                  </span>

                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {project.role}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-[var(--heading)] text-lg leading-snug">
                  {project.title}
                </h3>
                <p className="text-[var(--subheading)] text-xs font-mono mt-0.5 mb-3">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Compact QA Preview */}
                <div className="surface-inner p-3 mb-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--accent)] mb-1.5">
                    <ClipboardList size={12} />
                    <span>{project.reportPreview.scopeLabel}</span>
                  </div>
                  <ul className="space-y-1">
                    {project.activities.slice(0, 2).map((act) => (
                      <li
                        key={act}
                        className="text-xs text-[var(--text-muted)] leading-snug flex items-start gap-1.5"
                      >
                        <span className="text-[var(--secondary)] mt-0.5">•</span>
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
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold accent-link cursor-pointer"
                  >
                    <span>Inspect QA Scope</span>
                    <ArrowUpRight size={14} />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono accent-link"
                    >
                      <span>Repo</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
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
