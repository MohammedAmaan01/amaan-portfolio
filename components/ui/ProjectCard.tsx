"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";

const statusDot: Record<string, string> = {
  "In development": "bg-blue",
  Prototype: "bg-purple",
  "Academic prototype": "bg-[#8fb8ff]",
  "Final-year concept build": "bg-[#6b7bff]",
  "Hackathon prototype · live demo": "bg-[#7fd1ff]",
};

export function ProjectCard({
  project,
  index,
  onOpen,
  featured = false,
  reverse = false,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  featured?: boolean;
  reverse?: boolean;
}) {
  const [coverFailed, setCoverFailed] = useState(false);

  const className = cn(
    "group relative block w-full overflow-hidden rounded-3xl border border-line bg-card/40 text-left transition-all duration-500 hover:border-line-strong hover:bg-card/70",
    featured && "md:col-span-2",
  );

  const body = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className={cn("grid h-full", featured && "md:grid-cols-2")}>
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "min-h-[15rem] sm:min-h-[18rem]" : "aspect-[16/10]",
            reverse && "md:order-2",
          )}
        >
          {project.preview ? (
            <LazyVideo
              src={project.preview.src}
              poster={project.preview.poster}
              label={project.preview.alt}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : project.cover && !coverFailed ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes={
                featured
                  ? "(min-width: 1024px) 52vw, 100vw"
                  : "(min-width: 1024px) 40vw, 100vw"
              }
              priority={featured}
              onError={() => setCoverFailed(true)}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <ProjectArtwork
              project={project}
              index={index}
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          )}

          {(project.preview || (project.cover && !coverFailed)) ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,9,13,0.55),transparent_55%)]"
            />
          ) : null}
        </div>

        <div
          className={cn(
            "flex flex-col p-6 sm:p-7",
            featured && "md:justify-center md:p-9",
            reverse && "md:order-1",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow">
              {String(index + 1).padStart(2, "0")} / Case study
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/80">
              <span
                className={cn(
                  "h-1 w-1 rounded-full",
                  statusDot[project.status] ?? "bg-muted",
                )}
              />
              {project.status}
            </span>
          </div>

          <h3
            className={cn(
              "mt-4 font-display text-[1.5rem] font-medium leading-[1.12] tracking-[-0.03em] text-fg sm:text-[1.7rem]",
              featured && "md:text-[2.1rem]",
            )}
          >
            {project.title}
          </h3>

          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted">
            {project.tagline}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, featured ? 5 : 4).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-muted/75"
              >
                {tech}
              </li>
            ))}
            {project.tech.length > (featured ? 5 : 4) ? (
              <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] text-muted/80">
                +{project.tech.length - (featured ? 5 : 4)}
              </li>
            ) : null}
          </ul>

          <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
            <span className="inline-flex items-center gap-2 text-[13px] text-fg/75 transition-colors group-hover:text-fg">
              {project.href ? "Read the case study" : "View case study"}
              <ArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 opacity-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
              {project.year}
            </span>
          </div>
        </div>
      </div>
    </>
  );

  if (project.href) {
    return (
      <Link
        href={project.href}
        aria-label={`Read the ${project.title} case study`}
        className={className}
      >
        {body}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Open case study: ${project.title}`}
      className={className}
    >
      {body}
    </button>
  );
}
