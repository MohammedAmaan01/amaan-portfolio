"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { seatrace } from "@/data/seatrace";
import { useDialog } from "@/lib/useDialog";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { Screenshot } from "@/components/seatrace/Screenshot";

const shots = seatrace.shots;

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const mounted = useHydrated();
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  useDialog(openIndex !== null, close);

  useEffect(() => {
    if (openIndex === null) return;
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setOpenIndex((index) =>
          index === null ? index : (index + 1) % shots.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setOpenIndex((index) =>
          index === null ? index : (index - 1 + shots.length) % shots.length,
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIndex]);

  const active = openIndex === null ? null : shots[openIndex];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`Enlarge screenshot: ${shot.caption}`}
            className={cn(
              "group relative overflow-hidden rounded-2xl border border-line bg-card/40 text-left transition-colors duration-300 hover:border-line-strong",
              shot.wide && "sm:col-span-2",
            )}
          >
            <div
              className={cn(
                "relative w-full",
                shot.wide ? "aspect-[16/9]" : "aspect-[16/10]",
              )}
            >
              <Screenshot
                src={shot.src}
                alt={shot.alt}
                sizes={
                  shot.wide
                    ? "(min-width: 1024px) 70vw, 100vw"
                    : "(min-width: 1024px) 34vw, 100vw"
                }
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line bg-ink/50 px-4 py-3">
              <span className="text-[12px] leading-snug text-muted">
                {shot.caption}
              </span>
              <Maximize2
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-muted/80 transition-colors group-hover:text-fg"
              />
            </div>
          </button>
        ))}
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {active ? (
                <motion.div
                  className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label="Close screenshot"
                    onClick={close}
                    className="absolute inset-0 h-full w-full cursor-default bg-ink/90 backdrop-blur-md"
                  />

                  <motion.div
                    data-dialog="true"
                    role="dialog"
                    aria-modal="true"
                    aria-label={active.caption}
                    initial={{ opacity: 0, y: 20, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.99 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex max-h-[90svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-[#0b0e16] shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)]"
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
                      <p className="min-w-0 truncate text-xs text-muted">
                        {active.caption}
                      </p>
                      <div className="flex shrink-0 items-center gap-1">
                        <span className="mr-1 font-mono text-[10px] tabular-nums text-muted/80">
                          {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                          {String(shots.length).padStart(2, "0")}
                        </span>
                        <button
                          ref={closeRef}
                          type="button"
                          onClick={close}
                          aria-label="Close screenshot"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong"
                        >
                          <X aria-hidden className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="relative min-h-[40svh] flex-1">
                      <Screenshot
                        src={active.src}
                        alt={active.alt}
                        fit="contain"
                        sizes="90vw"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIndex((index) =>
                            index === null
                              ? index
                              : (index - 1 + shots.length) % shots.length,
                          )
                        }
                        className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
                      >
                        <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIndex((index) =>
                            index === null ? index : (index + 1) % shots.length,
                          )
                        }
                        className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
                      >
                        Next
                        <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
