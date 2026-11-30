import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="section-padding border-t border-slate-900/80">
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
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 flex-shrink-0 mt-0.5">
                  <GraduationCap size={19} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sky-400 text-sm font-medium mt-0.5">{edu.institution}</p>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Calendar size={12} className="text-sky-400" />
                  {edu.period}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-sky-500/10 border border-sky-400/25 text-sky-300">
                  {edu.grade}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
