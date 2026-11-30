import { motion } from 'framer-motion';
import { Briefcase, Layers, GraduationCap, MapPin, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const highlights = [
  {
    icon: Briefcase,
    value: '6 Months',
    label: 'QA Internship',
    detail: 'Home Ideas Technologies Pvt. Ltd.',
  },
  {
    icon: Layers,
    value: '5 Apps',
    label: 'Internship Projects',
    detail: 'HIT Furnish, Learn, Chronicle, Pro & Vigoe',
  },
  {
    icon: GraduationCap,
    value: 'B.E. CSE',
    label: 'Computer Science',
    detail: 'Dr. N.G.P. Institute of Technology',
  },
  {
    icon: MapPin,
    value: 'Coimbatore',
    label: 'Tamil Nadu, India',
    detail: 'Open to On-Site, Hybrid & Remote',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding border-t border-slate-900/80">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="// about me"
          title={
            <>
              Building Confidence in Every <span className="accent-text">Software Release</span>
            </>
          }
          subtitle="Combining structured manual QA discipline with API, performance, and emerging AI evaluation practices."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 surface-card p-6 sm:p-8 space-y-4"
          >
            {personalInfo.aboutParagraphs.map((para, index) => (
              <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
              {[
                'Manual & Exploratory Testing',
                'Web & Mobile QA',
                'Postman & Newman API',
                'JMeter Performance',
                'Grafana & Prometheus',
                'AI & Chatbot Evaluation',
              ].map((tag) => (
                <span key={tag} className="tech-badge text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Factual Highlights & Availability */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, value, label, detail }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="surface-card p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 mb-3">
                    <Icon size={18} />
                  </div>
                  <div className="font-display font-bold text-xl text-white">{value}</div>
                  <div className="text-sm font-semibold text-slate-200 mt-0.5">{label}</div>
                  <div className="text-xs text-slate-400 mt-1">{detail}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="surface-card p-5 border-emerald-500/25"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Availability
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {personalInfo.availabilityStatus}
                </span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                {personalInfo.availabilityNote}
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full h-10 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
