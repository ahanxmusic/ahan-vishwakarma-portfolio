import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code, Layers, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code,
  ai: BrainCircuit,
  libraries: Layers,
  tools: Wrench,
};

const ACCENT_THEME = {
  blue: {
    icon: 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue',
    pill: 'hover:border-accent-blue/50 hover:bg-accent-blue/15 hover:text-white',
    dot: 'bg-accent-blue',
  },
  purple: {
    icon: 'border-accent-purple/35 bg-accent-purple/15 text-accent-purple',
    pill: 'hover:border-accent-purple/50 hover:bg-accent-purple/15 hover:text-white',
    dot: 'bg-accent-purple',
  },
  cyan: {
    icon: 'border-accent-cyan/35 bg-accent-cyan/15 text-accent-cyan',
    pill: 'hover:border-accent-cyan/50 hover:bg-accent-cyan/15 hover:text-white',
    dot: 'bg-accent-cyan',
  },
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Core Skills & Technologies"
          subtitle="Languages, Artificial Intelligence foundations, Python libraries, and developer tools applied across coursework and projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code;
            const theme = ACCENT_THEME[group.accent] || ACCENT_THEME.blue;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card-hover flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${theme.icon}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {group.category}
                        </h3>
                        <p className="text-xs text-slate-400">{group.subtitle}</p>
                      </div>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-navy-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                      {group.items.length} skills
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className={`inline-flex items-center gap-2 rounded-xl border border-white/10 bg-navy-950/75 px-3.5 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(59,130,246,0.22)] ${theme.pill}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                        <span>{skill.name}</span>
                        {skill.proficiency && (
                          <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                            {skill.proficiency}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
