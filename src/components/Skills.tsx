import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Globe,
  Smartphone,
  Webhook,
  Gauge,
  Activity,
  Shield,
  Bot,
  Container,
  Search,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillCategories, type SkillLevel } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const categoryIcons: Record<string, LucideIcon> = {
  'manual-testing': ClipboardCheck,
  'web-automation': Globe,
  'mobile-automation': Smartphone,
  'api-testing': Webhook,
  'performance-testing': Gauge,
  monitoring: Activity,
  'security-testing': Shield,
  'ai-testing': Bot,
  'devops-cicd': Container,
};

type FilterMode = 'All' | SkillLevel;

export default function Skills() {
  const [filter, setFilter] = useState<FilterMode>('All');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .map((cat) => {
        const filteredItems = cat.items.filter((item) => {
          const matchesLevel = filter === 'All' || item.level === filter;
          const matchesQuery =
            !q ||
            item.name.toLowerCase().includes(q) ||
            cat.category.toLowerCase().includes(q);
          return matchesLevel && matchesQuery;
        });
        return { ...cat, items: filteredItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [filter, query]);

  return (
    <section
      id="skills"
      className="section-padding border-t border-slate-900/80 bg-[#040914]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="// technical skills"
          title={
            <>
              QA Engineering &amp; <span className="accent-text">Automation Stack</span>
            </>
          }
          subtitle="Organized by discipline, clearly distinguishing hands-on internship tools from technologies I am actively learning."
        />

        {/* Filter Controls + Legend */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Hands-On', 'Currently Learning'] as FilterMode[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer border ${
                    active
                      ? 'bg-sky-500/15 text-sky-300 border-sky-400/40'
                      : 'bg-[#0B1324] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {tab === 'All' ? 'All Skills (9 Categories)' : tab}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Proficiency Legend */}
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                Hands-On
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={13} className="text-amber-400" />
                Currently Learning
              </span>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-60">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter skills (e.g. JMeter)..."
                aria-label="Filter technical skills"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B1324] border border-slate-800 text-xs font-mono text-white placeholder-slate-500 focus:border-sky-400/60 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        {filteredCategories.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((group, idx) => {
              const Icon = categoryIcons[group.id] || ClipboardCheck;
              const hasHandsOn = group.items.some((i) => i.level === 'Hands-On');
              const hasLearning = group.items.some((i) => i.level === 'Currently Learning');
              const groupBadge =
                hasHandsOn && hasLearning
                  ? 'Hands-On + Learning'
                  : hasHandsOn
                    ? 'Hands-On'
                    : 'Currently Learning';

              return (
                <motion.article
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="surface-card p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 flex-shrink-0">
                          <Icon size={19} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-white text-base">
                            {group.category}
                          </h3>
                          <span
                            className={`text-[11px] font-mono ${
                              groupBadge === 'Currently Learning'
                                ? 'text-amber-300'
                                : 'text-emerald-300'
                            }`}
                          >
                            {groupBadge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {group.summary}
                    </p>
                  </div>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/70">
                    {group.items.map((item) => {
                      const isHandsOn = item.level === 'Hands-On';
                      return (
                        <span
                          key={item.name}
                          title={`${item.name} — ${item.level}`}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                            isHandsOn
                              ? 'bg-sky-500/10 border-sky-400/30 text-sky-200'
                              : 'bg-amber-500/10 border-amber-400/25 text-amber-200'
                          }`}
                        >
                          {isHandsOn ? (
                            <CheckCircle2 size={12} className="text-emerald-400 flex-shrink-0" />
                          ) : (
                            <BookOpen size={12} className="text-amber-400 flex-shrink-0" />
                          )}
                          <span>{item.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="surface-card p-10 text-center">
            <p className="text-slate-400 text-sm font-mono mb-3">
              No skills matched &ldquo;{query}&rdquo; under the {filter} filter.
            </p>
            <button
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
              className="text-xs font-mono text-sky-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
