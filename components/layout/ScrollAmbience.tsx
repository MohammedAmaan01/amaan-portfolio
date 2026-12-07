"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useHydrated } from "@/lib/useHydrated";

/**
 * Fixed background atmosphere: multiple color fields drift, scale and rotate
 * as the page scrolls. Pure transform/opacity work, disabled for reduced motion.
 */
export function ScrollAmbience() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = hydrated && Boolean(prefersReducedMotion);

  const { scrollYProgress, scrollY } = useScroll();
  const easedY = useSpring(scrollY, {
    stiffness: 60,
    damping: 28,
    restDelta: 0.5,
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 24,
    restDelta: 0.0005,
  });

  const blueX = useTransform(easedY, [0, 4000], [0, 220]);
  const blueY = useTransform(easedY, [0, 4000], [0, 520]);
  const blueScale = useTransform(progress, [0, 0.5, 1], [1, 1.18, 0.92]);
  const blueOpacity = useTransform(progress, [0, 0.4, 1], [0.45, 0.32, 0.22]);

  const purpleX = useTransform(easedY, [0, 4000], [0, -180]);
  const purpleY = useTransform(easedY, [0, 4000], [0, -420]);
  const purpleScale = useTransform(progress, [0, 0.5, 1], [0.95, 1.22, 1.05]);
  const purpleOpacity = useTransform(progress, [0, 0.5, 1], [0.28, 0.4, 0.26]);

  const lowX = useTransform(easedY, [0, 4000], [0, 120]);
  const lowY = useTransform(easedY, [0, 4000], [0, -280]);
  const lowScale = useTransform(progress, [0, 0.6, 1], [1, 1.15, 1.25]);

  const ringRotate = useTransform(progress, [0, 1], [0, 55]);
  const ringScale = useTransform(progress, [0, 0.5, 1], [0.92, 1.06, 0.96]);
  const ringOpacity = useTransform(progress, [0, 0.2, 0.8, 1], [0.08, 0.16, 0.14, 0.06]);

  const beamY = useTransform(easedY, [0, 5000], [-120, 320]);
  const beamOpacity = useTransform(progress, [0, 0.3, 0.7, 1], [0.1, 0.18, 0.14, 0.08]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        data-scroll-ambience="blue"
        className="absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full glow-blue blur-3xl"
        style={
          reduceMotion
            ? { opacity: 0.4 }
            : { x: blueX, y: blueY, scale: blueScale, opacity: blueOpacity }
        }
      />
      <motion.div
        data-scroll-ambience="purple"
        className="absolute -right-56 top-[28%] h-[36rem] w-[36rem] rounded-full glow-purple blur-3xl"
        style={
          reduceMotion
            ? { opacity: 0.3 }
            : {
                x: purpleX,
                y: purpleY,
                scale: purpleScale,
                opacity: purpleOpacity,
              }
        }
      />
      <motion.div
        className="absolute -bottom-72 left-[24%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(71,123,255,0.22),transparent_68%)] blur-3xl"
        style={
          reduceMotion ? { opacity: 0.28 } : { x: lowX, y: lowY, scale: lowScale, opacity: 0.28 }
        }
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue/10 [background:radial-gradient(circle,rgba(150,92,255,0.08),transparent_62%)]"
        style={
          reduceMotion
            ? { opacity: 0.1 }
            : { rotate: ringRotate, scale: ringScale, opacity: ringOpacity }
        }
      />

      <motion.div
        className="absolute inset-x-[-20%] top-[18%] h-px bg-[linear-gradient(90deg,transparent,rgba(71,123,255,0.35),rgba(150,92,255,0.28),transparent)] blur-[1px]"
        style={reduceMotion ? { opacity: 0.12 } : { y: beamY, opacity: beamOpacity }}
      />
    </div>
  );
}
