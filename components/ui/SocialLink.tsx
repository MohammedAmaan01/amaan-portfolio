import { ArrowUpRight } from "lucide-react";
import type { SocialLink as Social } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandIcon } from "@/components/ui/BrandIcons";

export function SocialLink({
  social,
  className,
  showPending = true,
}: {
  social: Social;
  className?: string;
  showPending?: boolean;
}) {
  if (!social.href) {
    return (
      <span
        aria-disabled="true"
        title="This link has not been added yet"
        className={cn(
          "inline-flex items-center gap-2 text-sm text-muted/80",
          className,
        )}
      >
        <BrandIcon name={social.label} className="h-4 w-4 opacity-60" />
        {social.label}
        {showPending ? (
          <span className="rounded-full border border-line px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80">
            pending
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        "group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-fg",
        className,
      )}
    >
      <BrandIcon name={social.label} className="h-4 w-4" />
      {social.label}
      <ArrowUpRight
        aria-hidden
        className="h-3.5 w-3.5 opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </a>
  );
}
