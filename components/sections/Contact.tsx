"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { emailComposeUrl, siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLink } from "@/components/ui/SocialLink";

export function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  async function copyEmail() {
    if (!siteConfig.email) return;

    function mark(state: "copied" | "failed") {
      setCopyState(state);
      window.setTimeout(() => setCopyState("idle"), 2200);
    }

    try {
      await navigator.clipboard.writeText(siteConfig.email);
      mark("copied");
      return;
    } catch {
      // Clipboard API can be blocked; fall back to a hidden textarea.
    }

    const field = document.createElement("textarea");
    field.value = siteConfig.email;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    field.remove();

    mark(copied ? "copied" : "failed");
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/40 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(71,123,255,0.2),transparent_55%),radial-gradient(ellipse_at_88%_86%,rgba(150,92,255,0.18),transparent_52%)]"
            />
            <div
              aria-hidden
              className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]"
            />
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-purple/20 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="eyebrow text-blue">08</span>
                <span aria-hidden className="h-px w-8 bg-line-strong" />
                <span className="eyebrow">Contact</span>
              </div>

              <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.35rem,6.2vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.045em] text-fg">
                Have an idea?
                <br />
                <span className="text-gradient">Let&apos;s build something.</span>
              </h2>

              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-7">
                  <p className="max-w-lg text-[0.95rem] leading-relaxed text-muted">
                    Whether it&apos;s a build, a collaboration, a talk or a
                    half-formed idea — my inbox is open. I reply to thoughtful
                    messages.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {emailComposeUrl ? (
                      <Button href={emailComposeUrl} external>
                        Email me
                        <ArrowUpRight
                          aria-hidden
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Button>
                    ) : (
                      <Button disabled>
                        Email
                        <Mail aria-hidden className="h-4 w-4 opacity-60" />
                      </Button>
                    )}

                    {siteConfig.email ? (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.025] px-5 py-3.5 text-sm text-muted transition-colors duration-300 hover:border-white/25 hover:text-fg"
                      >
                        {copyState === "copied" ? (
                          <Check aria-hidden className="h-4 w-4 text-blue" />
                        ) : (
                          <Copy aria-hidden className="h-4 w-4" />
                        )}
                        {copyState === "copied"
                          ? "Copied"
                          : copyState === "failed"
                            ? "Copy failed"
                            : "Copy"}
                      </button>
                    ) : null}

                    <Button href="/resume.pdf" external variant="secondary">
                      <Download aria-hidden className="h-4 w-4 opacity-70" />
                      Résumé
                    </Button>

                    <span role="status" className="sr-only">
                      {copyState === "copied"
                        ? "Email address copied"
                        : copyState === "failed"
                          ? "Could not copy the email address. Select it instead."
                          : ""}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    {siteConfig.email ? (
                      <span className="font-mono text-[10px] tracking-[0.04em] text-muted/80">
                        {siteConfig.email}
                      </span>
                    ) : null}
                    {siteConfig.emailIsPlaceholder ? (
                      <span
                        title="Placeholder address — update data/site.ts"
                        className="rounded-full border border-amber-200/20 bg-amber-200/[0.04] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-amber-100/55"
                      >
                        placeholder
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="eyebrow">Elsewhere</p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {siteConfig.socials.map((social) => (
                      <div
                        key={social.label}
                        className="rounded-xl border border-line bg-white/[0.02] px-3.5 py-3 transition-colors hover:border-line-strong"
                      >
                        <SocialLink social={social} className="text-[13px]" />
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted/80">
                    Links marked pending are placeholders, not live profiles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
