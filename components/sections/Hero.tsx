"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { SocialLink } from "@/components/ui/SocialLink";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";

function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className={cn("block", className)}
      initial={{ y: "118%" }}
      animate={{ y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.95,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.span>
  );
}

const identities = ["Techie", "Founder", "Content Creator"];

export function Hero() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = hydrated && Boolean(prefersReducedMotion);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const heroSocials = siteConfig.socials.filter((social) =>
    ["GitHub", "LinkedIn"].includes(social.label),
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_24%,rgba(71,123,255,0.16),transparent_54%),radial-gradient(ellipse_at_88%_70%,rgba(150,92,255,0.14),transparent_50%)]" />
        <div className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_58%_38%,black,transparent_76%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-page relative w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <motion.div
            style={reduceMotion ? undefined : { y: copyY }}
            className="lg:col-span-8 xl:col-span-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue" />
              </span>
              <span className="eyebrow text-fg/70">Portfolio — 2026</span>
              <span aria-hidden className="h-3 w-px bg-line-strong" />
              <span className="eyebrow flex items-center gap-1.5">
                <MapPin aria-hidden className="h-3 w-3 text-muted/80" />
                {siteConfig.location}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.15rem,6.2vw,5.4rem)] font-medium leading-[0.99] tracking-[-0.045em]">
              <span className="block overflow-hidden pb-[0.07em]">
                <Rise>I Build Things,</Rise>
              </span>
              <span className="block overflow-hidden pb-[0.07em]">
                <Rise delay={0.08} className="text-gradient">
                  Explore Ideas
                </Rise>
              </span>
              <span className="block overflow-hidden pb-[0.07em]">
                <Rise delay={0.16}>&amp; Share What I Learn.</Rise>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted md:text-base"
            >
              Exploring the intersection of technology, engineering,
              entrepreneurship and creativity.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap gap-2"
              aria-label="Identities"
            >
              {identities.map((identity, index) => (
                <li
                  key={identity}
                  className="flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5"
                >
                  <span className="font-mono text-[9px] tracking-[0.08em] text-blue/80">
                    0{index + 1}
                  </span>
                  <span className="text-xs text-fg/80">{identity}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="#tech">
                Explore my work
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>
              <Button href="#contact" variant="secondary">
                Let&apos;s connect
                <ArrowUpRight aria-hidden className="h-4 w-4 opacity-70" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.72,
              }}
              className="mt-9 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80">
                <span className="h-1 w-1 rounded-full bg-purple" />
                Currently building
                <a
                  href="#tech"
                  className="text-fg/80 underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
                >
                  {siteConfig.currentlyBuilding}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {heroSocials.map((social) => (
                  <SocialLink key={social.label} social={social} />
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { y: visualY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 1.1,
              delay: reduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:col-span-4 xl:col-span-4"
          >
            <HeroVisual />
          </motion.div>
        </div>

        <div className="mt-12 hidden items-center justify-between border-t border-line pt-5 lg:flex">
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted/80">
            Scroll to explore
          </p>
          <div aria-hidden className="flex items-center gap-2">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-line-strong" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
              Techie / Founder / Creator
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
