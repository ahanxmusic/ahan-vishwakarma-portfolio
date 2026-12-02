import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal, education, skills, projects, socials } = portfolioData;
  const email = socials.find((s) => s.id === 'email')?.url;
  const github = socials.find((s) => s.id === 'github')?.url;
  const linkedin = socials.find((s) => s.id === 'linkedin')?.url;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden border-accent-blue/35"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-navy-950/90 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-cyan/35 bg-accent-cyan/15 text-accent-cyan">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Academic Resume Summary
                  </h3>
                  <p className="text-xs text-slate-400">
                    Verified academic, skill, and project profile
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/40 bg-accent-cyan/15 px-3 py-1.5 text-xs font-semibold text-accent-cyan transition-colors hover:bg-accent-cyan/25 hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Content */}
            <div className="space-y-6 overflow-y-auto p-6 text-sm text-slate-300">
              <div className="border-b border-white/10 pb-4">
                <h4 className="font-display text-2xl font-bold text-white">{personal.name}</h4>
                <p className="mt-1 font-mono text-xs text-accent-cyan">{personal.title}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                  {email && <span>Email: {email}</span>}
                  {github && <span>GitHub: github.com/ahanxmusic</span>}
                  {linkedin && <span>LinkedIn: Connected</span>}
                </div>
              </div>

              {/* Education */}
              <div>
                <h5 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-accent-cyan uppercase">
                  Education
                </h5>
                <div className="space-y-3">
                  {education.timeline.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-navy-950/60 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-white">{item.institution}</span>
                        <span className="font-mono text-xs text-slate-400">{item.level}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{item.specialization}</p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
                        {item.scores.map((s) => (
                          <span key={s.label}>
                            {s.label}: <span className="text-accent-cyan">{s.valueText}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h5 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-accent-cyan uppercase">
                  Technical Skills
                </h5>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {skills.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-xl border border-white/10 bg-navy-950/60 p-3"
                    >
                      <p className="text-xs font-semibold text-white">{group.category}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {group.items.map((i) => i.name).join(' • ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h5 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-accent-cyan uppercase">
                  Projects
                </h5>
                <div className="space-y-2.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-white/10 bg-navy-950/60 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">{p.title}</span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {p.techStack.join(', ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
