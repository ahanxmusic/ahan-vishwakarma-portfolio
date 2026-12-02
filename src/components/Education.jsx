import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, GraduationCap, School } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

function AnimatedStatNumber({ value, decimals, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const STAT_ACCENT = {
  cyan: 'from-accent-cyan/25 to-accent-blue/10 border-accent-cyan/30 text-accent-cyan',
  blue: 'from-accent-blue/25 to-accent-purple/10 border-accent-blue/30 text-accent-blue',
  purple: 'from-accent-purple/25 to-accent-blue/10 border-accent-purple/30 text-accent-purple',
};

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Education & Academics"
          title="Academic Journey & Milestones"
          subtitle="Structured academic progress across engineering specialization and schooling. Semester-wise SGPA is reported individually without estimating overall CGPA."
        />

        {/* Animated Academic Statistics */}
        <div className="mb-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {education.stats.map((stat, idx) => {
            const accentClass = STAT_ACCENT[stat.accent] || STAT_ACCENT.blue;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card-hover relative overflow-hidden p-5"
              >
                <div
                  className={`mb-3 inline-flex items-center gap-1.5 rounded-lg border bg-gradient-to-br px-2.5 py-1 font-mono text-[11px] font-medium ${accentClass}`}
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Scale: {stat.maxScale}</span>
                </div>

                <div className="font-display text-3xl font-extrabold tracking-tight text-white">
                  <AnimatedStatNumber
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-200">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.subtext}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Vertical Education Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Gradient Line */}
          <div
            className="absolute top-2 bottom-2 left-5 w-0.5 bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple/40 sm:left-7"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {education.timeline.map((item, idx) => {
              const isCollege = item.id === 'btech';
              const Icon = isCollege ? GraduationCap : idx === 1 ? BookOpen : School;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative pl-14 sm:pl-20"
                >
                  {/* Timeline Node */}
                  <span className="absolute top-6 left-1 flex h-9 w-9 items-center justify-center rounded-xl border border-accent-blue/50 bg-navy-900 text-accent-cyan shadow-glow-blue transition-transform duration-300 group-hover:scale-110 group-hover:border-accent-cyan sm:left-2.5 sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>

                  <div className="glass-card-hover p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
                          {item.period}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-white">
                          {item.level}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-200">
                          {item.institution}
                        </p>
                        <p className="mt-0.5 text-sm text-slate-400">{item.specialization}</p>
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                          isCollege
                            ? 'border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan'
                            : 'border-accent-purple/40 bg-accent-purple/10 text-purple-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Animated Progress Bars */}
                    <div className="mt-6 space-y-4">
                      {item.scores.map((score) => (
                        <div key={score.label}>
                          <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                            <span className="font-medium text-slate-300">{score.label}</span>
                            <span className="font-mono font-semibold text-white">
                              {score.valueText}
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-navy-950/90 ring-1 ring-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${score.percentage}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 0.9, ease: 'easeOut' }}
                              className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {item.note && (
                      <p className="mt-4 rounded-xl border border-white/10 bg-navy-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400">
                        {item.note}
                      </p>
                    )}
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
