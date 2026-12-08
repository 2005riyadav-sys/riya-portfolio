import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Award, Code, ExternalLink, Github, Info } from 'lucide-react';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface GitHubPublicStats {
  publicRepos: number;
  followers: number;
}

export const CodingProfiles: React.FC = () => {
  const [ghStats, setGhStats] = useState<GitHubPublicStats | null>(null);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);
  const [leetcodeNotice, setLeetcodeNotice] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubUser() {
      try {
        setGhLoading(true);
        setGhError(false);
        const res = await fetch(
          `https://api.github.com/users/${PERSONAL_INFO.githubUsername}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(`GitHub API returned ${res.status}`);
        }
        const data = (await res.json()) as {
          public_repos?: number;
          followers?: number;
        };
        if (typeof data.public_repos === 'number') {
          setGhStats({
            publicRepos: data.public_repos,
            followers: typeof data.followers === 'number' ? data.followers : 0,
          });
        } else {
          setGhError(true);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setGhError(true);
        }
      } finally {
        setGhLoading(false);
      }
    }

    fetchGitHubUser();
    return () => controller.abort();
  }, []);

  return (
    <section id="coding-profiles" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Coding Profiles"
          title="Problem Solving & Code Activity"
          description="Live GitHub profile connection and editable competitive programming stats—showing only verified data or explicit placeholders."
        />

        {leetcodeNotice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/25 text-sm text-blue-700 dark:text-blue-300"
          >
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span>
                Add your LeetCode profile URL and verified metrics in{' '}
                <code className="font-mono">src/data/portfolioData.ts</code> under{' '}
                <code className="font-mono">CODING_PROFILES</code>.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLeetcodeNotice(false)}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CODING_PROFILES.map((profile, idx) => {
            const isGitHub = profile.id === 'github';

            const resolvedStats = isGitHub
              ? [
                  {
                    label: 'Problems Solved / Repos',
                    value: ghLoading
                      ? 'Loading...'
                      : ghStats
                        ? `${ghStats.publicRepos} Public Repos`
                        : 'View on GitHub',
                    isPlaceholder: !ghStats,
                  },
                  {
                    label: 'Contest Rating / Followers',
                    value: ghLoading
                      ? 'Loading...'
                      : ghStats
                        ? `${ghStats.followers} Followers`
                        : '[Editable / N/A]',
                    isPlaceholder: !ghStats,
                  },
                  {
                    label: 'Contribution Activity',
                    value: ghError ? 'See GitHub Profile' : 'Active on GitHub',
                    isPlaceholder: ghError,
                  },
                ]
              : profile.stats;

            return (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 sm:p-7 rounded-2xl glass-card hover:border-blue-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                          isGitHub
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-amber-500/10 text-amber-500 border-amber-500/25'
                        }`}
                      >
                        {isGitHub ? (
                          <Github className="w-6 h-6" />
                        ) : (
                          <Code className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                          {profile.platform}
                        </h3>
                        <p className="text-sm font-mono text-blue-600 dark:text-blue-400">
                          {profile.handle}
                        </p>
                      </div>
                    </div>

                    {profile.profileUrl ? (
                      <a
                        href={profile.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                      >
                        Visit Profile
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setLeetcodeNotice(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500/40 transition-colors cursor-pointer"
                      >
                        Editable Link
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {profile.summary}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {resolvedStats.map((stat, statIdx) => {
                    const StatIcon =
                      statIdx === 0 ? Code : statIdx === 1 ? Award : Activity;
                    return (
                      <div
                        key={stat.label}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <StatIcon className="w-3.5 h-3.5 text-blue-500" />
                          <span className="truncate">{stat.label}</span>
                        </div>
                        <p
                          className={`mt-1.5 text-sm font-semibold ${
                            stat.isPlaceholder
                              ? 'text-slate-500 dark:text-slate-400 italic'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {stat.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
