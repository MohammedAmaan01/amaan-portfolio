import { Hammer } from "lucide-react";
import { currentlyBuilding } from "@/data/projects";

/**
 * Deliberately not a card you can open: there is no case study, no demo and
 * no public link for this project yet.
 */
export function CurrentlyBuildingCard() {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/[0.015] p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-purple" />
            </span>
            Currently building
          </p>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-display text-[1.35rem] font-medium tracking-[-0.03em] text-fg">
              {currentlyBuilding.title}
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
              {currentlyBuilding.category}
            </span>
          </div>

          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
            {currentlyBuilding.tagline}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-1.5">
          {currentlyBuilding.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-muted/75"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 flex items-center gap-2 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
        <Hammer aria-hidden className="h-3 w-3" />
        In development · no case study yet
      </p>
    </div>
  );
}
