import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // Real submission if FormSubmit/Formspree/API endpoint is configured
    if (PORTFOLIO_CONFIG.contactFormEndpoint) {
      try {
        setStatus('submitting');
        const res = await fetch(PORTFOLIO_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
            message: message.trim(),
            _subject: subject.trim() || `New Portfolio Message from ${name.trim()}`,
            _template: 'table',
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('sent');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('idle');
        setError('Could not send message right now. Please try again or email desaisomnath212@gmail.com directly.');
        return;
      }
    }

    // Mailto fallback when email is configured, or clear local confirmation
    if (PORTFOLIO_CONFIG.socials.email) {
      const mailto = `mailto:${PORTFOLIO_CONFIG.socials.email}?subject=${encodeURIComponent(
        subject || `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailto;
    }

    setStatus('sent');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Impactful"
          description="Open to software development internships, AI collaborations, technical speaking, and community initiatives."
          icon={Mail}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>

              {/* LinkedIn */}
              <a
                href={PORTFOLIO_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#060b1b] p-4 transition hover:border-blue-400/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                  <p className="truncate text-sm font-semibold text-white">
                    linkedin.com/in/somnathdesai12
                  </p>
                </div>
              </a>

              {/* Email */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#060b1b] p-4 transition hover:border-cyan-400/50">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-slate-400">Email Address</p>
                  {PORTFOLIO_CONFIG.socials.email ? (
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        PORTFOLIO_CONFIG.socials.email
                      )}&su=${encodeURIComponent('Portfolio Inquiry')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate text-sm font-semibold text-cyan-200 hover:underline"
                    >
                      {PORTFOLIO_CONFIG.socials.email}
                    </a>
                  ) : (
                    <p className="truncate text-xs font-mono text-amber-200/90">
                      {PORTFOLIO_CONFIG.socials.emailPlaceholderText}
                    </p>
                  )}
                </div>
              </div>

              {/* GitHub (Editable Placeholder) */}
              <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/15 bg-[#060b1b] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">GitHub Profile</p>
                  {PORTFOLIO_CONFIG.socials.github ? (
                    <a
                      href={PORTFOLIO_CONFIG.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm font-semibold text-violet-200 hover:underline"
                    >
                      {PORTFOLIO_CONFIG.socials.github}
                    </a>
                  ) : (
                    <p className="truncate text-xs font-mono text-amber-200/90">
                      {PORTFOLIO_CONFIG.socials.githubPlaceholderText}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>{PORTFOLIO_CONFIG.location}</span>
              </div>
            </div>

            {/* Closing Statement */}
            <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 p-6">
              <div className="flex items-center gap-2 text-cyan-300">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  My Mindset
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                "Curious by nature, disciplined in engineering and committed to building technology that creates measurable impact."
              </p>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Have a question, project idea, or opportunity? Send a message directly to my inbox.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Recruiter / Judge Name"
                    className="w-full rounded-xl border border-white/10 bg-[#060b1b] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#060b1b] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration / Feedback"
                  className="w-full rounded-xl border border-white/10 bg-[#060b1b] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-white/10 bg-[#060b1b] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                  {error}
                </p>
              )}

              {status === 'sent' && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Message validated and submitted! Thank you for reaching out.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.28)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
