import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Leadership"
          title="Journey & Responsibilities"
          description="Roles across technical student leadership and AI-focused learning workflows. Organization names and exact dates remain editable placeholders."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500 before:to-transparent">
          {EXPERIENCES.map((exp, index) => {
            const Icon = exp.type === 'Leadership' ? Users : Briefcase;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  className="absolute -left-6 sm:-left-10 top-6 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#070913] border-2 border-blue-500 flex items-center justify-center shadow-md shadow-blue-500/20"
                  aria-hidden="true"
                >
                  <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                </span>

                <div className="p-6 sm:p-7 rounded-2xl glass-card hover:border-blue-500/40 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 mb-2">
                        {exp.type}
                      </span>
                      <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                        {exp.organization}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono bg-slate-100 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
