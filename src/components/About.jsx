import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Globe, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const ICON_MAP = {
  blue: Brain,
  cyan: Code2,
  purple: Globe,
};

const ACCENT_STYLES = {
  blue: 'border-accent-blue/30 bg-accent-blue/10 text-accent-blue',
  cyan: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  purple: 'border-accent-purple/30 bg-accent-purple/10 text-accent-purple',
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Building Foundations in Artificial Intelligence"
          subtitle="B.Tech Artificial Intelligence student passionate about turning algorithms and code into practical software."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-hover flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/15 text-accent-cyan">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Academic &amp; Engineering Profile
                  </h3>
                  <p className="text-xs text-slate-400">
                    SR Group of Institutions, Management and Technology
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Scannable Quick Facts for Recruiters */}
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/10 bg-navy-950/60 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/45 hover:bg-navy-900/90"
                >
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-100">{fact.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Focus Pillars */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {about.focusAreas.map((area, idx) => {
              const Icon = ICON_MAP[area.accent] || Brain;
              const badgeStyle = ACCENT_STYLES[area.accent] || ACCENT_STYLES.blue;

              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="glass-card-hover flex flex-1 items-start gap-4 p-5 sm:p-6"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${badgeStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-white">
                      {area.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
