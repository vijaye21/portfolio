import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="section-padding section-secondary">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="// professional experience"
          title={
            <>
              Industry <span className="accent-text">Experience</span>
            </>
          }
          subtitle="Real-world quality assurance internship testing web, mobile, API, and performance-critical applications."
        />

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="surface-card p-6 sm:p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[var(--primary)]" />

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 mb-5 border-b border-[var(--border)]">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="w-9 h-9 rounded-lg icon-box flex items-center justify-center">
                      <Briefcase size={17} />
                    </div>
                    <h3 className="font-display font-bold text-[var(--heading)] text-xl">
                      {exp.role}
                    </h3>
                  </div>
                  <p className="text-[var(--subheading)] font-semibold text-base">{exp.company}</p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-[var(--text-primary)]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)]">
                    <Calendar size={13} className="text-[var(--accent)]" />
                    {exp.period} · {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                    <MapPin size={13} className="text-[var(--accent)]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-6">
                {exp.summary}
              </p>

              {/* Key Responsibilities */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--subheading)] mb-3.5">
                  Key Responsibilities
                </h4>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[var(--text-secondary)] text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[var(--secondary)] flex-shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools & Technologies */}
              <div className="pt-4 border-t border-[var(--border)]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] block mb-2.5">
                  Tools &amp; Practices Applied
                </span>
                <div className="flex flex-wrap gap-2">
                  {exp.tools.map((tool) => (
                    <span key={tool} className="tech-badge text-xs">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
