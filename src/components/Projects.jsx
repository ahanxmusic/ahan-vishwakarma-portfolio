import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, FolderGit2, Github, Play, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [activePreview, setActivePreview] = useState(null);

  return (
    <section id="projects" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Full-stack web apps, responsive storefronts, and interactive JavaScript projects hosted on GitHub and deployed live on GitHub Pages."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card-hover group flex flex-col overflow-hidden"
            >
              {/* Preview Visual */}
              <div
                onClick={() => setActivePreview(project)}
                className="relative aspect-video cursor-pointer overflow-hidden border-b border-white/10 bg-navy-950"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="rounded-full border border-accent-blue/40 bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] font-medium text-accent-cyan backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 opacity-90 backdrop-blur-md transition-all group-hover:border-accent-cyan/50 group-hover:text-accent-cyan">
                  <Play className="h-3 w-3 fill-current" />
                  Quick Preview
                </span>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start gap-2.5">
                    <FolderGit2 className="mt-1 h-4 w-4 shrink-0 text-accent-cyan" />
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  {project.highlights && (
                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5">
                      {project.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-cyan" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="hover-pill rounded-lg border border-white/10 bg-navy-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent-cyan/40 bg-accent-cyan/15 px-3 py-2.5 text-xs font-semibold text-accent-cyan transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-cyan/25 hover:text-white hover:shadow-glow-cyan"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-navy-950/80 px-3 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-blue/50 hover:bg-accent-blue/15 hover:text-white hover:shadow-glow-blue"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md"
            onClick={() => setActivePreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden border-accent-blue/35"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-navy-950/85 px-5 py-3.5">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-wider text-accent-cyan uppercase">
                    Live GitHub Pages • {activePreview.category}
                  </span>
                  <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                    {activePreview.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activePreview.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-navy-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-accent-blue/40 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Repo</span>
                  </a>
                  <a
                    href={activePreview.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/35 bg-accent-cyan/10 px-3 py-1.5 text-xs font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/20 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Fullscreen</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePreview(null)}
                    aria-label="Close project preview"
                    className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Embedded Live Demo Frame */}
              <div className="flex-1 bg-white">
                <iframe
                  title={`${activePreview.title} Live Preview`}
                  src={activePreview.liveDemoUrl}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
