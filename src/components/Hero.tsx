import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const handleResume = () => {
    if (PERSONAL_INFO.resumeUrl) {
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumeUrl;
      link.download = 'Riya_Yadav_Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    } else {
      onOpenResume();
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle Ambient Background Glows */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -right-28 w-96 h-96 rounded-full bg-violet-600/15 dark:bg-violet-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>B.Tech CSE &apos;{PERSONAL_INFO.graduationYear.slice(-2)} • NIT Arunachal Pradesh</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="gradient-text">Riya Yadav.</span>
            </h1>

            {/* Animated Role Switcher */}
            <div
              className="mt-4 h-9 sm:h-11 flex items-center overflow-hidden"
              aria-live="polite"
            >
              <span className="text-slate-400 dark:text-slate-500 font-mono text-lg sm:text-xl mr-2.5">
                &gt;_
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={PERSONAL_INFO.heroRoles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32 }}
                  className="text-xl sm:text-2xl font-display font-semibold text-blue-600 dark:text-sky-400"
                >
                  {PERSONAL_INFO.heroRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/25 transition-all"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={handleResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-800 dark:text-white bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500/50 dark:hover:border-blue-400/60 shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Download Resume
              </button>
            </div>

            {/* Social Row */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Send Email to Riya Yadav"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Developer Showcase & Floating Code Editor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Developer Frame */}
            <div className="relative rounded-3xl p-6 sm:p-7 glass-card shadow-2xl shadow-blue-950/10 dark:shadow-blue-950/40">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-blue-500/25">
                    RY
                  </div>
                  <div>
                    <p className="font-display font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-500" />
                      {PERSONAL_INFO.collegeShort}, {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Open to Learn
                </span>
              </div>

              {/* Developer Illustration / Code Workspace */}
              <div className="rounded-2xl bg-[#0a0e1f] border border-slate-800 overflow-hidden shadow-inner">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    developer.profile.ts
                  </span>
                  <Code2 className="w-3.5 h-3.5 text-slate-500" />
                </div>

                <pre className="p-4 sm:p-5 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-slate-300">
                  <code>
                    <span className="text-violet-400">const</span>{' '}
                    <span className="text-sky-400">engineer</span>{' '}
                    <span className="text-slate-400">=</span> {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-400">&quot;Riya Yadav&quot;</span>,{'\n'}
                    {'  '}institute:{' '}
                    <span className="text-emerald-400">&quot;NIT Arunachal Pradesh&quot;</span>,{'\n'}
                    {'  '}degree:{' '}
                    <span className="text-emerald-400">&quot;B.Tech CSE (2028)&quot;</span>,{'\n'}
                    {'  '}focus: [
                    <span className="text-amber-300">&quot;Full Stack&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;DSA&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Agentic AI&quot;</span>],{'\n'}
                    {'  '}mindset:{' '}
                    <span className="text-emerald-400">&quot;Build. Solve. Iterate.&quot;</span>
                    {'\n}'};
                  </code>
                </pre>
              </div>

              {/* Quick Identity Pills */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Full Stack &amp; DSA
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-violet-500 shrink-0" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    GenAI &amp; Agentic AI
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Floating Snippet Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-6 -left-6 rounded-2xl bg-[#0d1328]/95 backdrop-blur-md border border-blue-500/30 px-4 py-3 shadow-xl shadow-blue-950/30"
            >
              <p className="text-[11px] font-mono text-slate-400">
                <span className="text-blue-400">$</span> git status
              </p>
              <p className="text-xs font-mono text-emerald-400 mt-0.5">
                ✓ Learning &amp; shipping daily
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
