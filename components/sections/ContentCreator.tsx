"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { contentThemes, videos, type Video } from "@/data/content";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLink } from "@/components/ui/SocialLink";

const cardGradients = [
  "linear-gradient(150deg, #10204a 0%, #0d1122 58%, #08090d 100%)",
  "linear-gradient(150deg, #221140 0%, #100c1c 58%, #08090d 100%)",
  "linear-gradient(150deg, #0d1a33 0%, #0a0d18 58%, #08090d 100%)",
];

function VideoCard({ video, index }: { video: Video; index: number }) {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const showThumbnail = Boolean(video.thumbnail) && !thumbnailFailed;

  return (
    <a
      href={video.href}
      target="_blank"
      rel="noopener"
      className="group flex h-full flex-col rounded-2xl border border-line bg-card/35 p-3 transition-all duration-500 hover:border-line-strong hover:bg-card/60 sm:p-3.5"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-surface">
        {showThumbnail ? (
          <Image
            src={video.thumbnail as string}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 88vw"
            onError={() => setThumbnailFailed(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: cardGradients[index % cardGradients.length] }}
          >
            <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_50%_35%,black,transparent_78%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_18%,rgba(150,92,255,0.35),transparent_58%)]" />
          </div>
        )}

        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-ink/55 text-fg shadow-[0_8px_30px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play aria-hidden className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-1 pb-1 pt-4">
        <div className="flex items-start justify-between gap-3">
          <p className="eyebrow text-blue">{video.theme}</p>
          <ArrowUpRight
            aria-hidden
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
          />
        </div>

        <h3 className="mt-2.5 font-display text-[1.02rem] font-medium leading-snug tracking-[-0.02em] text-fg/90 sm:text-[1.1rem]">
          {video.title}
        </h3>

        <p className="mt-2 text-[12.5px] leading-relaxed text-muted/85 sm:text-[13px]">
          {video.description}
        </p>
      </div>
    </a>
  );
}

export function ContentCreator() {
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
          description="Entrepreneurship, stage presence and the craft of being understood — shared in public, not saved for later."
        />

        <div>
          <Reveal>
            <p className="eyebrow">Latest videos</p>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {videos.map((video, index) => (
              <Reveal
                key={video.id}
                delay={Math.min(index * 0.05, 0.12)}
                className="h-full"
              >
                <VideoCard video={video} index={index} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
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
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="relative overflow-hidden rounded-2xl border border-line bg-card/35 p-5">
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
      </div>
    </section>
  );
}
