import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Printer, X, Mail, Github, Linkedin } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PERSONAL_INFO, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadPrintable = () => {
    const resumeText = [
      `${PERSONAL_INFO.name}`,
      `${PERSONAL_INFO.degree} | ${PERSONAL_INFO.college} (${PERSONAL_INFO.graduationYear})`,
      `Location: ${PERSONAL_INFO.location}`,
      `Email: ${PERSONAL_INFO.email}`,
      `GitHub: ${PERSONAL_INFO.githubUrl}`,
      `LinkedIn: ${PERSONAL_INFO.linkedinUrl}`,
      '',
      'EDUCATION',
      ...EDUCATION.map(
        (ed) => `- ${ed.institution} | ${ed.degree} (${ed.period}) | CGPA: ${ed.cgpa}`
      ),
      '',
      'SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) => `- ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
      ),
      '',
      'EXPERIENCE & LEADERSHIP',
      ...EXPERIENCES.map(
        (exp) =>
          `- ${exp.title} (${exp.organization} | ${exp.period})\n  ` +
          exp.highlights.map((h) => `* ${h}`).join('\n  ')
      ),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Riya_Yadav_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0d1224] border border-slate-200 dark:border-slate-700/60 shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <FileText className="w-5 h-5" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-xl font-bold text-slate-900 dark:text-white"
                  >
                    Resume Preview
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Add a hosted PDF link to <code className="font-mono">resumeUrl</code> in{' '}
                    <code className="font-mono">src/data/portfolioData.ts</code> to enable direct PDF download.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </h4>
                <p className="text-blue-600 dark:text-blue-400 font-medium">
                  {PERSONAL_INFO.degree} — {PERSONAL_INFO.college} ({PERSONAL_INFO.graduationYear})
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> {PERSONAL_INFO.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5" /> github.com/2005riyadav-sys
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5" /> linkedin.com/in/riyadv/
                  </span>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-slate-900 dark:text-white mb-2">
                  Technical Skills
                </h5>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800"
                    >
                      <p className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {cat.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {cat.items.map((item) => item.name).join(' • ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-slate-900 dark:text-white mb-2">
                  Experience & Leadership
                </h5>
                <div className="space-y-2.5">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800"
                    >
                      <p className="font-medium text-slate-900 dark:text-white">{exp.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {exp.organization} • {exp.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleDownloadPrintable}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Download Summary (.txt)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
