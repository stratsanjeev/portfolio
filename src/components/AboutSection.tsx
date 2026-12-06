import { useEffect, useMemo, useRef, useState } from 'react';
import { PERSONAL_INFO, STACK_ROWS } from '../data/portfolioData';

export function AboutSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  const words = useMemo(() => PERSONAL_INFO.bio.split(' '), []);

  useEffect(() => {
    const onScroll = () => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setRevealProgress(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="about" className="relative bg-[#050505] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Heading */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">ABOUT ME</p>
            <h2 className="metallic-text mt-4 text-6xl font-black tracking-tighter md:text-7xl lg:text-8xl">
              Intro
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {PERSONAL_INFO.identities.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-zinc-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Right Frosted Card with Scroll-Scrubbed Word Reveal */}
          <div
            ref={cardRef}
            className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md sm:p-10 md:p-12"
          >
            <p className="text-lg font-medium leading-relaxed sm:text-xl md:text-2xl md:leading-[1.6]">
              {words.map((word, i) => {
                const threshold = i / words.length;
                const lit = revealProgress >= threshold;
                const isName = word.includes('Sanjeev') || word.includes('Gurung,');
                return (
                  <span
                    key={`${word}-${i}`}
                    className={`inline-block transition-all duration-300 ${
                      lit
                        ? isName
                          ? 'font-bold text-white opacity-100'
                          : 'text-zinc-200 opacity-100'
                        : 'text-zinc-600 opacity-25'
                    }`}
                  >
                    {word}&nbsp;
                  </span>
                );
              })}
            </p>
          </div>
        </div>

        {/* THE STACK Marquee */}
        <div className="mt-24 md:mt-32">
          <div className="mb-8 flex items-center gap-5">
            <span className="shrink-0 text-[11px] uppercase tracking-[0.32em] text-zinc-500">
              THE STACK
            </span>
            <div className="h-px w-full bg-white/10" />
          </div>

          <div className="marquee-mask space-y-3.5 overflow-hidden">
            {STACK_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="marquee-group overflow-hidden"
                style={{ ['--marquee-duration' as string]: row.duration }}
              >
                <div
                  className={
                    row.direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
                  }
                >
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex shrink-0 items-center gap-3 pr-3">
                      {row.items.map((item) => (
                        <span
                          key={`${dup}-${item}`}
                          className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
