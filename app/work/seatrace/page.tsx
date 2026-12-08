import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ClipboardCheck, Waves } from "lucide-react";
import { seatrace } from "@/data/seatrace";
import { BrowserFrame } from "@/components/seatrace/BrowserFrame";
import { PipelineDiagram } from "@/components/seatrace/PipelineDiagram";
import { Gallery } from "@/components/seatrace/Gallery";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "SeaTrace — AI oil-spill detection",
  description: seatrace.oneLiner,
  alternates: { canonical: "/work/seatrace" },
  openGraph: {
    title: "SeaTrace — AI oil-spill detection, drift analysis and vessel attribution",
    description: seatrace.oneLiner,
    url: "/work/seatrace",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "SeaTrace — AI oil-spill detection",
    description: seatrace.oneLiner,
  },
};

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SeaTrace",
  applicationCategory: "Environmental monitoring",
  operatingSystem: "Web",
  description: seatrace.oneLiner,
  url: seatrace.demoUrl,
  codeRepository: seatrace.repoUrl,
  author: seatrace.team.map((member) => ({
    "@type": "Person",
    name: member.name,
  })),
};

export default function SeaTraceCaseStudy() {
  return (
    <article className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-24 sm:pt-28 lg:pb-16">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_8%,rgba(71,123,255,0.16),transparent_56%),radial-gradient(ellipse_at_92%_46%,rgba(150,92,255,0.12),transparent_52%)]" />
          <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_22%,black,transparent_74%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="container-page">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2">
              <Link
                href="/#tech"
                className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft
                  aria-hidden
                  className="h-3 w-3 transition-transform group-hover:-translate-x-0.5"
                />
                All projects
              </Link>
              <span aria-hidden className="text-muted/80">
                /
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
                Case study 01
              </span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal delay={0.04}>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7fd1ff]" />
                  {seatrace.status}
                </span>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
                  SeaTrace
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-base">
                  {seatrace.oneLiner}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <Button href={seatrace.demoUrl} external>
                    Open live demo
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </Button>
                  <Button href={seatrace.repoUrl} external variant="secondary">
                    <BrandIcon name="GitHub" className="h-4 w-4" />
                    GitHub repository
                  </Button>
                </div>
                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-muted/80">
                  <Waves aria-hidden className="mt-0.5 h-3 w-3 shrink-0" />
                  {seatrace.demoNote}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.14}>
                <dl className="divide-y divide-line rounded-2xl border border-line bg-white/[0.025]">
                  <div className="flex items-start justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      My role
                    </dt>
                    <dd className="max-w-[14rem] text-right text-[13px] leading-snug text-fg">
                      SAR detection &amp; AI verification
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      Team of 3
                    </dt>
                    <dd className="max-w-[14rem] text-right text-[13px] leading-relaxed text-fg/85">
                      {seatrace.team.map((member) => member.name).join(", ")}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      Stack
                    </dt>
                    <dd className="max-w-[14rem] text-right font-mono text-[10px] leading-relaxed text-muted">
                      Python · PyTorch · FastAPI · Leaflet · Rasterio
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      Year
                    </dt>
                    <dd className="text-right text-[13px] text-fg">2026</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1} className="mt-12 lg:mt-16">
            <BrowserFrame url="seatrace.onrender.com" mediaClassName="aspect-[16/9]">
              <LazyVideo
                src={seatrace.preview.src}
                poster={seatrace.preview.poster}
                label={seatrace.preview.alt}
                fit="contain"
              />
            </BrowserFrame>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <p className="max-w-2xl text-[11px] leading-relaxed text-muted/80">
                The investigation dashboard from the recorded example run. Map,
                hindcast and AIS tracks in one view.
              </p>
              <p className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                Dashboard · example run
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problem / approach */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <Reveal>
              <h2 className="eyebrow mb-4 text-blue">02 / The problem</h2>
              <p className="max-w-xl font-display text-[clamp(1.45rem,2.6vw,2rem)] leading-[1.25] tracking-[-0.03em] text-fg">
                An oil slick on satellite radar is a clue. It does not say who
                put it there, or where it came from.
              </p>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
                Finding a slick is the easy half. Turning a dark shape in a SAR
                scene into something an investigator can act on means
                separating real spills from look-alikes, working backwards to a
                source, and comparing that estimate with vessel traffic.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="eyebrow mb-4 text-blue">The approach</h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                SeaTrace chains the stages together instead of treating them as
                separate tools. Sentinel-1 SAR detection proposes candidates, a
                ResNet-18 classifier verifies them, and the survivors go through
                slick analysis, drift hindcasting, source estimation, AIS
                correlation and vessel ranking before landing in a dashboard.
              </p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {[
                  "Sentinel-1 SAR",
                  "AIS traffic",
                  "Drift hindcast",
                  "Ranked leads",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.06em] text-muted/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <PipelineDiagram />
        </div>
      </section>

      {/* Example run */}
      <section className="border-t border-line py-12 sm:py-14">
        <div className="container-page">
          <Reveal>
            <div className="grid items-center gap-6 rounded-2xl border border-line bg-[linear-gradient(120deg,rgba(71,123,255,0.10),rgba(150,92,255,0.06)_55%,transparent)] p-6 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[3.4rem] font-medium leading-none tracking-[-0.06em] text-fg">
                  {seatrace.exampleRun.count}
                </span>
                <span className="max-w-[8rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted/80">
                  {seatrace.exampleRun.label}
                </span>
              </div>
              <div>
                <p className="max-w-2xl text-sm leading-relaxed text-fg/85">
                  {seatrace.exampleRun.body}
                </p>
                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-amber-200/75">
                  <ClipboardCheck aria-hidden className="mt-0.5 h-3 w-3 shrink-0" />
                  {seatrace.exampleRun.caveat}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <SectionHeading
            index="04"
            label="Screens"
            title="Inside the investigation view."
            description="Real captures from the running app, opened on individual candidates. Click any screen to enlarge."
          />
          <Reveal>
            <Gallery />
          </Reveal>
        </div>
      </section>

      {/* What I built */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <SectionHeading
            index="05"
            label="My work"
            title="What I built."
            description="One half of the pipeline. Detection decides where to look; verification decides whether it is worth a human's time."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {seatrace.built.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group h-full rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors duration-300 hover:border-line-strong hover:bg-white/[0.04]">
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.14em] text-blue">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[1.25rem] font-medium leading-snug tracking-[-0.025em] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                  <p className="mt-5 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/80">
                    {item.tag}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted/80">
              The rest of the system — slick analysis, drift hindcasting, source
              estimation, AIS correlation, vessel ranking and the dashboard —
              was built by the other two members of the team. The handoff
              between detection, verification and those stages is what the demo
              exercises.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Limits */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <SectionHeading
            index="06"
            label="Honest edges"
            title="Limitations & what’s next."
            description="What the prototype cannot do yet, stated plainly. Everything in the second column is direction, not a committed roadmap."
          />

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="eyebrow mb-4">Limitations</h3>
              <Reveal>
                <ul className="space-y-3">
                  {seatrace.limitations.map((limit) => (
                    <li
                      key={limit.title}
                      className="rounded-2xl border border-line bg-white/[0.02] p-5"
                    >
                      <h4 className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-fg">
                        {limit.title}
                      </h4>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">
                        {limit.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div>
              <h3 className="eyebrow mb-4">What’s next</h3>
              <Reveal>
                <ol className="relative space-y-3 border-l border-line pl-6">
                  {seatrace.next.map((item) => (
                    <li key={item} className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-[1.72rem] top-2 h-2 w-2 rounded-full border border-line-strong bg-[#0d1018]"
                      />
                      <p className="text-[13px] leading-relaxed text-fg/80">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <p className="mt-5 rounded-xl border border-dashed border-line bg-white/[0.015] p-4 text-[11px] leading-relaxed text-muted/80">
                None of these are built or scheduled. They are the gaps the
                prototype leaves open.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team + links */}
      <section className="section-pad border-t border-line">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <p className="eyebrow text-blue">07 / Team</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                Three people, one pipeline.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Built by {seatrace.team.map((m) => m.name).join(", ")}. The
                prototype is public, so you can run the workflow yourself.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button href={seatrace.demoUrl} external>
                  Open live demo
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </Button>
                <Button href={seatrace.repoUrl} external variant="secondary">
                  <BrandIcon name="GitHub" className="h-4 w-4" />
                  View source
                </Button>
              </div>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <ul className="divide-y divide-line rounded-2xl border border-line bg-white/[0.025]">
                {seatrace.team.map((member) => (
                  <li
                    key={member.name}
                    className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4"
                  >
                    <span className="text-sm text-fg">{member.name}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      {member.role}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#tech"
                className="group mt-6 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                />
                Back to all projects
              </Link>
            </div>
          </div>

          <p className="mt-12 border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
            {siteConfig.name} · Case study · SeaTrace
          </p>
        </div>
      </section>
    </article>
  );
}
