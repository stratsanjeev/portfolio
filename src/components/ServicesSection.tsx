import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="service" className="relative bg-[#050505] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex justify-end">
          <h2 className="metallic-text text-right text-4xl font-black uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl lg:text-8xl">
            WHAT I
            <br />
            CAN DO
          </h2>
        </div>

        <div className="border-t border-white/10">
          {SERVICES.map((service) => {
            const isOpen = openIndex === service.index;
            return (
              <div
                key={service.index}
                data-service-row
                className={`border-b border-white/10 transition-colors duration-300 ${
                  isOpen ? 'bg-[var(--surface-lit)] text-[var(--surface-lit-ink)]' : 'bg-transparent text-white hover:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(service.index)}
                  className="flex w-full items-center justify-between gap-6 px-4 py-7 text-left sm:px-8 sm:py-9"
                >
                  <div className="flex items-baseline gap-6 sm:gap-12">
                    <span
                      className={`font-mono text-lg font-medium sm:text-xl ${
                        isOpen ? 'text-[var(--surface-lit-ink-soft)]' : 'text-zinc-500'
                      }`}
                    >
                      {service.index}
                    </span>
                    <span className="text-base font-black uppercase tracking-tight sm:text-2xl md:text-3xl">
                      {service.title}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? '-rotate-90 text-[var(--surface-lit-ink)]' : 'text-zinc-400'
                    }`}
                  >
                    <ArrowDownRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-9 pt-1 sm:px-8 sm:pl-24">
                    <p className="max-w-2xl text-sm leading-relaxed text-[var(--surface-lit-ink-soft)] sm:text-base">
                      {service.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {service.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--surface-lit-ink)] sm:text-sm"
                        >
                          <span className="inline-block h-2 w-2 shrink-0 bg-[var(--surface-lit-ink)]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {service.ctaLabel && service.ctaHref && (
                      <div className="mt-7">
                        <a
                          href={service.ctaHref}
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-lit-ink)]/30 bg-[var(--surface-lit-ink)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--surface-lit)] transition-opacity hover:opacity-90"
                        >
                          {service.ctaLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
