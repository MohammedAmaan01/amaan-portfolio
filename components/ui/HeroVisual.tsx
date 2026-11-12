"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

function StaticOrb() {
  return (
    <div aria-hidden className="absolute inset-[16%] animate-float">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,#c2d0ff_0%,#6f86ff_18%,#3b4fd8_42%,#231a55_68%,#0a0b14_88%)] opacity-95 blur-[0.3px]" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_68%_74%,rgba(150,92,255,0.55),transparent_45%)] mix-blend-screen" />
      <div className="absolute inset-0 rounded-full shadow-[inset_-30px_-40px_80px_rgba(0,0,0,0.85),inset_18px_20px_60px_rgba(160,180,255,0.25)]" />
      <div className="absolute inset-[-8%] rounded-full bg-blue/20 blur-3xl" />
    </div>
  );
}

export function HeroVisual() {
  const [sceneReady, setSceneReady] = useState(false);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function evaluate() {
      if (!desktop.matches || reduce.matches) {
        setSceneReady(false);
        return;
      }

      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") || canvas.getContext("webgl");
        setSceneReady(Boolean(gl));
      } catch {
        setSceneReady(false);
      }
    }

    evaluate();
    desktop.addEventListener("change", evaluate);
    reduce.addEventListener("change", evaluate);

    return () => {
      desktop.removeEventListener("change", evaluate);
      reduce.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[30rem] lg:max-w-[34rem]"
    >
      <div
        aria-hidden
        className="absolute inset-[10%] animate-glow rounded-full glow-blue blur-2xl"
      />
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full glow-purple blur-3xl opacity-60"
      />

      <div
        aria-hidden
        className="absolute inset-[4%] rounded-full border border-white/[0.05]"
      />
      <div
        aria-hidden
        className="absolute inset-[9%] animate-spin-slow rounded-full border border-dashed border-white/[0.08]"
      >
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue shadow-[0_0_12px_2px_rgba(71,123,255,0.6)]" />
        <span className="absolute bottom-[12%] right-[8%] h-1 w-1 rounded-full bg-purple shadow-[0_0_10px_2px_rgba(150,92,255,0.5)]" />
      </div>

      {sceneReady ? (
        <div className="absolute inset-0">
          <HeroScene active={inView} />
        </div>
      ) : (
        <StaticOrb />
      )}

      <div className="absolute left-0 top-[14%] hidden items-center gap-2 rounded-full border border-line bg-ink/50 px-3 py-1.5 backdrop-blur-md sm:flex">
        <span className="h-1 w-1 rounded-full bg-blue" />
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
          Fig. 01 — intersection
        </span>
      </div>

      <div className="absolute bottom-[9%] right-0 hidden flex-col items-end gap-1 sm:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
          Build / Explore / Share
        </span>
        <span className="h-px w-16 bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>

      <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 lg:block">
        <span className="block rotate-90 font-mono text-[9px] uppercase tracking-[0.32em] text-muted/80">
          Hyderabad · 17.3850° N
        </span>
      </div>
    </div>
  );
}
