import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="eyebrow text-blue/90">{index}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          <span className="eyebrow">{label}</span>
        </div>
      </Reveal>

      <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-14">
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-[clamp(2.15rem,4.7vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.04em]">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-muted md:pb-2 md:text-[0.95rem]">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>

      <div aria-hidden className="mt-8 hairline" />
    </div>
  );
}
