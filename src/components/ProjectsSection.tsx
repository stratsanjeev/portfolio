import { useState } from 'react';
import { ArrowUpRight, Layers, X, Check } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectShowcase3D } from './3d/ProjectShowcase3D';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="project" className="relative bg-[#050505] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header matching Reference */}
        <div className="mb-20 max-w-2xl">
          <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-5xl md:text-6xl">
            <span className="metallic-text">SELECTED</span>{' '}
            <span className="font-serif-accent font-normal lowercase italic text-white">work</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Combining full-stack software engineering, clean interfaces, and AI automation to build
            practical, scalable digital products.
          </p>
          <button
            type="button"
            onClick={() => setSelectedProject(PROJECTS[0])}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Read More
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Alternating Two-Column Project Rows */}
        <div className="space-y-24 md:space-y-36">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className={`flex flex-col items-center gap-10 lg:gap-20 ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
              >
                {/* 3D Interactive Project Frame */}
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-2xl lg:w-[56%]">
                  <ProjectShowcase3D projectId={project.id} />
                </div>

                {/* Project Info */}
                <div className="w-full lg:w-[44%]">
                  <span className="font-mono text-xs tracking-[0.28em] text-zinc-500">
                    {project.index} / {project.subtitle}
                  </span>

                  <h3 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
                    {project.titlePrefix}{' '}
                    <span className="font-serif-accent font-normal lowercase italic text-zinc-300">
                      {project.titleItalic}
                    </span>
                  </h3>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      Project Details
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                    >
                      <Layers className="h-4 w-4" />
                      Architecture
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study & Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0c0e] p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs tracking-[0.28em] text-zinc-500">
              {selectedProject.index} · {selectedProject.subtitle}
            </span>

            <h3
              id="project-modal-title"
              className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl"
            >
              {selectedProject.titlePrefix}{' '}
              <span className="font-serif-accent font-normal lowercase italic text-zinc-300">
                {selectedProject.titleItalic}
              </span>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {selectedProject.description}
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-zinc-400">
                Verified Capabilities
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8e4dc]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-zinc-400">
                Architecture Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {selectedProject.architectureNote}
              </p>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Discuss This Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
