"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { contentThemes, videoSlots, type VideoSlot } from "@/data/content";
import { siteConfig } from "@/data/site";
import { useDialog } from "@/lib/useDialog";
import { useHydrated } from "@/lib/useHydrated";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLink } from "@/components/ui/SocialLink";
import { cn } from "@/lib/utils";

const slotGradients = [
  "linear-gradient(135deg, #10204a 0%, #0d1122 58%, #08090d 100%)",
  "linear-gradient(135deg, #221140 0%, #100c1c 58%, #08090d 100%)",
  "linear-gradient(135deg, #0d1a33 0%, #0a0d18 58%, #08090d 100%)",
];

function SlotCover({
  slot,
  index,
  compact = false,
}: {
  slot: VideoSlot;
  index: number;
  compact?: boolean;
}) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: slotGradients[index % slotGradients.length],
        }}
      />
      <div className="dot-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]" />
      <svg
        aria-hidden
        viewBox="0 0 400 225"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <circle
          cx="322"
          cy="52"
          r="94"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <circle
          cx="322"
          cy="52"
          r="58"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <path
          d="M-10 186 C 78 142, 150 204, 236 164 S 356 118, 420 150"
          fill="none"
          stroke="rgba(150,92,255,0.3)"
          strokeWidth="1"
        />
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,9,13,0.85),transparent_55%)]" />

      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/45 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/60 backdrop-blur-md sm:left-5 sm:top-5">
        {slot.category}
      </span>
      <span className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:right-5 sm:top-5">
        Slot / {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-white/25 text-white/40">
          <Plus aria-hidden className="h-4 w-4" />
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-white/35">
          Awaiting upload
        </span>
      </div>

      {!compact ? (
        <span className="absolute bottom-4 left-4 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30 sm:bottom-5 sm:left-5">
          {siteConfig.wordmark} / Video 0{index + 1}
        </span>
      ) : null}
    </div>
  );
}

function VideoCard({
  slot,
  index,
  compact = false,
  onPlay,
}: {
  slot: VideoSlot;
  index: number;
  compact?: boolean;
  onPlay: (slot: VideoSlot) => void;
}) {
  const hasVideo = Boolean(slot.youtubeId);
  const title = slot.title ?? `${slot.category} — upload pending`;
  const description =
    slot.description ??
    "Real titles, thumbnails and links will appear here only once the video is published.";

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-card/35 transition-colors duration-500 hover:border-line-strong">
      <div className="relative aspect-video overflow-hidden">
        {slot.youtubeId ? (
          <Image
            src={`https://i.ytimg.com/vi/${slot.youtubeId}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <SlotCover slot={slot} index={index} compact={compact} />
        )}

        {hasVideo ? (
          <button
            type="button"
            onClick={() => onPlay(slot)}
            aria-label={`Play video: ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors hover:bg-ink/15"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-ink/60 text-fg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <Play aria-hidden className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </button>
        ) : null}
      </div>

      <div className={cn("p-5", compact ? "sm:p-5" : "sm:p-6")}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-base font-medium leading-snug tracking-[-0.02em] text-fg/90 sm:text-lg">
            {title}
          </h3>
          <span className="mt-1 shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
            0{index + 1}
          </span>
        </div>
        {!compact ? (
          <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted/80">
            {description}
          </p>
        ) : null}
        {!hasVideo ? (
          <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/80">
            Placeholder — add a YouTube link
          </p>
        ) : null}
      </div>
    </article>
  );
}

function VideoModal({
  slot,
  onClose,
}: {
  slot: VideoSlot | null;
  onClose: () => void;
}) {
  const mounted = useHydrated();
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialog(Boolean(slot), onClose);

  useEffect(() => {
    if (slot) closeRef.current?.focus();
  }, [slot]);

  if (!mounted || !slot || !slot.youtubeId) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close video"
          onClick={onClose}
          className="absolute inset-0 h-full w-full cursor-default bg-ink/85 backdrop-blur-md"
        />
        <motion.div
          data-dialog="true"
          role="dialog"
          aria-modal="true"
          aria-label={slot.title ?? "Video"}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-line-strong bg-ink shadow-2xl"
        >
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
            <p className="truncate text-sm text-fg/85">{slot.title}</p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-fg"
            >
              <X aria-hidden className="h-4 w-4" />
            </button>
          </div>
          <div className="aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${slot.youtubeId}?autoplay=1&rel=0`}
              title={slot.title ?? "YouTube video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}

export function ContentCreator() {
  const [activeVideo, setActiveVideo] = useState<VideoSlot | null>(null);
  const instagram = siteConfig.socials.find(
    (social) => social.label === "Instagram",
  );

  return (
    <section id="content" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-32 -z-10 h-[26rem] w-[26rem] rounded-full glow-blue opacity-40 blur-3xl"
      />

      <div className="container-page">
        <SectionHeading
          index="04"
          label="Content"
          title="Ideas worth sharing."
          description="Communication, stage presence and the psychology of being understood — shared in public, not saved for later."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow">Latest videos</p>
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80">
                  Slots wired · uploads pending
                </span>
              </div>
            </Reveal>

            <div className="grid gap-4">
              <Reveal>
                <VideoCard
                  slot={videoSlots[0]}
                  index={0}
                  onPlay={setActiveVideo}
                />
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {videoSlots.slice(1).map((slot, index) => (
                  <Reveal key={slot.id} delay={0.05 + index * 0.05}>
                    <VideoCard
                      slot={slot}
                      index={index + 1}
                      compact
                      onPlay={setActiveVideo}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">What I talk about</p>
            </Reveal>

            <div className="mt-4 border-t border-line">
              {contentThemes.map((theme, index) => (
                <Reveal key={theme.title} delay={Math.min(index * 0.03, 0.12)}>
                  <div className="group border-b border-line py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] text-muted/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-fg/85 transition-colors group-hover:text-fg">
                          {theme.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted/80">
                          {theme.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-line bg-card/35 p-5">
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-purple/15 blur-2xl"
                />
                <p className="eyebrow">Follow along</p>
                <p className="mt-3 font-display text-xl leading-snug tracking-[-0.03em] text-fg/90">
                  Short-form clips, stage notes and work in progress.
                </p>
                <div className="mt-4">
                  {instagram ? (
                    <SocialLink social={instagram} />
                  ) : (
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      Instagram link not added
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <VideoModal slot={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
