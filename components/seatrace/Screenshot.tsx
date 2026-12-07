"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Status = "loading" | "ready" | "failed";

/**
 * Renders a real product screenshot. While the file loads it shows a quiet
 * skeleton, and if the asset is missing it degrades to a labelled frame
 * instead of a broken image.
 */
export function Screenshot({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  fit = "cover",
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("loading");

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#0a0d14]",
        className,
      )}
    >
      {status !== "ready" ? (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0b1220_0%,#0a0d14_60%)]">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]"
          />
        </div>
      ) : null}

      {status === "failed" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <ImageOff aria-hidden className="h-5 w-5 text-muted/80" />
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
            Screenshot not added yet
          </p>
          <p className="max-w-[22rem] text-[11px] leading-relaxed text-muted/80">
            {alt}
          </p>
        </div>
      ) : null}

      {status !== "failed" ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("failed")}
          className={cn(
            "transition-opacity duration-700",
            status === "ready" ? "opacity-100" : "opacity-0",
            fit === "contain" ? "object-contain" : "object-cover object-top",
          )}
        />
      ) : null}
    </div>
  );
}
