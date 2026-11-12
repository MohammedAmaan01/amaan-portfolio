"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
};

type ButtonProps = BaseProps &
  (
    | { href: string; external?: boolean; onClick?: never; type?: never }
    | {
        href?: undefined;
        external?: never;
        onClick?: () => void;
        type?: "button" | "submit";
      }
  );

const base =
  "group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full text-sm font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,filter] duration-300 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-[linear-gradient(100deg,#477bff,#7a63ff_58%,#965cff)] px-6 py-3.5 text-white shadow-[0_10px_40px_-14px_rgba(71,123,255,0.7)] hover:shadow-[0_16px_55px_-14px_rgba(130,100,255,0.75)] hover:brightness-110",
  secondary:
    "border border-line-strong bg-white/[0.035] px-6 py-3.5 text-fg hover:border-white/25 hover:bg-white/[0.07]",
  ghost:
    "px-1 py-1 text-muted hover:text-fg",
};

export function Button({
  children,
  variant = "primary",
  className,
  href,
  external,
  onClick,
  disabled,
  type = "button",
}: ButtonProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  function handleMove(event: MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const classes = cn(base, variants[variant], className);
  const motionProps = {
    style: { x: springX, y: springY },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noreferrer noopener" }
          : {})}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
