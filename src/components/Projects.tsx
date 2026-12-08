import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Github, Info, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  const handleActionClick = (
    url: string | null,
    label: string,
    projectTitle: string
  ) => {
    if (!url) {
      setPlaceholderNotice(
        `${label} for "${projectTitle}" is currently an editable placeholder. Add the live URL in src/data/portfolioData.ts.`
      );
      return;
    }

    if (url.startsWith('#')) {
      const target = document.querySelector(url);
      target?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Selected Work & Builds"
          description="Practical interfaces and web applications built while sharpening full stack engineering skills. Project links and stack tags can be updated anytime in portfolioData.ts."
        />

        {/* Placeholder Notice Banner (when user clicks an unlinked placeholder) */}
        <AnimatePresence>
          {placeholderNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="status"
              className="mb-8 flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/25 text-sm text-blue-700 dark:text-blue-300"
            >
              <div className="flex items-center gap-2.5">
                <Info className="w-4 h-4 shrink-0" />
                <span>{placeholderNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setPlaceholderNotice(null)}
                aria-label="Dismiss notice"
                className="p-1 rounded-lg hover:bg-blue-500/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col rounded-2xl glass-card overflow-hidden hover:border-blue-500/45 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-950/15 dark:hover:shadow-blue-950/40"
            >
              {/* Lazy-loaded Preview Image with fixed aspect ratio to avoid CLS */}
              <div className="relative aspect-[5/3] w-full overflow-hidden bg-slate-900 border-b border-slate-200/70 dark:border-slate-800">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  width={800}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/80 text-slate-100 border border-slate-700/70 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview details for ${project.title}`}
                  className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-950/80 text-slate-200 border border-slate-700/70 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  Quick Preview
                </button>
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <FolderGit2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                </div>

                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
                        tech === 'Editable Stack'
                          ? 'bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20'
                          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/70'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto pt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleActionClick(
                        project.githubUrl,
                        'GitHub Repository',
                        project.title
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500/50 transition-colors cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>{project.githubUrl ? 'GitHub Repo' : 'Repo (Editable)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleActionClick(
                        project.liveDemoUrl,
                        'Live Demo',
                        project.title
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-sm transition-all cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{project.liveDemoUrl ? 'Live Demo' : 'Demo (Editable)'}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-white dark:bg-[#0d1224] border border-slate-200 dark:border-slate-700/60 shadow-2xl overflow-hidden"
            >
              <div className="relative aspect-[5/3] bg-slate-900">
                <img
                  src={selectedProject.previewImage}
                  alt={selectedProject.previewAlt}
                  width={800}
                  height={480}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 text-white hover:bg-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6">
                <h3
                  id="project-modal-title"
                  className="text-2xl font-display font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProject.longDescription ?? selectedProject.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
