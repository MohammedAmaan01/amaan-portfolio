export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  location?: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Research Associate Intern",
    org: "ReAnIn",
    period: "Jun 2026 — Present",
    description:
      "Research and analysis work alongside the team, applying an engineering and startup lens to current problems.",
    tags: ["Research", "Analysis"],
  },
  {
    role: "Campus Lead",
    org: "EdVenture Park",
    period: "2024 — Present",
    description:
      "Represent HITAM's student startup incubator on campus and connect student entrepreneurs with the wider startup ecosystem. Support workshops and founder interactions.",
    tags: ["Startup ecosystem", "Community"],
  },
  {
    role: "President",
    org: "HITAM Hackathon Club",
    period: "2023 — 2026",
    description:
      "Led the club, built a community of 1,000+ students, and organised hackathons and innovation initiatives.",
    tags: ["Leadership", "Hackathons"],
  },
  {
    role: "Executive Member",
    org: "GDG on Campus, HITAM",
    period: "2025 — Present",
    description:
      "Part of the core team running developer-focused sessions and community activity on campus.",
    tags: ["Developer community", "Events"],
  },
  {
    role: "Organising Team",
    org: "Founders Fest 2K25 & What The Tech 2026",
    period: "2025 — Present",
    description:
      "Helped organise startup and technology ecosystem events connecting students, founders and builders.",
    tags: ["Events", "Ecosystem"],
  },
  {
    role: "Incubatee",
    org: "EdVenture Park — Cohort B24",
    period: "Aug 2024 — Jan 2025",
    description:
      "Part of an early-stage cohort, exploring a startup concept through the incubator programme.",
    tags: ["Entrepreneurship", "Cohort"],
  },
  {
    role: "3D Printing & 3D Scanning Intern",
    org: "CITD",
    period: "Jun — Jul 2025",
    description:
      "Hands-on work with additive manufacturing and 3D scanning workflows, connecting digital models to physical parts.",
    tags: ["3D printing", "Manufacturing"],
  },
];
