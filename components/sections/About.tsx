import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const lenses = [
  {
    index: "01",
    title: "Techie",
    body: "Mechanical engineering foundations, applied across software, computer vision and AI. I learn by building the version that works.",
  },
  {
    index: "02",
    title: "Founder",
    body: "Incubator cohort, campus lead, hackathon president. I've learned by organising rooms, not only by pitching in them.",
  },
  {
    index: "03",
    title: "Creator",
    body: "Communication, psychology and stage presence. I share the parts of growth that don't fit on a résumé.",
  },
];

const facts = [
  { label: "Based in", value: "Hyderabad, India" },
  { label: "Education", value: "B.Tech Mechanical, HITAM" },
  { label: "Working across", value: "AI, products & communication" },
];

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/3 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full glow-purple opacity-40 blur-2xl"
      />

      <div className="container-page">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              More than just
              <br />
              a degree.
            </>
          }
          description="A mechanical engineer who kept following the interesting problem — into software, startups and the camera."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <figure className="relative">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface">
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(71,123,255,0.3),transparent_55%),radial-gradient(circle_at_78%_82%,rgba(150,92,255,0.26),transparent_52%)]"
                    />
                    <div
                      aria-hidden
                      className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_45%,black,transparent_72%)]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-5 rounded-2xl border border-white/[0.07]"
                    />

                    <span
                      aria-hidden
                      className="absolute left-6 top-6 h-3 w-3 border-l border-t border-white/20"
                    />
                    <span
                      aria-hidden
                      className="absolute right-6 top-6 h-3 w-3 border-r border-t border-white/20"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-6 left-6 h-3 w-3 border-b border-l border-white/20"
                    />

                    <span className="absolute right-6 top-6 rounded-full border border-white/10 bg-ink/50 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80 backdrop-blur-md">
                      HITAM / Mech
                    </span>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-gradient font-display text-[9rem] font-semibold leading-none tracking-[-0.08em] opacity-90 sm:text-[11rem] lg:text-[9rem] xl:text-[11rem]">
                        MA
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-5 pt-16 sm:p-6">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg/70">
                        Portrait — placeholder
                      </p>
                      <p className="mt-1 font-mono text-[9px] tracking-[0.06em] text-muted/80">
                        Add /public/images/portrait.jpg
                      </p>
                    </div>
                  </div>
                  <figcaption className="sr-only">
                    Placeholder for a portrait of Mohammed Amaan.
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.1}>
                <dl className="mt-8 divide-y divide-line border-y border-line">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5"
                    >
                      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                        {fact.label}
                      </dt>
                      <dd className="text-[13px] text-fg/80">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-[0.98rem] leading-[1.85] text-muted md:text-[1.05rem]">
              <Reveal>
                <p>
                  I came into engineering through{" "}
                  <span className="text-fg">mechanical systems</span> — how parts
                  fit, how they fail, and what it takes to make them hold. That
                  curiosity didn&apos;t stay in one discipline. It pulled me
                  toward code, computer vision, AI and the strange, useful work
                  of turning an idea into something that runs.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  The startup ecosystem gave that curiosity a direction. I
                  joined <span className="text-fg">EdVenture Park&apos;s Cohort
                  B24</span> as an incubatee, then became campus lead —
                  connecting student founders to the rooms, people and
                  conversations that make building less lonely. Running the
                  HITAM Hackathon Club and a 1,000+ student community taught me
                  the part no classroom does: how to move a group of people
                  toward a shared outcome.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Along the way I started sharing what I was learning —{" "}
                  <span className="text-fg">communication, stage presence,
                  psychology, execution</span>. Not because I had it figured out,
                  but because explaining an idea is the fastest way to find out
                  whether you actually understand it. That&apos;s still the loop:
                  build, explore, explain, repeat.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <blockquote className="mt-10 border-l border-line-strong pl-6">
                <p className="font-display text-[1.35rem] leading-[1.35] tracking-[-0.03em] text-fg/90 sm:text-[1.6rem]">
                  Engineer by education. Builder by curiosity. Entrepreneur by
                  ambition. Creator by expression.
                </p>
                <footer className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
                  The short version
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-2">
                {[
                  "Mechanical engineering",
                  "Software & AI",
                  "Startup ecosystem",
                  "Communication",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1.5 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-3">
            {lenses.map((lens) => (
              <div
                key={lens.title}
                className="group relative bg-ink p-6 transition-colors duration-500 hover:bg-surface md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-blue/70">
                    {lens.index}
                  </span>
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-line-strong transition-colors duration-500 group-hover:bg-purple"
                  />
                </div>
                <h3 className="mt-8 font-display text-2xl tracking-[-0.03em] text-fg">
                  {lens.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {lens.body}
                </p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r from-blue to-purple transition-all duration-500 group-hover:w-full"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
