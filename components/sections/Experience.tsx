"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          index="05"
          label="Experience & leadership"
          title="A timeline of rooms I've been in."
          description="Research, community, incubation, manufacturing and events — ordered the way it happened."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-display text-[clamp(3.5rem,7vw,5.5rem)] font-medium leading-none tracking-[-0.05em] text-white/[0.09]">
                  23—26
                </p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                  Roles that shaped how I build: the technical ones taught me
                  precision, the community ones taught me leverage.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-8 rounded-2xl border border-line bg-card/30 p-5">
                  <p className="eyebrow flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-blue" />
                    Most recent
                  </p>
                  <p className="mt-3 font-display text-lg leading-tight tracking-[-0.02em] text-fg">
                    {experience[0].role}
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    {experience[0].org} · {experience[0].period}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 px-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted/80">
                  {String(experience.length).padStart(2, "0")} roles · Hyderabad,
                  India
                </p>
              </Reveal>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="relative">
              <span
                aria-hidden
                className="absolute bottom-8 left-[3px] top-7 w-px bg-line"
              />

              {experience.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={`${item.role}-${item.org}`} className="relative pl-7 sm:pl-9">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute left-0 top-6 z-10 h-[7px] w-[7px] rounded-full border transition-all duration-300",
                        isOpen
                          ? "border-blue bg-blue shadow-[0_0_12px_2px_rgba(71,123,255,0.35)]"
                          : "border-line-strong bg-ink",
                      )}
                    />

                    <div className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`experience-panel-${index}`}
                        className="group w-full py-5 text-left"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
                            {item.period}
                          </p>
                          <span
                            className={cn(
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                              isOpen
                                ? "rotate-45 border-blue/40 text-blue"
                                : "border-line text-muted/80 group-hover:border-line-strong group-hover:text-fg",
                            )}
                          >
                            <Plus aria-hidden className="h-3 w-3" />
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[1.25rem] font-medium leading-snug tracking-[-0.025em] text-fg sm:text-[1.4rem]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{item.org}</p>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            id={`experience-panel-${index}`}
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pb-6 pr-2">
                              <p className="max-w-lg text-sm leading-relaxed text-muted">
                                {item.description}
                              </p>
                              <ul className="mt-4 flex flex-wrap gap-1.5">
                                {item.tags.map((tag) => (
                                  <li
                                    key={tag}
                                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted/80"
                                  >
                                    {tag}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
