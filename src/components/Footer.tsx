import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

const currentYear = new Date().getFullYear();

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-[#030712]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#0B1324] border border-sky-400/30 flex items-center justify-center font-display font-bold text-sky-400 text-sm">
                V
              </div>
              <span className="font-display font-bold text-white text-base">
                {personalInfo.name}
                <span className="text-sky-400">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md">
              {personalInfo.roleTitle} · {personalInfo.shortLocation}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            {footerLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-slate-400 hover:text-sky-400 text-xs sm:text-sm transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg bg-[#0B1324] border border-slate-800 hover:border-sky-400/40 flex items-center justify-center text-slate-400 hover:text-sky-400 transition-colors"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-[#0B1324] border border-slate-800 hover:border-sky-400/40 flex items-center justify-center text-slate-400 hover:text-sky-400 transition-colors"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg bg-[#0B1324] border border-slate-800 hover:border-sky-400/40 flex items-center justify-center text-slate-400 hover:text-sky-400 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
