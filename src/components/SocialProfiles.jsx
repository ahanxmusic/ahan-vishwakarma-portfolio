import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const SOCIAL_ICON = {
  linkedin: Linkedin,
  github: Github,
  leetcode: Code2,
  email: Mail,
};

const ACCENT_RING = {
  blue: 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue',
  purple: 'border-accent-purple/35 bg-accent-purple/15 text-accent-purple',
  cyan: 'border-accent-cyan/35 bg-accent-cyan/15 text-accent-cyan',
};

export default function SocialProfiles() {
  const { socials } = portfolioData;
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    if (!navigator?.clipboard) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <section id="socials" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Developer Profiles"
          title="Connect Across Platforms"
          subtitle="Quick links for technical recruiters, engineering teams, and collaborators. Update your profile URLs in src/data/portfolioData.js."
        />

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((social, idx) => {
            const Icon = SOCIAL_ICON[social.id] || Code2;
            const ringStyle = ACCENT_RING[social.accent] || ACCENT_RING.blue;
            const hasUrl = Boolean(social.url);
            const resolvedHref = hasUrl
              ? social.id === 'email' && !social.url.startsWith('mailto:')
                ? `mailto:${social.url}`
                : social.url
              : undefined;

            return (
              <motion.div
                key={social.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ringStyle}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    {hasUrl ? (
                      <a
                        href={resolvedHref}
                        target={social.id !== 'email' ? '_blank' : undefined}
                        rel={social.id !== 'email' ? 'noreferrer noopener' : undefined}
                        aria-label={`Open ${social.name}`}
                        className="rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="rounded-md border border-dashed border-white/20 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">{social.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {social.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3.5">
                  {hasUrl ? (
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={resolvedHref}
                        target={social.id !== 'email' ? '_blank' : undefined}
                        rel={social.id !== 'email' ? 'noreferrer noopener' : undefined}
                        className="truncate font-mono text-xs text-accent-cyan hover:underline"
                      >
                        {social.displayValue || social.url}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(social.id, social.url)}
                        aria-label={`Copy ${social.name}`}
                        className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-white/5 hover:text-white"
                      >
                        {copiedId === social.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <p className="font-mono text-xs text-slate-400">{social.displayValue}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
