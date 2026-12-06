import { useState } from 'react';
import { Mail, Copy, Check, Send, X } from 'lucide-react';
import { ContactFluid3D } from './3d/ContactFluid3D';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setModalOpen(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] pt-28 pb-12 [clip-path:inset(0)]"
    >
      {/* 3D Procedural Swirling Fluid Shader Backdrop */}
      <ContactFluid3D />

      {/* Gradient Scrims */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#050505] via-black/45 to-[#050505]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-200">
                AVAILABLE FOR WORK
              </span>
            </div>

            <h2 className="metallic-text mt-6 text-5xl font-black tracking-tighter sm:text-6xl lg:text-7xl">
              Get in touch
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300">
              {PERSONAL_INFO.availabilityText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Mail className="h-4 w-4" />
                Send a message
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.08]"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>

          {/* Right Glass Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="divide-y divide-white/10">
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">DEVELOPER</p>
                <p className="mt-2 text-lg font-semibold text-white">{PERSONAL_INFO.displayName}</p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">SPECIALIZATION</p>
                <p className="mt-2 text-lg font-medium text-zinc-200">
                  Full-Stack Development · AI Automation · SaaS
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">PHONE</p>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="mt-2 inline-block text-lg font-medium text-white transition-colors hover:text-[var(--accent)]"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">EMAIL</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-2 inline-block text-lg font-medium text-white transition-colors hover:text-[var(--accent)]"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">BACKGROUND</p>
                <p className="mt-2 text-base text-zinc-300">
                  Computer Engineer building modern web apps, AI workflows, and scalable software.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 {PERSONAL_INFO.displayName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#home" className="transition-colors hover:text-white">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#service" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#project" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#play" className="transition-colors hover:text-white">
              Play
            </a>
          </div>
        </footer>
      </div>

      {/* Interactive Contact Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#0c0c0e] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close contact dialog"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 id="contact-modal-title" className="text-2xl font-black tracking-tight text-white">
              Message Sanjeev
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Send an inquiry about full-stack development, AI automation, or SaaS collaboration.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-200">
                <p className="font-semibold">Message prepared for Sanjeev Gurung.</p>
                <p className="mt-1 text-emerald-300/80">
                  Thank you, {formState.name || 'visitor'}. You can also reach out directly at{' '}
                  {PERSONAL_INFO.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project or idea..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
