import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A browser chrome wrapper for product screenshots. Purely decorative:
 * the dots and address bar are generated, not an image of a browser.
 */
export function BrowserFrame({
  url,
  children,
  className,
  mediaClassName,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  mediaClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -bottom-14 -top-8 -z-10 opacity-70 blur-3xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(71,123,255,0.30),transparent_66%)]" />
      </div>

      <div className="overflow-hidden rounded-xl border border-line-strong bg-[#0b0e16] shadow-[0_50px_140px_-50px_rgba(0,0,0,0.95)] sm:rounded-2xl">
        <div className="flex h-8 items-center gap-2 border-b border-line bg-white/[0.035] px-3 sm:h-10 sm:px-4">
          <span aria-hidden className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </span>
          <div className="ml-1 flex h-5 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-line bg-ink/70 px-2 sm:ml-3 sm:h-6">
            <Lock aria-hidden className="h-2.5 w-2.5 shrink-0 text-muted/80" />
            <span className="truncate font-mono text-[9px] tracking-[0.04em] text-muted/80 sm:text-[10px]">
              {url}
            </span>
          </div>
        </div>

        <div
          className={cn(
            "relative aspect-[4/3] w-full sm:aspect-[16/10]",
            mediaClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
