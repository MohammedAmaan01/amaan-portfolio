export type Venture = {
  index: string;
  role: string;
  org: string;
  period: string;
  description: string;
  note?: string;
  tags: string[];
};

export const ventures: Venture[] = [
  {
    index: "01",
    role: "Campus Lead",
    org: "EdVenture Park",
    period: "2024 — Present",
    description:
      "Represent the student startup incubator at HITAM on campus. Connect student entrepreneurs with the wider startup ecosystem, and support workshops and founder interactions.",
    tags: ["Incubator", "Community", "Founders"],
  },
  {
    index: "02",
    role: "President",
    org: "HITAM Hackathon Club",
    period: "2023 — 2026",
    description:
      "Led a community of 1,000+ students and organised hackathons and innovation initiatives — the operational side of making space for people to build.",
    tags: ["Leadership", "Hackathons", "Community"],
  },
  {
    index: "03",
    role: "Founder / Concept",
    org: "Neuro Electric Translator",
    period: "Aug 2024 — Jan 2025",
    description:
      "An early-stage concept developed during the EdVenture Park Cohort B24 — built around translating neural signals into usable output, explored at the idea and prototyping stage.",
    note: "Early-stage concept only. Not a launched business.",
    tags: ["Concept", "Cohort B24", "Prototyping"],
  },
  {
    index: "04",
    role: "Organising Team",
    org: "Founders Fest 2K25 & What The Tech 2026",
    period: "2025 — Present",
    description:
      "Worked on the teams that bring founders, operators and technologists onto campus — from planning through event-day execution.",
    tags: ["Events", "Ecosystem", "Execution"],
  },
];
