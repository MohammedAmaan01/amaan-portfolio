"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useRef, useState } from "react";
import { seatrace } from "@/data/seatrace";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";

const steps = seatrace.pipeline;

export function PipelineDiagram() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = hydrated && Boolean(prefersReducedMotion);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 72%", "end 68%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduceMotion) return;
    const next = Math.floor(value * steps.length);
    setActive(Math.min(steps.length - 1, Math.max(0, next)));
  });

  const reached = reduceMotion ? steps.length : active + 1;
  const current = steps[Math.min(active, steps.length - 1)];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-blue">03 / Pipeline</p>
        <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.04em]">
          One report, eight stages.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          A single detection is not an answer. Each stage narrows the
          uncertainty until a reviewer has a place, a time window and a ranked
          list of vessels to check.
        </p>

        <div className="mt-8 rounded-2xl border border-line bg-white/[0.025] p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
              Now reading
            </span>
            <span className="font-mono text-[10px] tabular-nums text-fg">
              {String(Math.min(active + 1, steps.length)).padStart(2, "0")}
              <span className="text-muted/80"> / {String(steps.length).padStart(2, "0")}</span>
            </span>
          </div>
          <p
            data-pipeline-current
            className="mt-2 font-display text-lg tracking-[-0.02em] text-fg"
          >
            {reduceMotion ? "Full pipeline" : current.title}
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#477bff,#965cff)]"
              style={{ scaleX: reduceMotion ? 1 : scrollYProgress }}
            />
          </div>
        </div>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="absolute bottom-8 left-[1.4rem] top-8 hidden w-px bg-line sm:block"
        />
        <motion.div
          aria-hidden
          className="absolute left-[1.4rem] top-8 hidden w-px origin-top bg-[linear-gradient(180deg,#477bff,#965cff)] sm:block"
          style={{
            bottom: "2rem",
            scaleY: reduceMotion ? 1 : scrollYProgress,
          }}
        />

        <ol ref={listRef} className="space-y-3">
          {steps.map((step, index) => {
            const isReached = index < reached;
            const isActive = !reduceMotion && index === active;

            return (
              <li key={step.id} className="relative">
                <div
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "relative rounded-2xl border p-4 transition-colors duration-500 sm:pl-16 sm:pr-5 sm:py-5",
                    isActive
                      ? "border-line-strong bg-white/[0.05] shadow-[0_20px_60px_-40px_rgba(71,123,255,0.9)]"
                      : "border-line bg-white/[0.015]",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[1.4rem] top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full border transition-all duration-500 sm:block",
                      isReached
                        ? "border-blue bg-blue shadow-[0_0_0_4px_rgba(8,9,13,0.9),0_0_18px_rgba(71,123,255,0.75)]"
                        : "border-line-strong bg-[#0d1018]",
                    )}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.14em] text-muted/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/80">
                      {step.tag}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-[1.15rem] font-medium tracking-[-0.02em] text-fg sm:text-[1.3rem]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-fg/80">
                    {step.summary}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
