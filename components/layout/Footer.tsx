"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { emailComposeUrl, navLinks, siteConfig } from "@/data/site";
import { SocialLink } from "@/components/ui/SocialLink";

export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const prefix = onHome ? "" : "/";

  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-ink">
      <div className="container-page">
        <div className="grid gap-10 py-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href={onHome ? "#home" : "/"}
              className="inline-flex items-center font-display text-sm font-semibold tracking-[0.16em] text-fg"
            >
              {siteConfig.wordmark}
              <span className="text-blue">.</span>
            </a>
            <p className="mt-5 max-w-xs font-display text-xl leading-snug tracking-[-0.03em] text-fg/90">
              Engineer by education. Builder by curiosity. Entrepreneur by
              ambition. Creator by expression.
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
              {siteConfig.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Index</p>
            <nav aria-label="Footer" className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={`${prefix}${link.href}`}
                  className="w-fit text-sm text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow mb-4">Elsewhere</p>
            <div className="flex flex-col gap-3">
              {siteConfig.socials.map((social) => (
                <SocialLink key={social.label} social={social} />
              ))}
            </div>
            {emailComposeUrl ? (
              <div className="mt-6">
                <a
                  href={emailComposeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-[11px] text-muted transition-colors hover:text-fg"
                >
                  {siteConfig.email}
                </a>
                {siteConfig.emailIsPlaceholder ? (
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-200/75">
                    placeholder address
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[11px] text-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mohammed Amaan. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em]">
            Built with Next.js, TypeScript & intent
          </p>
          <a
            href={`${prefix}#home`}
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            Back to top
            <ArrowUp
              aria-hidden
              className="h-3 w-3 transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <div aria-hidden className="relative select-none overflow-hidden">
        <p className="container-page -mb-[3.5vw] translate-y-[16%] whitespace-nowrap bg-gradient-to-b from-white/[0.10] to-white/[0.015] bg-clip-text font-display text-[clamp(5rem,19.5vw,17rem)] font-semibold leading-[0.75] tracking-[-0.07em] text-transparent">
          AMAAN
        </p>
      </div>
    </footer>
  );
}
