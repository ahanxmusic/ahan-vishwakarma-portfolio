import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_ICON = {
  'AI Certifications': Cpu,
  'Python Certifications': Award,
  'Online Courses': BookOpenCheck,
  'Technical Achievements': Trophy,
  'Hackathons & Workshops': Users,
};

const STATUS_STYLE = {
  Verified: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
  'In Progress': 'border-accent-cyan/35 bg-accent-cyan/10 text-accent-cyan',
  'Planned Track': 'border-accent-purple/35 bg-accent-purple/10 text-purple-300',
  Tracking: 'border-accent-blue/35 bg-accent-blue/10 text-blue-300',
};

export default function Certifications() {
  const { certifications } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeCertificate, setActiveCertificate] = useState(null);

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.category)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [certifications]);

  const filteredItems =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((item) => item.category === selectedCategory);

  const isSingleCard = filteredItems.length === 1;

  return (
    <section id="certifications" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Credentials & Hackathons"
          title="Hackathons & Certifications"
          subtitle="Verified participation and technical event credentials."
        />

        {/* Category Filter Pills (shown when multiple categories exist) */}
        {availableCategories.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {availableCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                    active
                      ? 'border-accent-cyan/50 bg-accent-cyan/15 text-accent-cyan shadow-glow-cyan'
                      : 'border-white/10 bg-navy-800/50 text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Featured Single-Card Layout vs Multi-Card Grid */}
        {isSingleCard ? (
          filteredItems.map((item) => {
            const Icon = CATEGORY_ICON[item.category] || Award;
            const statusClass =
              STATUS_STYLE[item.status] || 'border-white/15 bg-white/5 text-slate-300';
            const isVerified = item.status === 'Verified';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="glass-card-hover mx-auto grid max-w-4xl items-center gap-6 overflow-hidden border-emerald-400/25 p-6 sm:p-8 md:grid-cols-12"
              >
                {item.certificateImage && (
                  <div
                    onClick={() => setActiveCertificate(item)}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-navy-950 md:col-span-5"
                  >
                    <img
                      src={item.certificateImage}
                      alt={item.title}
                      className="aspect-[16/11] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-navy-950/85 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                      <Eye className="h-3.5 w-3.5" />
                      View Fullscreen
                    </span>
                  </div>
                )}

                <div className={item.certificateImage ? 'md:col-span-7' : 'md:col-span-12'}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-accent-blue/30 bg-accent-blue/10 px-3 py-1.5 text-xs font-medium text-accent-cyan">
                      <Icon className="h-3.5 w-3.5" />
                      {item.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${statusClass}`}
                    >
                      {isVerified && <CheckCircle2 className="h-3 w-3" />}
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-300">{item.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-accent-cyan" />
                      {item.date}
                    </span>

                    {item.certificateImage && (
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(item)}
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/25 hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const Icon = CATEGORY_ICON[item.category] || Award;
              const statusClass =
                STATUS_STYLE[item.status] || 'border-white/15 bg-white/5 text-slate-300';
              const isVerified = item.status === 'Verified';

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`glass-card-hover flex flex-col justify-between p-6 ${
                    isVerified ? 'border-emerald-400/25' : ''
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-accent-blue/30 bg-accent-blue/10 px-3 py-1.5 text-xs font-medium text-accent-cyan">
                        <Icon className="h-3.5 w-3.5" />
                        {item.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${statusClass}`}
                      >
                        {isVerified && <CheckCircle2 className="h-3 w-3" />}
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-slate-300">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span className="font-mono text-[11px] text-slate-400">{item.date}</span>
                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 font-medium text-accent-cyan hover:underline"
                      >
                        Verify Credential
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Certificate Image Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md"
            onClick={() => setActiveCertificate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border-emerald-400/35"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-navy-950/85 px-5 py-3.5">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
                    {activeCertificate.category} • {activeCertificate.date}
                  </span>
                  <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                    {activeCertificate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-auto bg-navy-950 p-4">
                <img
                  src={activeCertificate.certificateImage}
                  alt={activeCertificate.title}
                  className="mx-auto max-h-[74vh] w-auto rounded-lg object-contain shadow-glass"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
