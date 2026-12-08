import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Building strong theoretical and engineering fundamentals in Computer Science."
        />

        <div className="space-y-6">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative p-6 sm:p-8 rounded-2xl glass-card border-l-4 border-l-blue-500 hover:border-blue-500/45 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-600 dark:text-blue-400">
                      {edu.degree}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-violet-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editable CGPA Badge */}
                <div className="self-start lg:self-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    CGPA
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      edu.isCgpaPlaceholder
                        ? 'text-slate-500 dark:text-slate-400 italic'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {edu.cgpa}
                  </span>
                </div>
              </div>

              <ul className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
                {edu.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
