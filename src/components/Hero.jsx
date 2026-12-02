import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResumeModal }) {
  const { personal, socials } = portfolioData;

  const findSocial = (id) => socials.find((s) => s.id === id);
  const linkedin = findSocial('linkedin');
  const github = findSocial('github');
  const email = findSocial('email');

  const handleResumeClick = (e) => {
    if (!personal.resumeUrl) {
      e.preventDefault();
      onOpenResumeModal();
    }
  };

  const quickLinks = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      item: linkedin,
      icon: Linkedin,
      fallbackHref: '#socials',
    },
    {
      id: 'github',
      label: 'GitHub',
      item: github,
      icon: Github,
      fallbackHref: '#socials',
    },
    {
      id: 'email',
      label: 'Email',
      item: email,
      icon: Mail,
      fallbackHref: '#contact',
    },
  ];

  return (
    <section
      id="hero"
      className="relative flex items-center pt-24 pb-10 sm:pt-28 sm:pb-14"
    >
      <div className="section-container w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="hover-pill mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>B.Tech Artificial Intelligence • {personal.availability}</span>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="block text-lg font-medium tracking-normal text-slate-400 sm:text-xl">
                Hello, I&apos;m
              </span>
              <span className="gradient-text mt-1 block">{personal.name}</span>
            </h1>

            {/* Professional Title */}
            <p className="mt-4 font-mono text-xs font-medium tracking-wide text-accent-cyan sm:text-sm lg:text-base">
              {personal.title}
            </p>

            {/* Tagline */}
            <p className="mt-5 max-w-2xl border-l-2 border-accent-blue/60 pl-4 text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
              {personal.tagline}
            </p>

            {/* Short Introduction */}
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {personal.shortIntro}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={personal.resumeUrl || '#resume'}
                download={personal.resumeUrl ? 'Ahan_Vishwakarma_CV.pdf' : undefined}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-navy-800/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-accent-cyan/50 hover:bg-navy-800 hover:text-white hover:shadow-glow-cyan"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Social Icon Row */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-xs text-slate-500 uppercase">Connect:</span>
              {quickLinks.map(({ id, label, item, icon: Icon, fallbackHref }) => {
                const hasUrl = Boolean(item?.url);
                const href = hasUrl
                  ? id === 'email' && !item.url.startsWith('mailto:')
                    ? `mailto:${item.url}`
                    : item.url
                  : fallbackHref;

                return (
                  <a
                    key={id}
                    href={href}
                    target={hasUrl && id !== 'email' ? '_blank' : undefined}
                    rel={hasUrl && id !== 'email' ? 'noreferrer noopener' : undefined}
                    aria-label={label}
                    title={label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-navy-800/70 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-blue/50 hover:bg-accent-blue/15 hover:text-white hover:shadow-glow-blue"
                  >
                    <Icon className="h-4 w-4 text-accent-cyan" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Subtle Ambient Aura */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-accent-cyan/30 via-accent-blue/25 to-accent-purple/30 opacity-70 blur-2xl" />

              {/* Executive Portrait Frame */}
              <div className="glass-card-hover group relative overflow-hidden p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-100 ring-1 ring-accent-blue/20 transition-all duration-300 group-hover:ring-accent-cyan/50">
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} portrait`}
                    className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Subtle Bottom Gradient Integration into Dark Card */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/55 via-navy-950/15 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Clean Academic Identity Footer */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-blue/30 bg-accent-blue/15 text-accent-cyan">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {personal.degreeLabel}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        SR Group of Institutions
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-cyan">
                    B.Tech AI
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
