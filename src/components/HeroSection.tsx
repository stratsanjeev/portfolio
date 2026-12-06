import { useEffect, useRef, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { HeroEnvironment3D, type HeroPointerState } from './3d/HeroEnvironment3D';
import { PERSONAL_INFO } from '../data/portfolioData';

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<HeroPointerState>({ active: false, ndcX: 0, ndcY: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(Math.min(y, 600));

      const heroHeight = sectionRef.current?.offsetHeight || window.innerHeight;
      const shatterEnd = Math.max(1, heroHeight * 0.85);
      scrollProgressRef.current = Math.min(1, Math.max(0, y / shatterEnd));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ndcY = -(((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    pointerRef.current.active = true;
    pointerRef.current.ndcX = ndcX;
    pointerRef.current.ndcY = ndcY;
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
  };

  const splitOffset = scrollY * 0.24;

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={(e) => updatePointerFromClient(e.clientX, e.clientY)}
      onPointerDown={(e) => updatePointerFromClient(e.clientX, e.clientY)}
      onPointerLeave={clearPointer}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') clearPointer();
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={clearPointer}
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#050505] pt-24 pb-12 md:pb-16"
    >
      {/* 3D Ambient Environment + Interactive 3D Pixel Particle Portrait */}
      <HeroEnvironment3D pointerRef={pointerRef} scrollProgressRef={scrollProgressRef} />

      {/* Subtle bottom vignette for crisp typography legibility without touching the portrait */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-44 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Hero Typography & Dual Glass Pill CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <h1 className="flex select-none items-baseline justify-center overflow-hidden text-[clamp(3.2rem,13vw,12rem)] font-black uppercase leading-none tracking-tighter">
          <span
            className="metallic-text inline-block will-change-transform"
            style={{ transform: `translate3d(-${splitOffset}px, 0, 0)` }}
          >
            PORT
          </span>
          <span
            className="metallic-text inline-block will-change-transform"
            style={{ transform: `translate3d(${splitOffset}px, 0, 0)` }}
          >
            FOLIO
          </span>
        </h1>

        <div className="mt-4 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold tracking-tight text-white sm:text-2xl md:text-3xl">
              {PERSONAL_INFO.rolePrefix}
              <span className="font-serif-accent font-normal italic text-zinc-300">
                {PERSONAL_INFO.roleItalic}
              </span>
            </p>
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-zinc-400">
              Computer Engineer · Aspiring SaaS Founder
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/10"
            >
              <ArrowDownLeft className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-7 text-sm font-serif-accent italic tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/10"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
