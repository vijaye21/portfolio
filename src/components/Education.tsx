import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="section-padding section-secondary">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="// education"
          title={
            <>
              Academic <span className="accent-text">Background</span>
            </>
          }
        />

        <div className="space-y-4">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="surface-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl icon-box flex items-center justify-center flex-shrink-0 mt-0.5">
                  <GraduationCap size={19} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[var(--heading)] text-base sm:text-lg leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-[var(--subheading)] text-sm font-medium mt-0.5">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Calendar size={12} className="text-[var(--accent)]" />
                  {edu.period}
                </span>
                <span className="tech-badge text-xs">{edu.grade}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
