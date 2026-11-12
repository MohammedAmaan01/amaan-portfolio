import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          index="06"
          label="Skills & technology"
          title="The toolkit."
          description="No percentage bars. Just the tools I've worked with and the areas they sit in."
        />

        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="group relative bg-ink p-6 transition-colors duration-500 hover:bg-surface sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-blue/70">
                    {category.index}
                  </span>
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-line-strong transition-colors duration-500 group-hover:bg-purple"
                  />
                </div>

                <h3 className="mt-8 font-display text-[1.35rem] font-medium tracking-[-0.03em] text-fg">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-muted/80">{category.note}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors duration-300 group-hover:border-line-strong group-hover:text-fg/85"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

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
