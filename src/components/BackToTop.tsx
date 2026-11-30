import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.18 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          id="back-to-top"
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-40 w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--primary)] flex items-center justify-center text-[var(--secondary-btn-text)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--secondary)] hover:text-[var(--secondary)] transition-colors shadow-lg shadow-black/45 cursor-pointer"
        >
          <ArrowUp size={17} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
