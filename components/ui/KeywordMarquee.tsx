const keywords = [
  "Mechanical engineering",
  "AI & computer vision",
  "IoT systems",
  "Startups",
  "Hackathons",
  "Communication",
  "Product",
  "Storytelling",
];

function Group() {
  return (
    <div className="flex shrink-0 items-center">
      {keywords.map((keyword) => (
        <div key={keyword} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
            {keyword}
          </span>
          <span
            aria-hidden
            className="h-1 w-1 rotate-45 bg-gradient-to-br from-blue to-purple opacity-60"
          />
        </div>
      ))}
    </div>
  );
}

export function KeywordMarquee() {
  return (
    <div
      aria-hidden
      className="relative select-none overflow-hidden border-y border-line bg-ink/60 py-4"
    >
      <div className="flex w-max animate-marquee">
        <Group />
        <Group />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
