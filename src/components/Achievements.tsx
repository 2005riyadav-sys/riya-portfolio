import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  trophy: Trophy,
  code: Code2,
  users: Users,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements"
          title="Milestones & Involvement"
          description="Highlights from coding contests, hackathons, and technical community leadership—structured cleanly for ongoing updates."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group p-6 rounded-2xl glass-card hover:border-violet-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {item.description}
                </p>

                <p className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                  {item.dateOrContext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
