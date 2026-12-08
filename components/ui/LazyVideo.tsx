"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A muted, looping product clip that only starts downloading once it is near
 * the viewport. The poster is shown until then, so the layout never shifts and
 * nothing heavy loads for visitors who never scroll this far.
 */
export function LazyVideo({
  src,
  poster,
  label,
  fit = "cover",
  className,
}: {
  src: string;
  poster: string;
  label: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || active) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    void ref.current?.play().catch(() => {
      // Autoplay can be blocked; the poster stays visible in that case.
    });
  }, [active]);

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#05070c]",
        className,
      )}
    >
      <video
        ref={ref}
        src={active ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        aria-label={label}
        className={cn(
          "h-full w-full",
          fit === "contain" ? "object-contain" : "object-cover object-top",
        )}
      />
    </div>
  );
}
