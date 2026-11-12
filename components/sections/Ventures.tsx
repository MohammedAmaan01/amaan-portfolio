"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info, Plus } from "lucide-react";
import { useState } from "react";
import { ventures } from "@/data/ventures";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Ventures() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="ventures" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_0%,rgba(150,92,255,0.045)_35%,rgba(71,123,255,0.035)_65%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 h-[30rem] w-[30rem] rounded-full glow-purple opacity-50 blur-3xl"
      />

      <div className="container-page">
        <SectionHeading
          index="03"
          label="Ventures"
          title="Building beyond the classroom."
          description="Ownership, not attendance — the rooms I've helped build, the people I've tried to connect, and the ideas I've tested."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 sm:p-7">
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-purple/20 blur-3xl"
                  />
                  <p className="eyebrow">Venture log</p>
                  <p className="mt-7 font-display text-[1.9rem] font-medium leading-[1.12] tracking-[-0.035em] text-fg">
                    Ownership over
                    <br />
                    attendance.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    The startup ecosystem is where engineering meets real
                    constraints: people, timing, resources and persuasion. I
                    joined as a student, then started helping run the rooms.
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5">
                    <div>
                      <p className="font-display text-[1.7rem] leading-none text-fg">
                        1,000+
                      </p>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
                        Student community
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[1.7rem] leading-none text-fg">
                        04
                      </p>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
                        Ecosystem roles
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-5 px-1 font-mono text-[9px] leading-relaxed tracking-[0.06em] text-muted/80">
                  Neuro Electric Translator is an early-stage concept, not a
                  launched business.
                </p>
              </Reveal>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {ventures.map((venture, index) => {
                const isOpen = openIndex === index;

                return (
                  <Reveal key={venture.index} delay={Math.min(index * 0.05, 0.15)}>
                    <div className="border-b border-line">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIndex(isOpen ? null : index)
                        }
                        aria-expanded={isOpen}
                        aria-controls={`venture-panel-${venture.index}`}
                        className={cn(
                          "group flex w-full items-start gap-3 rounded-xl px-1 py-6 text-left transition-colors duration-300 sm:gap-5 sm:px-3",
                          isOpen ? "bg-white/[0.015]" : "hover:bg-white/[0.02]",
                        )}
                      >
                        <span className="mt-1.5 font-mono text-[10px] tracking-[0.1em] text-muted/80">
                          {venture.index}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                            <span className="font-display text-[1.3rem] font-medium tracking-[-0.03em] text-fg sm:text-[1.55rem]">
                              {venture.role}
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                              {venture.period}
                            </span>
                          </span>
                          <span className="mt-1 block text-sm text-muted">
                            {venture.org}
                          </span>
                        </span>

                        <span
                          className={cn(
                            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-45 border-blue/40 bg-blue/10 text-blue"
                              : "border-line text-muted group-hover:border-line-strong group-hover:text-fg",
                          )}
                        >
                          <Plus aria-hidden className="h-3.5 w-3.5" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            id={`venture-panel-${venture.index}`}
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.32,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pb-7 pl-7 pr-2 sm:pl-12 sm:pr-10">
                              <p className="max-w-xl text-sm leading-relaxed text-muted">
                                {venture.description}
                              </p>

                              {venture.note ? (
                                <p className="mt-4 inline-flex items-start gap-2 rounded-lg border border-amber-200/15 bg-amber-200/[0.04] px-3 py-2 text-[11px] leading-relaxed text-amber-100/60">
                                  <Info
                                    aria-hidden
                                    className="mt-0.5 h-3 w-3 shrink-0"
                                  />
                                  {venture.note}
                                </p>
                              ) : null}

                              <ul className="mt-5 flex flex-wrap gap-1.5">
                                {venture.tags.map((tag) => (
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
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
