"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Circle,
  ExternalLink,
  ImageIcon,
  Lock,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { projects, type Project } from "@/data/projects";
import { useDialog } from "@/lib/useDialog";
import { useHydrated } from "@/lib/useHydrated";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { cn } from "@/lib/utils";

function LinkRow({
  label,
  href,
}: {
  label: string;
  href: string | null;
}) {
  if (!href) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3">
        <span className="flex items-center gap-2 text-sm text-muted/80">
          <Lock aria-hidden className="h-3.5 w-3.5" />
          {label}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
          Not public yet
        </span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.025] px-4 py-3 transition-colors hover:border-line-strong hover:bg-white/[0.05]"
    >
      <span className="text-sm text-fg">{label}</span>
      <ExternalLink aria-hidden className="h-3.5 w-3.5 text-muted" />
    </a>
  );
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: {
  project: Project | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}) {
  const mounted = useHydrated();
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useDialog(Boolean(project), onClose);

  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0 });
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [project]);

  const index = project
    ? projects.findIndex((item) => item.slug === project.slug)
    : -1;

  return mounted
    ? createPortal(
        <AnimatePresence>
          {project ? (
            <motion.div
              key={project.slug}
              className="fixed inset-0 z-[105] flex items-end justify-center sm:items-center sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                tabIndex={-1}
                aria-label="Close case study"
                onClick={onClose}
                className="absolute inset-0 h-full w-full cursor-default bg-ink/80 backdrop-blur-md"
              />

              <motion.div
                data-dialog="true"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`project-${project.slug}-title`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex max-h-[93svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line-strong bg-[#0b0d14] shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)] sm:rounded-3xl"
              >
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-fg backdrop-blur-md transition-colors hover:border-white/30 hover:bg-ink"
                >
                  <X aria-hidden className="h-4 w-4" />
                </button>

                <div
                  ref={scrollRef}
                  className="overflow-y-auto overscroll-contain"
                >
                  <ProjectArtwork
                    project={project}
                    index={index}
                    className="h-40 w-full sm:h-52"
                  />

                  <div className="px-6 pb-8 pt-7 sm:px-9 sm:pb-9">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                        <span className="h-1 w-1 rounded-full bg-blue" />
                        {project.status}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <h2
                      id={`project-${project.slug}-title`}
                      className="mt-4 font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.04em] text-fg sm:text-[2.5rem]"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                      {project.tagline}
                    </p>

                    <div className="mt-9 grid gap-7 sm:grid-cols-2">
                      <section>
                        <h3 className="eyebrow mb-2.5">The problem</h3>
                        <p className="text-sm leading-relaxed text-muted">
                          {project.problem}
                        </p>
                      </section>
                      <section>
                        <h3 className="eyebrow mb-2.5">The approach</h3>
                        <p className="text-sm leading-relaxed text-muted">
                          {project.solution}
                        </p>
                      </section>
                    </div>

                    <section className="mt-7 rounded-2xl border border-line bg-white/[0.025] p-5">
                      <h3 className="eyebrow mb-2.5">My contribution</h3>
                      <p className="text-sm leading-relaxed text-fg/85">
                        {project.contribution}
                      </p>
                    </section>

                    <div className="mt-8 grid gap-7 sm:grid-cols-2">
                      <section>
                        <h3 className="eyebrow mb-3">Implemented</h3>
                        <ul className="space-y-2.5">
                          {project.implemented.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm leading-snug text-muted"
                            >
                              <Check
                                aria-hidden
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                      <section>
                        <h3 className="eyebrow mb-3">Planned</h3>
                        <ul className="space-y-2.5">
                          {project.planned.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm leading-snug text-muted/80"
                            >
                              <Circle
                                aria-hidden
                                className="mt-1 h-2.5 w-2.5 shrink-0 text-muted/80"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                    </div>

                    <section className="mt-8">
                      <h3 className="eyebrow mb-3">Technologies</h3>
                      <ul className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.06em] text-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="mt-8">
                      <h3 className="eyebrow mb-3">Links</h3>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <LinkRow label="GitHub repository" href={project.links.github} />
                        <LinkRow label="Live demo" href={project.links.demo} />
                      </div>
                    </section>

                    <aside className="mt-6 flex gap-3 rounded-2xl border border-dashed border-line bg-white/[0.015] p-4">
                      <ImageIcon
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted/80"
                      />
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                          Media & results
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted/80">
                          {project.mediaNote}
                        </p>
                      </div>
                    </aside>

                    <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(
                            projects[
                              (index - 1 + projects.length) % projects.length
                            ].slug,
                          )
                        }
                        className="group inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
                      >
                        <ArrowLeft
                          aria-hidden
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                        />
                        Previous project
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(projects[(index + 1) % projects.length].slug)
                        }
                        className={cn(
                          "group inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg",
                        )}
                      >
                        Next project
                        <ArrowRight
                          aria-hidden
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )
    : null;
}
