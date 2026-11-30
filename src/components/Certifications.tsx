import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, BookOpen } from 'lucide-react';
import { certifications, currentLearningTracks } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding border-t border-slate-900/80 bg-[#040914]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="// certifications & learning"
          title={
            <>
              Credentials &amp; <span className="accent-text">Technical Learning</span>
            </>
          }
          subtitle="Completed certifications alongside active technical upskilling in test automation, AI evaluation, and CI/CD."
        />

        {/* Completed Certifications */}
        <div className="mb-10">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <Award size={14} className="text-sky-400" />
            Completed Certifications
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 flex-shrink-0">
                    <Award size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display font-bold text-white text-base leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-sky-400 text-sm font-medium mt-0.5">{cert.issuer}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Platform: {cert.platform}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Calendar size={12} className="text-sky-400" />
                    {cert.completionDate ? cert.completionDate : 'Completed'}
                  </span>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-emerald-400/90">Certificate Earned</span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Ongoing Technical Learning */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <BookOpen size={14} className="text-amber-400" />
            Active Technical Learning
          </h3>

          <div className="grid md:grid-cols-3 gap-5">
            {currentLearningTracks.map((track, idx) => (
              <motion.div
                key={track.topic}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card p-5 border-amber-500/20"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-400/25 px-2 py-0.5 rounded">
                    In Progress
                  </span>
                </div>
                <h4 className="font-display font-bold text-white text-base mb-1">{track.topic}</h4>
                <p className="text-xs font-mono text-sky-400 mb-2">{track.tools}</p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{track.focus}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
