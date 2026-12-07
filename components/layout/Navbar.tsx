"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, sectionLinks, siteConfig } from "@/data/site";
import { openCommandMenu } from "@/lib/command";
import { useActiveSection } from "@/lib/useActiveSection";
import { useDialog } from "@/lib/useDialog";
import { cn } from "@/lib/utils";
import { SocialLink } from "@/components/ui/SocialLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const prefix = onHome ? "" : "/";
  const active = useActiveSection(
    navLinks.map((link) => link.href.slice(1)),
    onHome,
  );
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useDialog(menuOpen, closeMenu);

  useEffect(() => {
    if (!menuOpen) return;

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90]">
        <div className="container-page">
          <div
            className={cn(
              "mt-3 flex h-14 items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-5",
              scrolled || menuOpen
                ? "border-line bg-ink/75 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <a
              href={onHome ? "#home" : "/"}
              className="group flex items-center gap-2.5 rounded-full py-1 pr-2"
              aria-label="AMAAN. Portfolio 26 — home"
            >
              <span className="font-display text-[15px] font-semibold tracking-[0.16em] text-fg">
                {siteConfig.wordmark}
                <span className="text-blue">.</span>
              </span>{" "}
              <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80 sm:flex">
                <span className="h-1 w-1 rounded-full bg-purple" />
                Portfolio 26
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
            >
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={`${prefix}${link.href}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[13px] transition-colors duration-300",
                      isActive
                        ? "text-fg"
                        : "text-muted hover:text-fg",
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[linear-gradient(90deg,#477bff,#965cff)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={openCommandMenu}
                aria-label="Open command menu, ⌘K"
                className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2.5 pr-2 text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg md:flex"
              >
                <Search aria-hidden className="h-3.5 w-3.5" />
                <span className="font-mono text-[10px] tracking-[0.08em]">
                  ⌘K
                </span>
              </button>

              <a
                href={`${prefix}#contact`}
                className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[12px] font-medium text-ink transition-colors duration-300 hover:bg-white sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong lg:hidden"
              >
                {menuOpen ? (
                  <X aria-hidden className="h-4 w-4" />
                ) : (
                  <Menu aria-hidden className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            data-dialog="true"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[85] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/95 backdrop-blur-2xl"
            />
            <div className="relative flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24">
              <p className="eyebrow">Navigation</p>
              <nav aria-label="Mobile" className="mt-5 flex flex-col">
                {sectionLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={`${prefix}${link.href}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.04 + index * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-baseline justify-between border-b border-line py-4 font-display text-[1.65rem] tracking-[-0.03em] text-fg"
                  >
                    {link.label}
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-10">
                <p className="eyebrow mb-4">Elsewhere</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {siteConfig.socials.map((social) => (
                    <SocialLink key={social.label} social={social} />
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
