import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHT_ICONS = {
  building: Building2,
  cpu: Cpu,
  graduation: GraduationCap,
  sparkles: Sparkles,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="About" title={ABOUT_DATA.heading} />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            {ABOUT_DATA.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>

          {/* Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_DATA.highlightCards.map((card, index) => {
              const Icon = HIGHLIGHT_ICONS[card.iconKey];
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group p-5 rounded-2xl glass-card hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {card.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
