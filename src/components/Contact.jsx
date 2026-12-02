import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { contact, personal, socials } = portfolioData;
  const emailProfile = socials.find((s) => s.id === 'email');
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (emailProfile?.url) {
      const targetEmail = emailProfile.url.replace(/^mailto:/, '');
      const mailtoSubject = encodeURIComponent(formData.subject);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.fullName}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    }

    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="py-10 sm:py-12">
      <div className="section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title={contact.headline}
          subtitle={contact.message}
        />

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-hover flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-purple/35 bg-accent-purple/10 px-3.5 py-1 font-mono text-xs text-purple-200">
                <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
                Open to Internships &amp; Projects
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                Start a Conversation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {contact.message}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-navy-950/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/45 hover:bg-navy-900/90">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 font-mono text-sm text-slate-200">
                      {emailProfile?.url || emailProfile?.displayValue || '[Add Email]'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-navy-950/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-blue/45 hover:bg-navy-900/90">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-blue" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Institution
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      SR Group of Institutions, Management and Technology
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-4 font-mono text-xs text-slate-500">
              {personal.name} • B.Tech Artificial Intelligence
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-hover p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all duration-200 hover:border-white/25 focus:border-accent-cyan/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all duration-200 hover:border-white/25 focus:border-accent-cyan/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity, AI project collaboration, etc."
                  className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-accent-cyan/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all duration-200 hover:border-white/25 focus:border-accent-cyan/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-300 hover:scale-[1.01] hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submitted && (
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {emailProfile?.url
                      ? 'Draft opened in your mail client!'
                      : 'Message validated! Add your email in portfolioData.js to enable mailto/backend delivery.'}
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
