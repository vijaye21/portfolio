import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="max-w-3xl mb-10 sm:mb-12">
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="eyebrow mb-2"
      >
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--heading)] tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-[var(--text-secondary)] text-sm sm:text-base mt-3 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
