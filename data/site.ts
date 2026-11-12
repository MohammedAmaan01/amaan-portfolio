export type SocialLink = {
  label: string;
  href: string | null;
  handle?: string;
};

/**
 * CONTENT CHECKLIST — replace the nulls below before publishing.
 * Nothing in this file is a live link until you add an href.
 */
export const siteConfig = {
  name: "Mohammed Amaan",
  wordmark: "AMAAN",
  location: "Hyderabad, India",
  /** Placeholder — flagged in the UI until replaced with a real address. */
  email: "hello@mohammedamaan.com" as string | null,
  emailIsPlaceholder: true,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  positioning: "I build things, explore ideas & share what I learn.",
  description:
    "Mohammed Amaan — engineer, builder and content creator from Hyderabad. Exploring the intersection of technology, entrepreneurship and communication.",
  currentlyBuilding: "AI Growth OS",
  socials: [
    { label: "GitHub", href: null, handle: "Add your username" },
    { label: "LinkedIn", href: null, handle: "Add your profile" },
    { label: "Instagram", href: null, handle: "Add your profile" },
    { label: "YouTube", href: null, handle: "Add your channel" },
  ] as SocialLink[],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tech", href: "#tech" },
  { label: "Ventures", href: "#ventures" },
  { label: "Content", href: "#content" },
  { label: "Contact", href: "#contact" },
] as const;

export const sectionLinks = [
  ...navLinks,
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Exploring", href: "#exploring" },
] as const;
