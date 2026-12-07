"use client";

import { useCallback, useState } from "react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CurrentlyBuildingCard } from "@/components/ui/CurrentlyBuildingCard";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";

export function TechProjects() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? null;

  const close = useCallback(() => setActiveSlug(null), []);
  const navigate = useCallback((slug: string) => setActiveSlug(slug), []);

  return (
    <section id="tech" className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          index="02"
          label="Tech / Engineering"
          title="Things I've built."
          description="Software, computer vision, hardware and mechanical design — each project opened up, with its real status stated."
        />

        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
              {String(projects.length).padStart(2, "0")} case studies · 2024 —
              2026
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
              Click any card for the case study
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={Math.min(index * 0.04, 0.16)}
              className={index === 0 || index === projects.length - 1 ? "md:col-span-2" : ""}
            >
              <ProjectCard
                project={project}
                index={index}
                featured={index === 0 || index === projects.length - 1}
                reverse={index === projects.length - 1}
                onOpen={() => setActiveSlug(project.slug)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-5">
            <CurrentlyBuildingCard />
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted/80">
            SeaTrace uses real product screenshots from an example run. The
            other covers are abstract placeholders, not product screenshots.
            Links, imagery and measured results are added only when they exist.
          </p>
        </Reveal>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={close}
        onNavigate={navigate}
      />
    </section>
  );
}
