import type { Project, ProjectAccent } from "@/data/projects";
import { cn } from "@/lib/utils";

const accents: Record<
  ProjectAccent,
  { background: string; glow: string; stroke: string }
> = {
  blue: {
    background:
      "linear-gradient(135deg, #0b1838 0%, #0b1020 55%, #08090d 100%)",
    glow: "rgba(71,123,255,0.5)",
    stroke: "rgba(71,123,255,0.6)",
  },
  purple: {
    background:
      "linear-gradient(135deg, #1a1035 0%, #0f0c1b 55%, #08090d 100%)",
    glow: "rgba(150,92,255,0.45)",
    stroke: "rgba(150,92,255,0.55)",
  },
  indigo: {
    background:
      "linear-gradient(135deg, #101638 0%, #0c0f1e 55%, #08090d 100%)",
    glow: "rgba(107,123,255,0.45)",
    stroke: "rgba(107,123,255,0.55)",
  },
  ice: {
    background:
      "linear-gradient(135deg, #0b1b2e 0%, #0a101a 55%, #08090d 100%)",
    glow: "rgba(127,168,255,0.42)",
    stroke: "rgba(127,168,255,0.5)",
  },
};

export function ProjectArtwork({
  project,
  index,
  className,
  compact = false,
}: {
  project: Project;
  index: number;
  className?: string;
  compact?: boolean;
}) {
  const accent = accents[project.accent];
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      aria-hidden
      className={cn("relative overflow-hidden", className)}
      style={{ background: accent.background }}
    >
      <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_62%_38%,black,transparent_78%)]" />
      <div
        className="absolute -right-[18%] -top-[38%] h-[120%] w-[90%] rounded-full opacity-70 blur-3xl"
        style={{
          background: `radial-gradient(circle at center, ${accent.glow} 0%, transparent 66%)`,
        }}
      />

      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <circle
          cx="318"
          cy="78"
          r="118"
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
        />
        <circle
          cx="318"
          cy="78"
          r="78"
          fill="none"
          stroke={accent.stroke}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx="318"
          cy="78"
          r="42"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <path
          d="M-20 246 C 70 190, 128 268, 214 226 S 336 162, 430 206"
          fill="none"
          stroke={accent.stroke}
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <line
          x1="0"
          y1="248"
          x2="400"
          y2="248"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />
        <circle cx="318" cy="78" r="3.5" fill={accent.stroke} />
      </svg>

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_35%,rgba(8,9,13,0.72)_100%)]" />

      <div
        className={cn(
          "absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-ink/35 px-2.5 py-1 backdrop-blur-md sm:left-6 sm:top-6",
          compact && "left-4 top-4",
        )}
      >
        <span
          className="h-1 w-1 rounded-full"
          style={{ backgroundColor: accent.stroke }}
        />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/55">
          {project.category}
        </span>
      </div>

      <span
        className={cn(
          "absolute bottom-4 right-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 sm:bottom-6 sm:right-6",
          compact && "bottom-4 right-4",
        )}
      >
        Cover / {number}
      </span>

      <span
        className={cn(
          "pointer-events-none absolute -bottom-6 left-4 select-none font-display font-semibold leading-none tracking-[-0.07em] text-white/[0.06]",
          compact
            ? "text-[5rem]"
            : "text-[clamp(5rem,10vw,8rem)] sm:-bottom-8 sm:left-6",
        )}
      >
        {number}
      </span>
    </div>
  );
}
