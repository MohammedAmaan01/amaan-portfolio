import {
  Bot,
  Boxes,
  Brain,
  Clapperboard,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { exploring, type ExploringItem } from "@/data/exploring";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<ExploringItem["icon"], LucideIcon> = {
  bot: Bot,
  sparkles: Sparkles,
  rocket: Rocket,
  brain: Brain,
  clapperboard: Clapperboard,
  boxes: Boxes,
};

export function CurrentlyExploring() {
  return (
    <section id="exploring" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          index="07"
          label="Currently exploring"
          title="What I'm exploring now."
          description="A snapshot of active curiosities — not a roadmap, and not a finished list."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exploring.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <Reveal key={item.title} delay={Math.min(index * 0.04, 0.2)}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card/30 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-card/50">
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-blue/80 transition-colors duration-500 group-hover:border-blue/30 group-hover:text-blue">
                      <Icon aria-hidden className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-muted/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.15rem] font-medium tracking-[-0.02em] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted/80">
                    {item.description}
                  </p>

                  <p className="mt-5 border-t border-line pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted/80">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
