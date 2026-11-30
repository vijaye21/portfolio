import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, GitCommitHorizontal, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import {
  personalInfo,
  featuredGitHubRepos,
  type GitHubRepoItem,
} from '../data/portfolioData';
import SectionHeader from './SectionHeader';

interface GitHubUserResponse {
  public_repos?: number;
  html_url?: string;
}

interface GitHubRepoApiItem {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

interface GitHubEventApiItem {
  id: string;
  type: string;
  repo?: { name: string };
  created_at: string;
}

export default function GitHubShowcase() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(featuredGitHubRepos);
  const [publicRepoCount, setPublicRepoCount] = useState<number | null>(null);
  const [recentEvents, setRecentEvents] = useState<GitHubEventApiItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${personalInfo.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=8`,
            { signal: controller.signal }
          ),
          fetch(
            `https://api.github.com/users/${personalInfo.githubUsername}/events/public?per_page=5`,
            { signal: controller.signal }
          ),
        ]);

        if (userRes.ok) {
          const userData = (await userRes.json()) as GitHubUserResponse;
          if (typeof userData.public_repos === 'number') {
            setPublicRepoCount(userData.public_repos);
          }
        }

        if (reposRes.ok) {
          const apiRepos = (await reposRes.json()) as GitHubRepoApiItem[];
          if (Array.isArray(apiRepos) && apiRepos.length > 0) {
            const curatedByName = new Map(
              featuredGitHubRepos.map((r) => [r.name.toLowerCase(), r])
            );
            const merged: GitHubRepoItem[] = apiRepos
              .filter((r) => !r.fork)
              .slice(0, 6)
              .map((apiRepo) => {
                const curated = curatedByName.get(apiRepo.name.toLowerCase());
                return {
                  name: apiRepo.name,
                  description:
                    apiRepo.description ||
                    curated?.description ||
                    'Public repository on GitHub.',
                  language: apiRepo.language || curated?.language || null,
                  htmlUrl: apiRepo.html_url,
                  topics: curated?.topics || (apiRepo.language ? [apiRepo.language] : []),
                  updatedAt: apiRepo.updated_at,
                };
              });
            if (merged.length > 0) {
              setRepos(merged);
            }
          }
        }

        if (eventsRes.ok) {
          const eventsData = (await eventsRes.json()) as GitHubEventApiItem[];
          if (Array.isArray(eventsData)) {
            setRecentEvents(eventsData.slice(0, 4));
          }
        }
      } catch {
        // Keep curated static repository list on network error or rate-limit
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="section-padding section-secondary">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="// github showcase"
          title={
            <>
              Open Source &amp; <span className="accent-text">Repositories</span>
            </>
          }
          subtitle="Public repositories, practice code, and recent activity from my GitHub profile."
        />

        {/* Profile Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="surface-card p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl icon-box flex items-center justify-center flex-shrink-0">
              <GithubIcon size={22} />
            </div>
            <div>
              <h3 className="font-display font-bold text-[var(--heading)] text-lg">
                @{personalInfo.githubUsername}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {publicRepoCount !== null
                  ? `${publicRepoCount} public repositories on GitHub`
                  : 'Public QA practice, web projects & portfolio source code'}
              </p>
            </div>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 btn-primary text-xs font-semibold inline-flex items-center justify-center gap-2 flex-shrink-0"
          >
            <GithubIcon size={15} />
            <span>Visit GitHub Profile</span>
            <ExternalLink size={13} />
          </a>
        </motion.div>

        {/* Featured Repositories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="surface-card p-5 flex flex-col justify-between group hover:-translate-y-0.5 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <FolderGit2 size={16} className="text-[var(--accent)] flex-shrink-0" />
                    <h4 className="font-display font-bold text-[var(--heading)] text-sm sm:text-base truncate group-hover:text-[var(--secondary)] transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-[var(--accent)] group-hover:text-[var(--secondary)] flex-shrink-0 transition-colors"
                  />
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {repo.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                {repo.language && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--subheading)]">
                    <Code2 size={12} className="text-[var(--secondary)]" />
                    {repo.language}
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Live Public GitHub Activity (shown only when returned by GitHub API) */}
        {recentEvents.length > 0 && (
          <div className="surface-panel p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--subheading)] flex items-center gap-2">
                <GitCommitHorizontal size={15} className="text-[var(--secondary)]" />
                Recent Public GitHub Activity
              </h4>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono accent-link hover:underline"
              >
                Full history on GitHub →
              </a>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {recentEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="surface-inner px-3 py-2 text-xs font-mono flex items-center justify-between gap-3"
                >
                  <span className="text-[var(--text-primary)] truncate">
                    <span className="text-[var(--secondary)]">{ev.type.replace('Event', '')}</span>{' '}
                    · {ev.repo?.name}
                  </span>
                  <span className="text-[var(--text-muted)] flex-shrink-0">
                    {new Date(ev.created_at).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
