import React from 'react';
import { ArrowUp, Cpu, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const QUICK_NAV = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { personal, socials } = portfolioData;
  const year = new Date().getFullYear();

  const linkedin = socials.find((s) => s.id === 'linkedin')?.url;
  const github = socials.find((s) => s.id === 'github')?.url;
  const email = socials.find((s) => s.id === 'email')?.url;

  return (
    <footer className="border-t border-white/10 bg-navy-950/95 py-12">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-blue/35 bg-accent-blue/10 text-accent-cyan">
              <Cpu className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-white">{personal.name}</p>
              <p className="text-xs text-slate-400">
                B.Tech Artificial Intelligence • SR Group of Institutions, Management and Technology
              </p>
            </div>
          </div>

          {/* Quick Section Links */}
          <ul className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
            {QUICK_NAV.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors hover:text-accent-cyan">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-2.5">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-navy-800/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-blue/50 hover:bg-accent-blue/15 hover:text-white hover:shadow-glow-blue"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-navy-800/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-purple/50 hover:bg-accent-purple/15 hover:text-white hover:shadow-glow-purple"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-navy-800/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-accent-cyan/15 hover:text-white hover:shadow-glow-cyan"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
            <a
              href="#hero"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-navy-800/70 px-3 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-accent-cyan/15 hover:text-white hover:shadow-glow-cyan"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>&copy; {year} {personal.name}. All rights reserved.</span>
          <span>Built with React, Vite, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
